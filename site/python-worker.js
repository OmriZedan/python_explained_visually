const indexURL = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
const outputLimit = 4000;

self.onmessage = async ({ data: code }) => {
  let python;
  try {
    importScripts(indexURL + 'pyodide.js');
    python = await loadPyodide({ indexURL, stdin: () => null });
  } catch {
    self.postMessage({ type: 'load-error' });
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
    const value = python.runPython(code, { filename: 'exercise.py' });
    if (value instanceof python.ffi.PyProxy) value.destroy();
  } catch (error) {
    const traceback = String(error.message).trim();
    const exerciseFrame = traceback.indexOf('  File "exercise.py"');
    const message = exerciseFrame < 0 ? traceback : traceback.slice(exerciseFrame);
    result.error = message.slice(-outputLimit);
  }
  self.postMessage(result);
};
