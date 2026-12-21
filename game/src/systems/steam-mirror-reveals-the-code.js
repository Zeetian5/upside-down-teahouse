// Lock one. The mirror only shows its writing while kettle steam
// fogs the glass: three digits, warm enough to read, gone when dry.
export const MIRROR_CODE = [3, 8, 5];
export function steamMirror(state) {
  state.mirrorFogged = true;
  state.codeRead = [...MIRROR_CODE];
  if (state.solved < 1) state.solved = 1;
  return MIRROR_CODE.join('-');
}
export function codeMatches(entry) {
  return entry.length === 3 && entry.every((d, i) => d === MIRROR_CODE[i]);
}
export function mirrorHint(state) {
  return state.mirrorFogged
    ? 'The steam writes 3 · 8 · 5, plain as day.'
    : 'A cold mirror keeps its secrets. Kettle first.';
}
