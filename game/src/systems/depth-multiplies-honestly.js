// Depth is arithmetic, not adjectives: fifteen nights, six bells
// a night, four houses, three blends. The product is the claim.
export const DEPTH = {
  nights: 15, bells: 6, houses: 4, blends: 3,
  escapes: 15 * 6 * 4 * 3, locks: 45, clues: 90, endings: 5,
};
export function depthLine() {
  return `${DEPTH.escapes.toLocaleString('en-US')} escapes · ${DEPTH.locks} locks · ${DEPTH.clues} clues · ${DEPTH.endings} endings`;
}
export function depthProduct() {
  return DEPTH.nights * DEPTH.bells * DEPTH.houses * DEPTH.blends;
}
