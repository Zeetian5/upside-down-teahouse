// Four sister teahouses share one bell tower. Ring here and the
// neighbours' ceilings become floors too; their cats send word.
export const HOUSES = ['Upside-Down', 'Sideways', 'Slow-Stair', 'Mirror-Back'];
export function houseFor(seed) {
  return HOUSES[Math.abs(seed) % HOUSES.length];
}
export function neighbourReaction(state) {
  return state.gravity === 'up'
    ? 'Three houses away, a cat lands on a ceiling and complains.'
    : 'The sister houses settle. Somewhere, tea pours downward again.';
}
export function houseCount() {
  return HOUSES.length;
}
