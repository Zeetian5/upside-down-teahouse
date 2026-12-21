// The house bell is the room's one physics verb: every ring turns
// gravity over, so loose things fall toward whichever surface is
// "down" now. Locks downstream read the direction, never the bell.
export function flipGravity(state) {
  state.bell += 1;
  state.gravity = state.gravity === 'down' ? 'up' : 'down';
  state.lastFlipAt = state.t;
  return state.gravity;
}
export function gravitySign(state) {
  return state.gravity === 'up' ? -1 : 1;
}
export function ceilingIsFloor(state) {
  return state.gravity === 'up';
}
export function bellsUntilDawn(state) {
  return Math.max(0, 7 - state.bell);
}
