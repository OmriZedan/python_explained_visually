const app = document.querySelector('#app');
const back = document.querySelector('#back');
const home = '#/';
const labs = [
  { number: '02', path: '#/lab-2', title: 'Python foundations',
    intro: 'Explore the building blocks behind your first Python programs.', subjects },
  { number: '03', path: '#/lab-3', title: 'Sequences and data',
    intro: 'Work with ranges, nested lists, text files, and dates.', subjects: lab3Subjects },
  { number: '04', path: '#/lab-4', title: 'Loops and number bases',
    intro: 'Transform collections, convert fractions between number bases, and reshape tables.', subjects: lab4Subjects },
  { number: '05', path: '#/lab-5', title: 'Sorting and sort keys',
    intro: 'Order values, compare sequences, and sort by computed keys.', subjects: lab5Subjects },
  { number: '06', path: '#/lab-6', title: 'Timing and efficiency',
    intro: 'Filter measurements, warm up benchmarks, and compare how work grows.', subjects: lab6Subjects },
  { number: '07', path: '#/lab-7', title: 'Search and reduction',
    intro: 'Narrow search ranges, reduce problems, and compare how algorithms scale.', subjects: lab7Subjects },
];
const drafts = new Map();
let hintLanguage = 'en';
let descriptionLanguage = 'en';
let leavePage = () => {};

function lessonPath(lab, subject) {
  return `${lab.path}/${subject.id}`;
}

function practicePath(lab, subject, index = 0) {
  const path = `${lessonPath(lab, subject)}/practice`;
  return index === 0 ? path : `${path}/${index + 1}`;
}

function escapeText(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function setLocalizedText(element, language, text) {
  element.lang = language;
  element.dir = language === 'he' ? 'rtl' : 'ltr';
  element.replaceChildren();
  text.split('`').forEach((part, index) => {
    if (index % 2 === 0) {
      element.append(part);
    } else {
      const code = document.createElement('code');
      code.dir = 'ltr';
      code.textContent = part;
      element.append(code);
    }
  });
}

function bindDescription(lab, subject, index, english) {
  const description = app.querySelector('#localized-description');
  const button = app.querySelector('#description-language');
  const status = app.querySelector('#localized-check-note');
  const lessonTranslation = index === 0 ? subject.hebrew : subject.exercises[index - 1].hebrew;
  const hebrew = lessonTranslation ?? hebrewDescriptions[`${Number(lab.number)}/${subject.id}`][index];

  function render() {
    const inHebrew = descriptionLanguage === 'he';
    setLocalizedText(description, descriptionLanguage, inHebrew ? hebrew : english);
    if (status) setLocalizedText(status, descriptionLanguage, inHebrew
      ? 'לחיצה על Run code קוראת לפונקציה שלכם עם קלט לדוגמה ומציגה את הערכים שהיא מחזירה.'
      : 'Run code calls your function with sample inputs and displays its return values.');
    button.textContent = inHebrew ? 'English' : 'עברית';
    button.lang = inHebrew ? 'en' : 'he';
    button.setAttribute('aria-label', inHebrew ? 'Show description in English' : 'הצגת התיאור בעברית');
  }

  render();
  button.addEventListener('click', () => {
    descriptionLanguage = descriptionLanguage === 'he' ? 'en' : 'he';
    render();
  });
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
        <div class="lab-bubbles" aria-label="Available labs">
          ${labs.map((lab) => `
            <a class="lab-bubble" href="${lab.path}">
              <span class="bubble-top">Lab ${lab.number}</span>
              <strong>${lab.title}</strong>
              <span class="bubble-bottom">Explore lab</span>
            </a>`).join('')}
        </div>
      </div>
    </section>`;
}

function showLab(lab) {
  app.innerHTML = `
    <section>
      <p class="eyebrow">Lab ${lab.number}</p>
      <h1 class="page-title">${lab.title}</h1>
      <p class="intro">${lab.intro}</p>
      <ul class="topics" aria-label="Lab ${Number(lab.number)} subjects">
        ${lab.subjects.map((subject) => `
          <li><a class="topic active-topic" href="${lessonPath(lab, subject)}"><strong>${subject.title}</strong><span>Example and practice</span></a></li>
        `).join('')}
      </ul>
    </section>`;
}

function showExample(lab, subject) {
  const playable = lab.number === '02' && subject.id === 'warm-up';
  const trace = subject.trace ?? exampleTraces[subject.id];
  app.innerHTML = `
    <section>
      <div class="localized-heading">
        <p class="eyebrow">Lab ${lab.number} / ${subject.title}</p>
        <button id="description-language" class="language-button" type="button" aria-controls="localized-description"></button>
      </div>
      <h1 class="page-title">${subject.heading}</h1>
      <p id="localized-description" class="intro" aria-live="polite"></p>
      <div class="lesson-grid">
        <section class="panel" aria-labelledby="example-code">
          <h2 id="example-code">Python code</h2>
          <pre><code>${playable
            ? 'def is_odd(n):\n<span class="trace-line">    return <span id="trace-modulo">n % 2</span> == 1</span>\n\n<span id="trace-call" class="trace-line">print(is_odd(5))</span>'
            : trace
              ? `${escapeText(trace.code)}\n\n<span id="trace-call" class="trace-line"></span>`
              : escapeText(subject.code)}</code></pre>
          <h2 class="output-title">Console output</h2>
          <pre class="example-output">${(playable || trace) ? '<span id="trace-output" class="empty">Waiting for Play</span>' : escapeText(subject.output)}</pre>
        </section>
        <section class="panel" aria-labelledby="mental-model">
          <h2 id="mental-model">${subject.model}</h2>
          ${playable ? `
            <form class="trace-form">
              <ol class="model-stages trace-stages">
                <li>
                  <label for="trace-argument">Argument</label>
                  <input id="trace-argument" type="text" inputmode="text" value="5" maxlength="120"
                    autocomplete="off" spellcheck="false" aria-describedby="trace-status">
                </li>
                <li><span>Remainder</span><code id="trace-remainder">—</code></li>
                <li><span>Return value</span><code id="trace-result">—</code></li>
              </ol>
              <div class="controls trace-controls">
                <button class="primary-button" type="submit">Play</button>
                <p id="trace-status" class="run-status" role="status">Enter any whole number, including zero or a negative number.</p>
              </div>
            </form>` : `
            <form class="trace-form">
              <div class="trace-fields">
                ${trace.fields.map(([label, value, options], index) => `
                  <label for="trace-field-${index}">${label}</label>
                  ${Array.isArray(options)
                    ? `<select id="trace-field-${index}">
                        <option value="">Omitted (uses other)</option>
                        ${options.map((option) => `<option>${option}</option>`).join('')}
                      </select>`
                    : `<input id="trace-field-${index}" value="${value}" placeholder="${options ?? ''}"
                           autocomplete="off" spellcheck="false" maxlength="32">`}
                `).join('')}
              </div>
              <ol class="model-stages trace-stages" id="trace-steps" aria-label="Calculation steps"></ol>
              <div class="controls trace-controls">
                <button class="primary-button" type="submit">Play</button>
                <p id="trace-status" class="run-status" role="status"></p>
              </div>
            </form>`}
        </section>
      </div>
      <a class="practice-link" href="${practicePath(lab, subject)}">Do it yourself</a>
    </section>`;
  bindDescription(lab, subject, 0, subject.concept);
  if (playable) bindOddTrace();
  else bindExampleTrace(trace);
}

function bindOddTrace() {
  const form = app.querySelector('.trace-form');
  const input = form.querySelector('input');
  const rows = [...form.querySelectorAll('li')];
  const status = form.querySelector('#trace-status');
  const call = app.querySelector('#trace-call');
  const modulo = app.querySelector('#trace-modulo');
  const remainder = form.querySelector('#trace-remainder');
  const result = form.querySelector('#trace-result');
  const output = app.querySelector('#trace-output');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let timers = [];

  function cancel() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function reset() {
    cancel();
    rows.forEach((row) => row.classList.remove('trace-revealed'));
    call.classList.remove('trace-highlight');
    modulo.classList.remove('trace-highlight');
    remainder.textContent = '—';
    result.textContent = '—';
    output.textContent = 'Waiting for Play';
    output.classList.add('empty');
    status.textContent = '';
    status.removeAttribute('data-tone');
    input.removeAttribute('aria-invalid');
    call.textContent = 'print(is_odd(n))';
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    reset();
    const value = input.value.trim();
    if (!/^[+-]?[0-9]+$/.test(value)) {
      input.setAttribute('aria-invalid', 'true');
      status.dataset.tone = 'error';
      status.textContent = 'Enter a whole number such as -3, 0, or 12.';
      input.focus();
      return;
    }

    const argument = BigInt(value);
    // Python’s remainder takes the sign of the divisor.
    const rest = (argument % 2n + 2n) % 2n;
    const isOdd = rest === 1n;
    const label = isOdd ? 'True' : 'False';
    call.textContent = `print(is_odd(${argument}))`;
    output.textContent = 'Running…';
    call.classList.add('trace-highlight');
    rows[0].classList.add('trace-revealed');
    status.textContent = 'The function receives your argument as n.';

    function revealRemainder() {
      call.classList.remove('trace-highlight');
      modulo.classList.add('trace-highlight');
      remainder.textContent = `${argument} % 2 = ${rest}`;
      rows[1].classList.add('trace-revealed');
      status.textContent = `Dividing by 2 leaves a remainder of ${rest}.`;
    }

    function revealResult() {
      modulo.classList.remove('trace-highlight');
      result.textContent = `${rest} == 1 → ${label}`;
      rows[2].classList.add('trace-revealed');
      output.textContent = label;
      output.classList.remove('empty');
      status.textContent = `The function returns ${label}. ${argument} is ${isOdd ? 'odd' : 'even'}.`;
    }

    if (reducedMotion.matches) {
      revealRemainder();
      revealResult();
    } else {
      timers = [setTimeout(revealRemainder, 480), setTimeout(revealResult, 1050)];
    }
  });
  input.addEventListener('input', reset);
  leavePage = cancel;
}

function bindExampleTrace(trace) {
  const form = app.querySelector('.trace-form');
  const fields = [...form.querySelectorAll('input, select')];
  const steps = app.querySelector('#trace-steps');
  const status = app.querySelector('#trace-status');
  const output = app.querySelector('#trace-output');
  const call = app.querySelector('#trace-call');
  let timer;

  function reset() {
    clearTimeout(timer);
    steps.replaceChildren();
    call.textContent = '';
    call.classList.remove('trace-highlight');
    output.textContent = 'Waiting for Play';
    output.classList.add('empty');
    status.textContent = '';
    status.removeAttribute('data-tone');
  }

  form.addEventListener('input', reset);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    reset();
    let result;
    try {
      result = trace.run(fields.map((field) => field.value.trim()));
    } catch (error) {
      status.dataset.tone = 'error';
      status.textContent = error.message;
      return;
    }

    const expression = trace.rounded ? `round(${result.call}, 6)` : result.call;
    call.textContent = trace.format ? `print(f"{${expression}:${trace.format}}")` : `print(${expression})`;
    call.classList.add('trace-highlight');
    output.textContent = 'Running…';
    status.textContent = 'Tracing the function call…';

    const resultLabel = trace.rounded ? 'Rounded output' : trace.format ? 'Formatted output' : 'Return value';
    const queue = [...result.steps, [resultLabel, result.output]];
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function reveal(index) {
      const [label, detail] = queue[index];
      const row = document.createElement('li');
      const title = document.createElement('span');
      const value = document.createElement('code');
      title.textContent = label;
      value.textContent = detail;
      row.append(title, value);
      row.className = 'trace-revealed';
      steps.append(row);
      const finished = index === queue.length - 1;
      row.classList.toggle('trace-final', finished);
      if (finished) {
        output.textContent = result.output;
        output.classList.remove('empty');
        call.classList.remove('trace-highlight');
        status.textContent = `Result: ${result.output}`;
      } else if (reducedMotion) {
        reveal(index + 1);
      } else {
        timer = setTimeout(() => reveal(index + 1), 310);
      }
    }
    if (reducedMotion) reveal(0);
    else timer = setTimeout(() => reveal(0), 250);
  });
  leavePage = () => clearTimeout(timer);
}

function showExercise(lab, subject, index) {
  const { starter: template, expected: target, prompt, title, check, inputs, useLeapDraft,
    useMessageDraft, dynamicYear, files } = subject.exercises[index];
  const priorIndex = useLeapDraft ? 0 : useMessageDraft ? 1 : null;
  const priorCode = priorIndex === null ? '' : drafts.get(practicePath(lab, subject, priorIndex));
  const starter = priorCode ? `${priorCode.trimEnd()}\n\n${template}` : template;
  const year = new Date().getFullYear();
  const expected = dynamicYear ? [2000, 2100, year].map((sample) => {
    const leap = sample % 4 === 0 && (sample % 100 !== 0 || sample % 400 === 0);
    const tense = sample < year ? (leap ? 'was' : 'was not')
      : sample === year ? (leap ? 'is' : 'is not') : (leap ? 'will be' : 'will not be');
    return `Year ${sample} ${tense} a leap year`;
  }).join('\n') : target;
  const checks = dynamicYear ? `${check}\nprint(leap_year_user_message(${year}))` : check;
  const path = practicePath(lab, subject, index);
  const solution = subject.exercises[index].solution ?? exerciseSolutions[`${Number(lab.number)}/${subject.id}`][index];
  app.innerHTML = `
    <section>
      <div class="localized-heading">
        <p class="eyebrow">Lab ${lab.number} / ${subject.title} / Practice</p>
        <button id="description-language" class="language-button" type="button" aria-controls="localized-description"></button>
      </div>
      <h1 class="page-title">Do it yourself.</h1>
      <div class="practice-nav">
        <a class="practice-link" href="${lessonPath(lab, subject)}">Back to example</a>
        <nav class="exercise-picker" aria-label="Exercises">
          ${subject.exercises.map((item, position) => `
            <a href="${practicePath(lab, subject, position)}"${position === index ? ' aria-current="page"' : ''}>${item.title}</a>
          `).join('')}
        </nav>
      </div>
      <h2 class="exercise-title">${title}</h2>
      <p id="localized-description" class="intro exercise-prompt" aria-live="polite"></p>
      ${checks ? '<p id="localized-check-note" class="exercise-note"></p>' : ''}
      ${files ? `<details class="sample-files">
        <summary>View sample files</summary>
        ${Object.entries(files).map(([name, contents]) =>
          `<p><code>${escapeText(name)}</code></p><pre>${escapeText(contents)}</pre>`).join('')}
      </details>` : ''}
      <div class="lesson-grid exercise-grid">
        <section class="panel" aria-labelledby="editor-title">
          <div class="code-panel-heading">
            <h2 id="editor-title"><label for="python-code">Your Python code</label></h2>
            <div class="code-copy">
              <span id="copy-status" role="status"></span>
              <button id="copy-code" type="button">Copy code</button>
            </div>
          </div>
          <textarea id="python-code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" maxlength="10000"></textarea>
          <div id="worked-solution" class="worked-solution" hidden>
            <p class="exercise-note">Hover over or focus a highlighted line to see why it works.</p>
            <pre id="solution-code" aria-label="Worked Python solution"></pre>
          </div>
          <div class="controls exercise-controls">
            <button id="run-code" class="primary-button" type="button">Run code</button>
            <button id="reset-code" type="button">Reset code</button>
            <button id="show-solution" type="button" aria-controls="worked-solution" aria-expanded="false">Show me how</button>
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
    </section>
    <div id="solution-note" class="solution-note" role="group" aria-label="Line explanation" hidden>
      <p id="solution-note-text" aria-live="polite"></p>
      <button id="solution-note-language" type="button"></button>
    </div>`;

  bindDescription(lab, subject, index + 1, prompt);
  const editor = app.querySelector('#python-code');
  const run = app.querySelector('#run-code');
  const reset = app.querySelector('#reset-code');
  const output = app.querySelector('#exercise-output');
  const status = app.querySelector('#run-status');
  const reveal = app.querySelector('#show-solution');
  const worked = app.querySelector('#worked-solution');
  const heading = app.querySelector('#editor-title');
  const copy = app.querySelector('#copy-code');
  const copyStatus = app.querySelector('#copy-status');
  const notes = bindSolutionNotes(solution);
  let showingSolution = false;
  let copyRequest = 0;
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

    const loadError = 'The browser’s Python runtime could not start. Reload and try again.';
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
        showResult(showingSolution ? 'Running the worked solution…' : 'Running your code…');
        timeout = setTimeout(() => {
          stopRun();
          showResult('The run took too long. Check your loops and try again.', '', 'error');
        }, 3000);
        return;
      }

      stopRun();
      if (data.type === 'load-error') showResult(loadError, data.detail, 'error');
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
    worker.postMessage({ code: showingSolution ? solution.code : editor.value, checks, inputs, files });
  }

  editor.value = drafts.get(path) ?? starter;
  editor.addEventListener('input', () => { drafts.set(path, editor.value); });
  copy.addEventListener('click', async () => {
    const request = ++copyRequest;
    const source = showingSolution ? solution.code : editor.value;
    copyStatus.textContent = '';
    let message;
    try {
      await navigator.clipboard.writeText(source);
      message = 'Copied!';
    } catch {
      message = 'Could not copy. Select the code to copy it.';
    }
    if (request === copyRequest) copyStatus.textContent = message;
  });
  run.addEventListener('click', startRun);
  reset.addEventListener('click', () => {
    stopRun();
    drafts.delete(path);
    editor.value = starter;
    showResult('');
    editor.focus();
  });
  reveal.addEventListener('click', () => {
    stopRun();
    notes.close();
    showResult('');
    showingSolution = !showingSolution;
    copyRequest += 1;
    copyStatus.textContent = '';
    editor.hidden = showingSolution;
    reset.hidden = showingSolution;
    worked.hidden = !showingSolution;
    heading.innerHTML = showingSolution ? 'Worked solution' : '<label for="python-code">Your Python code</label>';
    reveal.textContent = showingSolution ? 'Back to my code' : 'Show me how';
    reveal.setAttribute('aria-expanded', String(showingSolution));
  });
  leavePage = () => {
    stopRun();
    notes.dispose();
  };
}

function bindSolutionNotes({ code, notes }) {
  const listing = app.querySelector('#solution-code');
  const note = app.querySelector('#solution-note');
  const noteText = note.querySelector('p');
  const languageButton = note.querySelector('button');
  const descriptions = new Map(notes.map(([line, en, he]) => [line, { en, he }]));
  const annotatedLines = [];
  let active;
  let hideTimer;

  function close() {
    clearTimeout(hideTimer);
    note.hidden = true;
    active = undefined;
  }

  function scheduleClose() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      if (!note.matches(':hover, :focus-within') && document.activeElement !== active?.line) close();
    }, 220);
  }

  function renderHint() {
    const { line, translation } = active;
    const hebrew = hintLanguage === 'he';
    setLocalizedText(noteText, hintLanguage, translation[hintLanguage]);
    languageButton.textContent = hebrew ? 'English' : 'עברית';
    languageButton.lang = hebrew ? 'en' : 'he';
    languageButton.setAttribute('aria-label', hebrew ? 'Show hint in English' : 'הצגת הרמז בעברית');
    const anchor = line.getBoundingClientRect();
    const box = note.getBoundingClientRect();
    note.style.left = `${Math.max(12, Math.min(anchor.left + 18, document.documentElement.clientWidth - box.width - 12))}px`;
    const below = anchor.bottom + 6;
    note.style.top = `${below + box.height + 12 <= window.innerHeight ? below : Math.max(12, anchor.top - box.height - 6)}px`;
  }

  function open(line, translation) {
    clearTimeout(hideTimer);
    active = { line, translation };
    note.hidden = false;
    renderHint();
  }

  languageButton.addEventListener('click', () => {
    hintLanguage = hintLanguage === 'he' ? 'en' : 'he';
    renderHint();
  });
  languageButton.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || !active) return;
    event.preventDefault();
    const { line } = active;
    const nextLine = annotatedLines[annotatedLines.indexOf(line) + 1];
    close();
    (event.shiftKey ? line : nextLine ?? app.querySelector('#run-code')).focus();
  });

  code.split('\n').forEach((text, index) => {
    const description = descriptions.get(index + 1);
    const line = document.createElement(description ? 'button' : 'span');
    line.textContent = text || ' ';
    if (description) {
      line.type = 'button';
      line.className = 'annotated-line';
      // A persistent description works even before the floating note is shown.
      const accessible = document.createElement('span');
      accessible.hidden = true;
      accessible.id = `solution-description-${index}`;
      accessible.textContent = description[hintLanguage].replaceAll('`', '');
      accessible.lang = hintLanguage;
      listing.after(accessible);
      line.setAttribute('aria-describedby', accessible.id);
      line.addEventListener('pointerenter', () => open(line, description));
      line.addEventListener('pointerleave', scheduleClose);
      annotatedLines.push(line);
      line.addEventListener('focus', () => {
        accessible.textContent = description[hintLanguage].replaceAll('`', '');
        accessible.lang = hintLanguage;
        open(line, description);
      });
      line.addEventListener('keydown', (event) => {
        if (event.key === 'Tab' && !event.shiftKey && active?.line === line) {
          event.preventDefault();
          languageButton.focus();
        }
      });
      line.addEventListener('blur', scheduleClose);
      line.addEventListener('click', () => open(line, description));
    }
    listing.append(line, '\n');
  });

  const onEscape = (event) => {
    if (event.key !== 'Escape' || !active) return;
    if (note.contains(document.activeElement)) active.line.focus();
    close();
  };
  note.addEventListener('pointerenter', () => clearTimeout(hideTimer));
  note.addEventListener('pointerleave', scheduleClose);
  note.addEventListener('focusout', scheduleClose);
  window.addEventListener('keydown', onEscape);
  window.addEventListener('scroll', close, true);
  window.addEventListener('resize', close);
  return {
    close,
    dispose() {
      close();
      window.removeEventListener('keydown', onEscape);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    },
  };
}

function route(moveFocus = false) {
  leavePage();
  leavePage = () => {};
  const path = location.hash || home;
  const pages = {
    [home]: [showHome, home, 'Labs'],
  };
  for (const lab of labs) {
    pages[lab.path] = [() => showLab(lab), home, `Lab ${Number(lab.number)}`];
    for (const subject of lab.subjects) {
      const example = lessonPath(lab, subject);
      pages[example] = [() => showExample(lab, subject), lab.path, subject.title];
      subject.exercises.forEach((item, index) => {
        pages[practicePath(lab, subject, index)] = [() => showExercise(lab, subject, index), example, item.title];
      });
    }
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

const pullButton = document.querySelector('#git-pull');
const pullStatus = document.querySelector('#git-pull-status');

const updateDot = pullButton.querySelector('.git-update-dot');
let updateCheckRunning = false;
let updateCheckVersion = 0;

function showGitUpdates(behind) {
  updateDot.hidden = behind === 0;
  if (behind > 0) {
    const label = `${behind} new ${behind === 1 ? 'commit' : 'commits'} on the upstream branch`;
    pullButton.title = label;
    pullButton.setAttribute('aria-label', `Git pull · ${label}`);
  } else {
    pullButton.removeAttribute('title');
    pullButton.removeAttribute('aria-label');
  }
}

function requestGit(path) {
  return fetch(path, {
    method: 'POST',
    mode: 'same-origin',
    headers: { 'X-App-Action': 'git-pull' },
  });
}

async function checkGitUpdates() {
  if (document.hidden || pullButton.disabled || updateCheckRunning) return;
  updateCheckRunning = true;
  const version = updateCheckVersion;
  try {
    const response = await requestGit('/api/git-status');
    if (response.ok) {
      const { behind } = await response.json();
      if (version === updateCheckVersion && Number.isInteger(behind) && behind >= 0) {
        showGitUpdates(behind);
      }
    }
  } catch {
    // Keep the last confirmed result when the remote is temporarily unavailable.
  } finally {
    updateCheckRunning = false;
  }
}

void checkGitUpdates();
window.setInterval(checkGitUpdates, 120_000);

pullButton.addEventListener('click', async () => {
  updateCheckVersion += 1;
  pullButton.disabled = true;
  pullStatus.textContent = 'Pulling from Git…';
  try {
    const response = await requestGit('/api/git-pull');
    if (response.status === 501) {
      pullStatus.textContent = 'Start the app with serve.py to use Git pull.';
      return;
    }
    const { message } = await response.json();
    pullStatus.textContent = message;
    if (response.ok) {
      showGitUpdates(0);
      window.close();
    }
  } catch {
    pullStatus.textContent = 'Could not reach the local update service. Check that serve.py is running.';
  } finally {
    pullButton.disabled = false;
  }
});

window.addEventListener('hashchange', () => route(true));
route();
