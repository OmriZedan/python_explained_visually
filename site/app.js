const app = document.querySelector('#app');
const back = document.querySelector('#back');
const home = '#/';
const lab = '#/lab-2';
const drafts = new Map();
let leavePage = () => {};

function lessonPath(subject) {
  return `${lab}/${subject.id}`;
}

function practicePath(subject, index = 0) {
  const path = `${lessonPath(subject)}/practice`;
  return index === 0 ? path : `${path}/${index + 1}`;
}

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function showHome() {
  app.innerHTML = `
    <section class="home">
      <div class="hero-copy">
        <p class="eyebrow">The lab collection</p>
        <h1>See Python<br><em>in motion.</em></h1>
        <p class="intro">Step through code and watch what changes, one move at a time.</p>
      </div>
      <div class="orbit">
        <div class="orbit-ring" aria-hidden="true"></div>
        <a class="lab-bubble" href="${lab}">
          <span class="bubble-top">Lab 02</span>
          <strong>Python<br>foundations</strong>
          <span class="bubble-bottom">Explore lab</span>
        </a>
      </div>
    </section>`;
}

function showLab() {
  app.innerHTML = `
    <section>
      <p class="eyebrow">Lab 02</p>
      <h1 class="page-title">Python foundations</h1>
      <p class="intro">Explore the building blocks behind your first Python programs.</p>
      <ul class="topics" aria-label="Lab 2 subjects">
        ${subjects.map((subject) => `
          <li><a class="topic active-topic" href="${lessonPath(subject)}"><strong>${subject.title}</strong><span>Example and practice</span></a></li>
        `).join('')}
      </ul>
    </section>`;
}

function showExample(subject) {
  app.innerHTML = `
    <section>
      <p class="eyebrow">Lab 02 / ${subject.title}</p>
      <h1 class="page-title">${subject.heading}</h1>
      <p class="intro">${subject.concept}</p>
      <div class="lesson-grid">
        <section class="panel" aria-labelledby="example-code">
          <h2 id="example-code">Python code</h2>
          <pre><code>${escapeText(subject.code)}</code></pre>
          <h2 class="output-title">Console output</h2>
          <pre>${escapeText(subject.output)}</pre>
        </section>
        <section class="panel" aria-labelledby="mental-model">
          <h2 id="mental-model">${subject.model}</h2>
          <ol class="model-stages">
            ${subject.stages.map(([label, value]) => `
              <li><span>${label}</span><code>${escapeText(value)}</code></li>
            `).join('')}
          </ol>
        </section>
      </div>
      <a class="practice-link" href="${practicePath(subject)}">Do it yourself</a>
    </section>`;
}

function showExercise(subject, index) {
  const { starter: template, expected: target, prompt, title, check, inputs, useLeapDraft,
    useMessageDraft, dynamicYear } = subject.exercises[index];
  const priorIndex = useLeapDraft ? 0 : useMessageDraft ? 1 : null;
  const priorCode = priorIndex === null ? '' : drafts.get(practicePath(subject, priorIndex));
  const starter = priorCode ? `${priorCode.trimEnd()}\n\n${template}` : template;
  const year = new Date().getFullYear();
  const expected = dynamicYear ? [2000, 2100, year].map((sample) => {
    const leap = sample % 4 === 0 && (sample % 100 !== 0 || sample % 400 === 0);
    const tense = sample < year ? (leap ? 'was' : 'was not')
      : sample === year ? (leap ? 'is' : 'is not') : (leap ? 'will be' : 'will not be');
    return `Year ${sample} ${tense} a leap year`;
  }).join('\n') : target;
  const checks = dynamicYear ? `${check}\nprint(leap_year_user_message(${year}))` : check;
  const path = practicePath(subject, index);
  app.innerHTML = `
    <section>
      <p class="eyebrow">Lab 02 / ${subject.title} / Practice</p>
      <h1 class="page-title">Do it yourself.</h1>
      <div class="practice-nav">
        <a class="practice-link" href="${lessonPath(subject)}">Back to example</a>
        <nav class="exercise-picker" aria-label="Exercises">
          ${subject.exercises.map((item, position) => `
            <a href="${practicePath(subject, position)}"${position === index ? ' aria-current="page"' : ''}>${item.title}</a>
          `).join('')}
        </nav>
      </div>
      <h2 class="exercise-title">${title}</h2>
      <p class="intro exercise-prompt">${escapeText(prompt)}</p>
      ${checks ? '<p class="exercise-note">Run code calls your function with sample inputs and displays its return values.</p>' : ''}
      <div class="lesson-grid exercise-grid">
        <section class="panel" aria-labelledby="editor-title">
          <h2 id="editor-title"><label for="python-code">Your Python code</label></h2>
          <textarea id="python-code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" maxlength="10000"></textarea>
          <div class="controls">
            <button id="run-code" class="primary-button" type="button">Run code</button>
            <button id="reset-code" type="button">Reset code</button>
          </div>
        </section>
        <section class="panel" aria-labelledby="expected-title">
          <h2 id="expected-title">Expected output</h2>
          <pre>${escapeText(expected)}</pre>
          <h2 class="output-title">Your output</h2>
          <pre id="exercise-output" class="output empty">No output yet</pre>
          <p id="run-status" class="run-status" role="status"></p>
        </section>
      </div>
    </section>`;

  const editor = app.querySelector('#python-code');
  const run = app.querySelector('#run-code');
  const reset = app.querySelector('#reset-code');
  const output = app.querySelector('#exercise-output');
  const status = app.querySelector('#run-status');
  let worker;
  let timeout;

  function stopRun() {
    clearTimeout(timeout);
    worker?.terminate();
    worker = undefined;
    run.textContent = 'Run code';
  }

  function showResult(message, content = '', tone = '') {
    status.textContent = message;
    status.dataset.tone = tone;
    output.textContent = content || 'No output yet';
    output.classList.toggle('empty', !content);
  }

  function startRun() {
    if (worker) {
      stopRun();
      showResult('Run stopped.');
      return;
    }

    const loadError = 'Python could not start. Check your internet connection and try again.';
    try {
      worker = new Worker('python-worker.js');
    } catch {
      showResult(loadError, '', 'error');
      return;
    }

    run.textContent = 'Stop run';
    showResult('Loading Python…');
    timeout = setTimeout(() => {
      stopRun();
      showResult(loadError, '', 'error');
    }, 30000);

    const activeWorker = worker;
    worker.onerror = () => {
      if (worker !== activeWorker) return;
      stopRun();
      showResult(loadError, '', 'error');
    };
    worker.onmessage = ({ data }) => {
      if (worker !== activeWorker) return;
      if (data.type === 'ready') {
        clearTimeout(timeout);
        showResult('Running your code…');
        timeout = setTimeout(() => {
          stopRun();
          showResult('The run took too long. Check your loops and try again.', '', 'error');
        }, 3000);
        return;
      }

      stopRun();
      if (data.type === 'load-error') showResult(loadError, '', 'error');
      else if (data.error) {
        showResult('Python stopped with an error. Edit your code and try again.',
          [data.stdout, data.stderr, data.error].filter(Boolean).join('\n'), 'error');
      } else if (!data.truncated && !data.stderr && data.stdout.trim() === expected.trim()) {
        showResult('Your output matches!', data.stdout, 'success');
      } else {
        const message = data.truncated
          ? 'Output limit reached. Check how much your code prints.'
          : 'Compare your output with the expected output and try again.';
        showResult(message, [data.stdout, data.stderr].filter(Boolean).join('\n'));
      }
    };
    worker.postMessage({ code: editor.value, checks, inputs });
  }

  editor.value = drafts.get(path) ?? starter;
  editor.addEventListener('input', () => { drafts.set(path, editor.value); });
  run.addEventListener('click', startRun);
  reset.addEventListener('click', () => {
    stopRun();
    drafts.delete(path);
    editor.value = starter;
    showResult('');
    editor.focus();
  });
  leavePage = stopRun;
}

function route(moveFocus = false) {
  leavePage();
  leavePage = () => {};
  const path = location.hash || home;
  const pages = {
    [home]: [showHome, home, 'Labs'],
    [lab]: [showLab, home, 'Lab 2'],
  };
  for (const subject of subjects) {
    const example = lessonPath(subject);
    pages[example] = [() => showExample(subject), lab, subject.title];
    subject.exercises.forEach((item, index) => {
      pages[practicePath(subject, index)] = [() => showExercise(subject, index), example, item.title];
    });
  }
  const page = Object.hasOwn(pages, path) ? pages[path] : null;
  back.href = page ? page[1] : home;
  back.textContent = path === home ? 'Labs' : 'Back';
  document.title = `${page ? page[2] : 'Page unavailable'} · Python Explained Visually`;
  if (page) page[0]();
  else app.innerHTML = '<h1 class="page-title">Page unavailable</h1><a href="#/">Browse labs</a>';
  if (moveFocus) {
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener('hashchange', () => route(true));
route();
