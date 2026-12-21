// Escaping early is the elegance the house scores: bells unspent
// and clues noticed add up, brute force adds nothing.
export function escapeScore(state) {
  if (!state.escaped) return 0;
  const bellsSaved = Math.max(0, 7 - state.bell) * 400;
  const clues = state.clueLog.length * 25;
  return 6000 + bellsSaved + clues;
}
export function scoreBand(score) {
  if (score >= 7000) return 'the house applauds, upside down';
  if (score >= 6000) return 'a clean escape';
  return 'out, eventually';
}
