// Five endings wait past the door. The blend poured, the bells
// spent and whether Auntie Sora was asked decide which one lands.
export const ENDINGS = [
  'Dawn Market', 'Ceiling Tenant', 'Seventh Bell Guest',
  'Tea For Two', 'The House Keeps You',
];
export function pickEnding(state) {
  if (!state.escaped) return ENDINGS[4];
  if (state.askedSoraAlong && state.blend === 'moon') return ENDINGS[3];
  if (state.bell >= 6) return ENDINGS[2];
  if (state.gravity === 'up') return ENDINGS[1];
  return ENDINGS[0];
}
export function endingLine(state) {
  return `Ending: ${pickEnding(state)} — one of five the house allows.`;
}
