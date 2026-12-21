// The round moon window is the clock: lattice shadows crawl as
// bells pass, and dawn arrives through it before the door opens.
export function moonGlow(state) {
  return state.escaped ? 1 : 0.55 + state.bell * 0.06;
}
export function windowLine(state) {
  return state.escaped
    ? 'Dawn, framed round. The house lets go of the light.'
    : 'The moon sits in the lattice like a held coin.';
}
export function isDawn(state) {
  return state.escaped || state.bell >= 7;
}
