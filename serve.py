"""Start the local Python Explained Visually server."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os
import subprocess
import sys
from threading import Lock


HOST = "127.0.0.1"
PORT = 8000
URL = f"http://localhost:{PORT}/#/"
PROJECT = Path(__file__).resolve().parent
SITE = PROJECT / "site"
PULL_LOCK = Lock()

BANNER = r"""
  ____        _   _                   _
 |  _ \ _   _| |_| |__   ___  _ __  | |
 | |_) | | | | __| '_ \ / _ \| '_ \ | |
 |  __/| |_| | |_| | | | (_) | | | ||_|
 |_|    \__, |\__|_| |_|\___/|_| |_|(_)
        |___/
         E X P L A I N E D   V I S U A L L Y
"""


class AppHandler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path not in {"/api/git-pull", "/api/git-status"}:
            self.send_error(404)
            return

        # Reject cross-origin requests and requests using a non-loopback hostname.
        host = self.headers.get("Host")
        if (host not in {f"localhost:{PORT}", f"{HOST}:{PORT}"}
                or self.headers.get("Origin") != f"http://{host}"
                or self.headers.get("X-App-Action") != "git-pull"):
            self.reply(403, "Open the app directly from the local startup link.")
            return

        if not PULL_LOCK.acquire(blocking=False):
            self.reply(409, "Another Git operation is running. Try again in a moment.")
            return
        try:
            self.update_status(pull=self.path == "/api/git-pull")
        finally:
            PULL_LOCK.release()

    def update_status(self, *, pull):
        options = {
            "cwd": PROJECT,
            "capture_output": True,
            "env": {**os.environ, "GIT_TERMINAL_PROMPT": "0"},
        }
        try:
            upstream = subprocess.run(
                ["git", "rev-parse", "--verify", "@{upstream}"], timeout=5, **options,
            )
            if upstream.returncode:
                self.reply(409, "This branch has no Git upstream. Configure one in Git first.")
                return
            if not pull:
                self.check_remote(options)
                return
            result = subprocess.run(["git", "pull", "--ff-only"], timeout=60, **options)
            if result.returncode:
                self.reply(409, "Git could not fast-forward this branch. Check the remote and local changes in your terminal.")
                return
        except FileNotFoundError:
            self.reply(503, "Git could not be found. Check that Git is installed.")
            return
        except subprocess.TimeoutExpired:
            self.reply(504, "Git timed out. Check the repository in your terminal before retrying.")
            return
        self.reply(200, "Git pull finished. You can close this tab or reload to use the latest version.")

    def check_remote(self, options):
        # Fetch checks the upstream without merging or changing checked-out files.
        fetched = subprocess.run(
            ["git", "fetch", "--no-recurse-submodules"], timeout=15, **options,
        )
        if fetched.returncode:
            self.reply(502, "Git could not check the remote.")
            return
        commits = subprocess.run(
            ["git", "rev-list", "--count", "HEAD..@{upstream}"], timeout=5, **options,
        )
        if commits.returncode:
            self.reply(409, "Git could not compare this branch with its upstream.")
            return
        self.reply(200, "Git checked the upstream.", behind=int(commits.stdout))

    def reply(self, status, message, **details):
        body = json.dumps({"message": message, **details}).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def print_banner():
    if sys.stdout.isatty() and os.environ.get("TERM") != "dumb":
        banner = f"\x1b[1;95m{BANNER}\x1b[0m"
        # OSC 8 gives compatible terminals an explicit hyperlink target.
        link = f"\x1b]8;;{URL}\x1b\\{URL}\x1b]8;;\x1b\\"
    else:
        banner, link = BANNER, URL
    print(f"{banner}\n  Open this link: {link}\n", flush=True)


def main():
    handler = partial(AppHandler, directory=str(SITE))
    with ThreadingHTTPServer((HOST, PORT), handler) as server:
        print_banner()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()
