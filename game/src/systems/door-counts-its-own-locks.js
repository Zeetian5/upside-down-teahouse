// The door keeps honest score: three padlocks, green as they open,
// and light underneath only when the third one lets go.
export function doorLocks(state) {
  return [0, 1, 2].map((i) => ({ index: i, open: i < state.solved }));
}
export function doorOpen(state) {
  return state.solved >= 3;
}
export function lightUnderDoor(state) {
  return doorOpen(state) ? 'dawn, all at once' : 'a thin line of night';
}
