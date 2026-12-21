// Ninety clues hide in plain sight across the fifteen nights.
// The log names each tell where the player saw it, never before.
export function clueCatalogue() {
  const places = ['mirror', 'painting', 'moon window', 'shelf', 'bell rope', 'cat'];
  const kinds = ['steam writing', 'cup levels', 'lattice shadow', 'tin label', 'knot count', 'tail flicks'];
  const out = [];
  for (let night = 1; night <= 15; night += 1) {
    for (let i = 0; i < 6; i += 1) {
      out.push({ night, place: places[i], kind: kinds[i], id: `clue-${night}-${i + 1}` });
    }
  }
  return out;
}
export function cluesSeen(state) {
  return state.clueLog.length;
}
export function recordClue(state, id) {
  if (!state.clueLog.includes(id)) state.clueLog.push(id);
  return state.clueLog.length;
}
export const CLUE_TOTAL = 90;
