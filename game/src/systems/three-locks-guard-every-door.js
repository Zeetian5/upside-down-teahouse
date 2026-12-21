// Forty-five locks across fifteen nights, three on every door:
// mirror, gravity, cups. Each opens only after the one before.
export const LOCK_ORDER = ['mirror code', 'key falls up', 'cups poured'];
export function lockState(state, index) {
  if (index < state.solved) return 'open';
  if (index === state.solved) return 'next';
  return 'sealed';
}
export function solvedPill(state) {
  const lines = {
    cover: 'Solved 1 of 3 locks: the mirror remembered 3-8-5',
    steam: 'Clue in plain sight: steam writes 3 · 8 · 5',
    flip: 'Solved 2 of 3 locks: the key fell up into the bowl',
    escape: 'Solved 3 of 3 locks: full, half, empty — open air',
  };
  return lines[state.stage] ?? lines.cover;
}
export function lockTotal() {
  return 15 * LOCK_ORDER.length;
}
