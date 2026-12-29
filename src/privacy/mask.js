export function maskSampleId(id, isRevealed) {
  if (!id) return '';
  if (isRevealed) return id;
  return `••••${id.slice(-2)}`;
}
