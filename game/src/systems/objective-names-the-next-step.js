// One objective at a time, phrased as the room would phrase it.
// It changes only when a lock does, so progress is never ambiguous.
export function objectiveFor(state) {
  if (state.escaped) return 'Out before the seventh bell';
  if (state.solved >= 2) return 'Pour the three cups to the painted levels';
  if (state.solved >= 1) return 'Ring the house bell — let the key fall up';
  return 'Steam the mirror — read what it remembers';
}
export function nextAction(state) {
  if (state.escaped) return 'go';
  return ['steam', 'bell', 'pour'][Math.min(state.solved, 2)];
}
