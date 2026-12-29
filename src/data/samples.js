export const samples = [
  { id: 'DEMO-0142', state: 'Running', step: 3, steps: 5 },
  { id: 'DEMO-0177', state: 'Failed', step: 2, steps: 5 },
  { id: 'DEMO-0193', state: 'Done', step: 5, steps: 5 },
  { id: 'DEMO-0208', state: 'Queued', step: 1, steps: 5 },
];

export function findSampleById(id) {
  return samples.find((sample) => sample.id === id) || null;
}
