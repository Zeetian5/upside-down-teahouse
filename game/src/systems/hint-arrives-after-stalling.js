// Hints wait until the room has stalled. A fresh player gets the
// room; a stuck player gets Auntie Sora clearing her throat.
export function stallSeconds(state) {
  return state.t - state.lastProgressAt;
}
export function hintDue(state) {
  return stallSeconds(state) > 45 && !state.escaped;
}
export function hintFor(state) {
  if (!hintDue(state)) return null;
  const hints = [
    'Kettle, mirror, steam. In that order, child.',
    'The key is high because down is wrong. Ring something.',
    'Read the painting with your hands: full, half, empty.',
  ];
  return hints[Math.min(state.solved, 2)];
}
export function markProgress(state) {
  state.lastProgressAt = state.t;
}
