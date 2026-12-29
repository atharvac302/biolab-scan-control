import { maskSampleId } from '../privacy/mask.js';

function createActions(handlers) {
  const row = document.createElement('div');
  row.className = 'action-row';

  const scanAgainBtn = document.createElement('button');
  scanAgainBtn.type = 'button';
  scanAgainBtn.className = 'secondary-btn';
  scanAgainBtn.textContent = 'Scan another';
  scanAgainBtn.addEventListener('click', handlers.onScanAnother);

  const doneBtn = document.createElement('button');
  doneBtn.type = 'button';
  doneBtn.className = 'secondary-btn';
  doneBtn.textContent = 'Done';
  doneBtn.addEventListener('click', handlers.onDone);

  row.append(scanAgainBtn, doneBtn);
  return row;
}

function attachHoldEvents(button, onRevealChange) {
  const show = () => onRevealChange(true);
  const hide = () => onRevealChange(false);

  button.addEventListener('pointerdown', show);
  button.addEventListener('pointerup', hide);
  button.addEventListener('pointercancel', hide);
  button.addEventListener('pointerleave', hide);
  button.addEventListener('blur', hide);
  button.addEventListener('contextmenu', (event) => event.preventDefault());
  button.addEventListener('keydown', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    show();
  });
  button.addEventListener('keyup', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    hide();
  });
}

function renderProblem(problemText, handlers) {
  const section = document.createElement('section');
  section.className = 'screen';

  const title = document.createElement('h1');
  title.className = 'problem-title';
  title.textContent = problemText;

  const note = document.createElement('p');
  note.className = 'muted-note';
  note.textContent = 'No sample details are available.';

  section.append(title, note, createActions(handlers));
  return section;
}

export function syncResultReveal(container, state) {
  if (!state.scannedSample) return;
  const idNode = container.querySelector('[data-sample-id]');
  if (idNode) {
    idNode.textContent = maskSampleId(state.scannedSample.id, state.isRevealed);
  }
  const holdBtn = container.querySelector('[data-hold-reveal]');
  if (!holdBtn) return;
  holdBtn.setAttribute('aria-pressed', String(state.isRevealed));
  holdBtn.textContent = state.isRevealed ? 'Release to hide ID' : 'Hold to reveal ID';
}

export function renderResult(state, handlers) {
  if (state.scanProblem || !state.scannedSample) {
    return renderProblem(state.scanProblem || 'Label not recognised', handlers);
  }

  const sample = state.scannedSample;
  const section = document.createElement('section');
  section.className = 'screen';

  const stateWord = document.createElement('h1');
  stateWord.className = 'state-word';
  stateWord.textContent = sample.state;

  const stepText = document.createElement('p');
  stepText.className = 'step-text';
  stepText.textContent = `Step ${sample.step} of ${sample.steps}`;

  const idBox = document.createElement('div');
  idBox.className = 'id-box';

  const idLabel = document.createElement('span');
  idLabel.className = 'id-label';
  idLabel.textContent = 'Sample ID';

  const idValue = document.createElement('span');
  idValue.className = 'id-value';
  idValue.dataset.sampleId = '';
  idValue.textContent = maskSampleId(sample.id, state.isRevealed);

  idBox.append(idLabel, idValue);

  const holdBtn = document.createElement('button');
  holdBtn.type = 'button';
  holdBtn.className = 'hold-btn';
  holdBtn.dataset.holdReveal = '';
  holdBtn.setAttribute('aria-pressed', 'false');
  holdBtn.textContent = 'Hold to reveal ID';
  attachHoldEvents(holdBtn, handlers.onRevealChange);

  section.append(stateWord, stepText, idBox, holdBtn, createActions(handlers));
  return section;
}
