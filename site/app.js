const app = document.querySelector('#app');
const back = document.querySelector('#back');
const home = '#/';
const lab = '#/lab-2';
const lesson = '#/lab-2/for-loop';

const subjects = [
  'Function definitions', 'Basic arithmetic', 'If statements', 'For loops',
  'Fibonacci numbers', 'Euler’s number e', 'The None value', 'The round() function',
];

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
        ${subjects.map((subject) => subject === 'For loops'
          ? `<li><a class="topic active-topic" href="${lesson}"><strong>${subject}</strong><span>Open lesson</span></a></li>`
          : `<li><div class="topic"><strong>${subject}</strong><span>In development</span></div></li>`).join('')}
      </ul>
    </section>`;
}

function showLesson() {
  const numbers = [2, 4, 6];
  let step = 0;
  app.innerHTML = `
    <section>
      <p class="eyebrow">Lab 02 / For loops</p>
      <h1 class="page-title">One item at a time.</h1>
      <p class="intro">A <code>for</code> loop takes each item in order and runs its indented body once for that item.</p>
      <div class="lesson-grid">
        <section class="panel" aria-labelledby="code-title">
          <h2 id="code-title">Python code</h2>
          <pre aria-label="Example Python code"><code><span class="line" data-line="1"><span class="syntax">for</span> number <span class="syntax">in</span> [2, 4, 6]:</span><span class="line" data-line="2">    <span class="call">print</span>(number)</span></code></pre>
          <h2 class="output-title">Console output</h2>
          <pre id="output" class="output"></pre>
        </section>
        <section class="panel visual" aria-labelledby="visual-title">
          <h2 id="visual-title">List and loop variable</h2>
          <ol class="values" aria-label="List items">${numbers.map((number) => `<li>${number}</li>`).join('')}</ol>
          <div class="binding"><code>number</code><span id="binding-value"></span></div>
          <p id="explain" class="explain" role="status"></p>
          <div class="controls">
            <button id="step" type="button">Step</button>
            <button id="reset" type="button">Reset</button>
            <span id="progress"></span>
          </div>
        </section>
      </div>
    </section>`;

  const total = numbers.length * 2 + 1;
  const items = [...app.querySelectorAll('.values li')];
  const lines = [...app.querySelectorAll('.line')];
  const stepButton = app.querySelector('#step');
  const resetButton = app.querySelector('#reset');

  function renderStep() {
    const finished = step === total;
    const index = Math.floor((step - 1) / 2);
    const current = numbers[Math.min(index, numbers.length - 1)];
    const printed = Math.min(Math.floor(step / 2), numbers.length);
    const binding = app.querySelector('#binding-value');
    const output = app.querySelector('#output');
    const explanation = app.querySelector('#explain');
    const currentLine = step === 0 || finished ? 0 : step % 2 === 1 ? 1 : 2;

    items.forEach((item, position) => {
      const selected = position === index && !finished;
      item.classList.toggle('selected', selected);
      if (selected) item.setAttribute('aria-current', 'true');
      else item.removeAttribute('aria-current');
    });
    lines.forEach((line) => line.classList.toggle('executing', Number(line.dataset.line) === currentLine));

    binding.textContent = step === 0 ? 'Unassigned' : current;
    output.textContent = numbers.slice(0, printed).join('\n') || 'No output yet';
    output.classList.toggle('empty', printed === 0);
    if (step === 0) explanation.textContent = 'Press Step to assign the first list item to number.';
    else if (finished) explanation.textContent = 'The list is exhausted. The loop ends and number still holds 6.';
    else if (currentLine === 1) explanation.textContent = `Python takes the next item, ${current}, and assigns it to number.`;
    else explanation.textContent = `The loop body prints ${current}, the current value of number.`;
    app.querySelector('#progress').textContent = `${step} / ${total}`;
    if (finished && document.activeElement === stepButton) resetButton.focus();
    stepButton.disabled = finished;
  }

  stepButton.addEventListener('click', () => {
    step += 1;
    renderStep();
  });
  resetButton.addEventListener('click', () => {
    step = 0;
    renderStep();
    stepButton.focus();
  });
  renderStep();
}

function route(moveFocus = false) {
  const path = location.hash || home;
  const pages = {
    [home]: [showHome, home, 'Labs'],
    [lab]: [showLab, home, 'Lab 2'],
    [lesson]: [showLesson, lab, 'For loops'],
  };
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
