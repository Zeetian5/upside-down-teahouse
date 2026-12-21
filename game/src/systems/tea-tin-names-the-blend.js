// The tin's label is a clue in plain sight: blend name, steep
// count, and a warning about bells in very small print.
export function tinLabel(state) {
  return `${state.blend} blend · steep three times · mind the bell`;
}
export function cycleBlend(state) {
  const order = ['moon', 'ember', 'moss'];
  state.blend = order[(order.indexOf(state.blend) + 1) % order.length];
  return state.blend;
}
