const state = {
  screen: 'controlCenter',
  isLocked: true,
  passcodeLength: 0,
  scannedSample: null,
  scanProblem: null,
  isRevealed: false,
};

export function getState() {
  return { ...state };
}

export function setLocked(locked) {
  state.isLocked = Boolean(locked);
  state.passcodeLength = 0;
  state.isRevealed = false;
  if (state.isLocked && state.screen !== 'controlCenter') {
    state.screen = 'controlCenter';
    state.scannedSample = null;
    state.scanProblem = null;
  }
}

export function openFromControlCenter() {
  state.scannedSample = null;
  state.scanProblem = null;
  state.isRevealed = false;
  state.passcodeLength = 0;
  state.screen = state.isLocked ? 'unlock' : 'scanner';
}

export function pushPasscodeDigit() {
  if (state.screen !== 'unlock') return;
  state.passcodeLength += 1;
  if (state.passcodeLength < 4) return;
  state.isLocked = false;
  state.passcodeLength = 0;
  state.screen = 'scanner';
}

export function popPasscodeDigit() {
  if (state.passcodeLength === 0) return;
  state.passcodeLength -= 1;
}

export function openScanner() {
  state.scannedSample = null;
  state.scanProblem = null;
  state.isRevealed = false;
  state.screen = 'scanner';
}

export function showSampleResult(sample) {
  state.isRevealed = false;
  if (!sample) {
    state.scannedSample = null;
    state.scanProblem = 'Label not recognised';
    state.screen = 'result';
    return;
  }
  state.scannedSample = sample;
  state.scanProblem = null;
  state.screen = 'result';
}

export function setRevealed(revealed) {
  if (state.screen !== 'result' || !state.scannedSample) {
    state.isRevealed = false;
    return;
  }
  state.isRevealed = Boolean(revealed);
}

export function returnToControlCenter() {
  state.screen = 'controlCenter';
  state.passcodeLength = 0;
  state.scannedSample = null;
  state.scanProblem = null;
  state.isRevealed = false;
}
