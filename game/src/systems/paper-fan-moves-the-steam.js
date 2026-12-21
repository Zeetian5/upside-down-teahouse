// The paper fan is the eraser: one wave clears the mirror, the
// next fogs it again. Reading twice is allowed; guessing is not.
export function fanMirror(state) {
  state.mirrorFogged = !state.mirrorFogged;
  return state.mirrorFogged;
}
export function fanLine(state) {
  return state.mirrorFogged
    ? 'Steam rolls back over the glass. 3 · 8 · 5 again.'
    : 'The mirror clears. Whatever it said, it said.';
}
