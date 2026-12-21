// Three blends, three steam colours, three tempers for the house.
// The tin in hand chooses; the mirror code never changes.
export const BLENDS = [
  { id: 'moon', name: 'Moon Blend', steam: '#e8f4ff', temper: 'patient' },
  { id: 'ember', name: 'Ember Blend', steam: '#ffe2c4', temper: 'hurried' },
  { id: 'moss', name: 'Moss Blend', steam: '#dcf2dc', temper: 'teasing' },
];
export function blendById(id) {
  return BLENDS.find((b) => b.id === id) ?? BLENDS[0];
}
export function blendCount() {
  return BLENDS.length;
}
export function steamTint(state) {
  return blendById(state.blend).steam;
}
