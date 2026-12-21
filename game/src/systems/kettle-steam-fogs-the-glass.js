// The kettle is lock one's key and the room's metronome. Steam
// rises against gravity, whichever way gravity currently points.
export function steamPhase(t, index) {
  return Math.sin(t * 2 + index * 1.7) * 8;
}
export function kettleReady(state) {
  return !state.mirrorFogged || state.solved < 1;
}
export function kettleReview(state) {
  return state.solved >= 1 ? 'The kettle approves, quietly.' : 'The kettle waits to be useful.';
}
