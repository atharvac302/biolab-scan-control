import { samples, findSampleById } from './data/samples.js';
import {
  getState,
  setLocked,
  openFromControlCenter,
  pushPasscodeDigit,
  popPasscodeDigit,
  openScanner,
  showSampleResult,
  setRevealed,
  returnToControlCenter,
} from './state.js';
import { renderControlCenter } from './screens/controlCenter.js';
import { renderUnlock } from './screens/unlock.js';
import { renderScanner } from './screens/scanner.js';
import { renderResult, syncResultReveal } from './screens/result.js';

const screenRoot = document.getElementById('screen-root');
const lockToggle = document.getElementById('lock-toggle');
const phoneLockStatus = document.getElementById('phone-lock-status');

function syncLockIndicators(isLocked) {
  const label = isLocked ? 'Locked' : 'Unlocked';
  lockToggle.textContent = `Phone: ${label}`;
  lockToggle.setAttribute('aria-pressed', String(isLocked));
  phoneLockStatus.textContent = label;
}

function buildScreen(state) {
  if (state.screen === 'unlock') {
    return renderUnlock(state, {
      onDigit: () => {
        pushPasscodeDigit();
        render();
      },
      onDelete: () => {
        popPasscodeDigit();
        render();
      },
      onCancel: () => {
        returnToControlCenter();
        render();
      },
    });
  }

  if (state.screen === 'scanner') {
    return renderScanner(samples, {
      onScanSample: (id) => {
        showSampleResult(id ? findSampleById(id) : null);
        render();
      },
      onClose: () => {
        returnToControlCenter();
        render();
      },
    });
  }

  if (state.screen === 'result') {
    return renderResult(state, {
      onRevealChange: (revealed) => {
        setRevealed(revealed);
        syncResultReveal(screenRoot, getState());
      },
      onScanAnother: () => {
        openScanner();
        render();
      },
      onDone: () => {
        returnToControlCenter();
        render();
      },
    });
  }

  return renderControlCenter(() => {
    openFromControlCenter();
    render();
  });
}

function render() {
  const state = getState();
  syncLockIndicators(state.isLocked);
  screenRoot.replaceChildren(buildScreen(state));
}

function hideIdIfNeeded() {
  const state = getState();
  if (!state.isRevealed) return;
  setRevealed(false);
  syncResultReveal(screenRoot, getState());
}

lockToggle.addEventListener('click', () => {
  setLocked(!getState().isLocked);
  render();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) hideIdIfNeeded();
});

window.addEventListener('blur', hideIdIfNeeded);
window.addEventListener('pointerup', hideIdIfNeeded);
window.addEventListener('pointercancel', hideIdIfNeeded);

render();
