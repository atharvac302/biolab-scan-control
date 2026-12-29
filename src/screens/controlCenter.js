function createScannerIcon() {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '28');
  svg.setAttribute('height', '28');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('aria-hidden', 'true');

  const path = document.createElementNS(ns, 'path');
  path.setAttribute(
    'd',
    'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10',
  );
  svg.appendChild(path);
  return svg;
}

export function renderControlCenter(onScanTap) {
  const section = document.createElement('section');
  section.className = 'screen';

  const heading = document.createElement('h1');
  heading.className = 'screen-title';
  heading.textContent = 'Control Center';

  const grid = document.createElement('div');
  grid.className = 'control-grid';

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'control-tile';
  button.addEventListener('click', onScanTap);

  const label = document.createElement('span');
  label.textContent = 'Scan label';

  button.append(createScannerIcon(), label);

  const note = document.createElement('p');
  note.className = 'muted-note';
  note.textContent = 'This control launches the scanner and holds no sample data.';

  grid.appendChild(button);
  section.append(heading, grid, note);
  return section;
}
