function createSampleButton(sample, onScanSample) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'sim-scan-btn';
  button.textContent = `${sample.state} label`;
  button.addEventListener('click', () => onScanSample(sample.id));
  return button;
}

export function renderScanner(samples, handlers) {
  const section = document.createElement('section');
  section.className = 'screen';

  const header = document.createElement('div');
  header.className = 'screen-header';

  const heading = document.createElement('h1');
  heading.className = 'screen-title';
  heading.textContent = 'Label scanner';

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'link-btn';
  closeBtn.textContent = 'Close';
  closeBtn.addEventListener('click', handlers.onClose);

  header.append(heading, closeBtn);

  const frame = document.createElement('div');
  frame.className = 'viewfinder';

  const prompt = document.createElement('p');
  prompt.className = 'viewfinder-text';
  prompt.textContent = 'Point at a BioLab label';

  const simNote = document.createElement('p');
  simNote.className = 'muted-note';
  simNote.textContent = 'Simulated camera. Choose a label below.';

  frame.append(prompt, simNote);

  const list = document.createElement('div');
  list.className = 'scan-list';

  samples.forEach((sample) => {
    list.appendChild(createSampleButton(sample, handlers.onScanSample));
  });

  const unknownBtn = document.createElement('button');
  unknownBtn.type = 'button';
  unknownBtn.className = 'sim-scan-btn';
  unknownBtn.textContent = 'Unknown label';
  unknownBtn.addEventListener('click', () => handlers.onScanSample(null));
  list.appendChild(unknownBtn);

  section.append(header, frame, list);
  return section;
}
