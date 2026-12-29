const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Cancel', '0', 'Del'];

function createDots(filledCount) {
  const row = document.createElement('div');
  row.className = 'pin-dots';
  row.setAttribute('aria-label', `${filledCount} of 4 digits entered`);

  for (let i = 0; i < 4; i += 1) {
    const dot = document.createElement('span');
    dot.className = i < filledCount ? 'pin-dot pin-dot--filled' : 'pin-dot';
    row.appendChild(dot);
  }
  return row;
}

function createKeyButton(key, handlers) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = key;

  if (key === 'Cancel') {
    button.className = 'key-btn key-btn--text';
    button.addEventListener('click', handlers.onCancel);
    return button;
  }
  if (key === 'Del') {
    button.className = 'key-btn key-btn--text';
    button.addEventListener('click', handlers.onDelete);
    return button;
  }
  button.className = 'key-btn';
  button.addEventListener('click', handlers.onDigit);
  return button;
}

export function renderUnlock(state, handlers) {
  const section = document.createElement('section');
  section.className = 'screen screen--center';

  const heading = document.createElement('h1');
  heading.className = 'screen-title';
  heading.textContent = 'Enter passcode';

  const note = document.createElement('p');
  note.className = 'muted-note';
  note.textContent = 'Phone is locked. Enter any 4 digits.';

  const keypad = document.createElement('div');
  keypad.className = 'keypad';
  KEYS.forEach((key) => keypad.appendChild(createKeyButton(key, handlers)));

  section.append(heading, note, createDots(state.passcodeLength), keypad);
  return section;
}
