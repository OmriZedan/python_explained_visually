"""Start the local Python Explained Visually server."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import sys


HOST = "127.0.0.1"
PORT = 8000
URL = f"http://localhost:{PORT}/#/"
SITE = Path(__file__).resolve().parent / "site"

BANNER = r"""
  ____        _   _                   _
 |  _ \ _   _| |_| |__   ___  _ __  | |
 | |_) | | | | __| '_ \ / _ \| '_ \ | |
 |  __/| |_| | |_| | | | (_) | | | ||_|
 |_|    \__, |\__|_| |_|\___/|_| |_|(_)
        |___/
         E X P L A I N E D   V I S U A L L Y
"""


def print_banner():
    if sys.stdout.isatty() and os.environ.get("TERM") != "dumb":
        banner = f"\x1b[1;95m{BANNER}\x1b[0m"
        # OSC 8 gives compatible terminals an explicit hyperlink target.
        link = f"\x1b]8;;{URL}\x1b\\{URL}\x1b]8;;\x1b\\"
    else:
        banner, link = BANNER, URL
    print(f"{banner}\n  Open this link: {link}\n", flush=True)


def main():
    handler = partial(SimpleHTTPRequestHandler, directory=str(SITE))
    with ThreadingHTTPServer((HOST, PORT), handler) as server:
        print_banner()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")


if __name__ == "__main__":
    main()
