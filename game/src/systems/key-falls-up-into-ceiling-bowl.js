// Lock two. The iron key hangs beyond reach until gravity flips;
// then it falls up, exactly where the ceiling bowl waits for it.
export function keyCanFall(state) {
  return state.gravity === 'up' && !state.keyInBowl;
}
export function dropKeyIntoBowl(state) {
  if (!keyCanFall(state)) return false;
  state.keyInBowl = true;
  if (state.solved < 2) state.solved = 2;
  return true;
}
export function keyRestingPlace(state) {
  if (state.keyInBowl) return 'the ceiling bowl';
  return state.gravity === 'up' ? 'falling up' : 'its high hook';
}
