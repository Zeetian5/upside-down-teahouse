// Lock three. The cup painting is the recipe and the room is the
// measure: full, half, empty, left to right, no other order opens.
export const CUP_LEVELS = [1, 0.5, 0];
export function pourCups(state, levels = CUP_LEVELS) {
  state.cups = [...levels];
  const right = levels.every((f, i) => Math.abs(f - CUP_LEVELS[i]) < 0.01);
  if (right && state.keyInBowl) {
    state.solved = 3;
    state.escaped = true;
  }
  return right;
}
export function cupWords(levels = CUP_LEVELS) {
  return levels.map((f) => (f === 1 ? 'full' : f === 0 ? 'empty' : 'half')).join(', ');
}
