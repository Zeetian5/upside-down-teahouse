// The little painting over the shelf is a recipe wearing a frame:
// three cups, three levels, no signature, no ambiguity.
export function paintingLevels() {
  return [1, 0.5, 0];
}
export function paintingCaption() {
  return 'full · half · empty';
}
export function readPainting(state) {
  state.paintingRead = true;
  return paintingCaption();
}
export function pourMatchesPainting(levels) {
  return levels.every((f, i) => Math.abs(f - paintingLevels()[i]) < 0.01);
}
