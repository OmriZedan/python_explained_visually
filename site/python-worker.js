const indexURL = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
const outputLimit = 4000;

self.onmessage = async ({ data: { code, checks, inputs, files } }) => {
  let python;
  let startupErrors = '';
  try {
    importScripts(indexURL + 'pyodide.js');
    python = await loadPyodide({
      indexURL,
      stdin: () => null,
      // Set the worker's locale before Python imports its encoding modules.
      env: { LANG: 'C.UTF-8', LC_ALL: 'C.UTF-8', PYTHONUTF8: '1' },
      stderr: (line) => {
        startupErrors = (startupErrors + line + '\n').slice(-outputLimit);
      },
    });
  } catch (error) {
    const detail = [startupErrors.trim(), String(error)].filter(Boolean).join('\n');
    self.postMessage({ type: 'load-error', detail: detail.slice(-outputLimit) });
    return;
  }

  const result = { type: 'result', stdout: '', stderr: '', error: '', truncated: false };
  let remaining = outputLimit;

  function capture(stream, line) {
    const text = line + '\n';
    result[stream] += text.slice(0, remaining);
    if (text.length > remaining) result.truncated = true;
    remaining = Math.max(0, remaining - text.length);
  }

  python.setStdout({ batched: (line) => capture('stdout', line) });
  python.setStderr({ batched: (line) => capture('stderr', line) });
  self.postMessage({ type: 'ready' });

  try {
    for (const [path, content] of Object.entries(files ?? {})) python.FS.writeFile(path, content);
    if (inputs) {
      // Reproduce the lab transcript with scripted responses in the browser.
      python.runPython(`_lab_inputs = iter(${JSON.stringify(inputs)})
def input(prompt=""):
    try:
        value = next(_lab_inputs)
    except StopIteration:
        raise EOFError("No more supplied input") from None
    print(prompt + value)
    return value
`, { filename: 'lab-input.py' });
    }
    const value = python.runPython(code, { filename: 'exercise.py' });
    if (value instanceof python.ffi.PyProxy) value.destroy();
    if (checks) python.runPython(checks, { filename: 'lab-check.py' });
  } catch (error) {
    const traceback = String(error.message).trim();
    const exerciseFrame = traceback.indexOf('  File "exercise.py"');
    const message = exerciseFrame < 0 ? traceback : traceback.slice(exerciseFrame);
    result.error = message.slice(-outputLimit);
  }
  self.postMessage(result);
};
