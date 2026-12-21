// Four things fit in two hands and a sash: key, tin, fan, cup.
// One is IN HAND at a time; the room answers the held thing first.
export const STARTING_KIT = ['Iron Key', 'Tea Tin', 'Paper Fan', 'Moon Cup'];
export const KIT_ICONS = ['key', 'tin', 'fan', 'cup'];
export function holdItem(state, index) {
  state.inHand = Math.max(0, Math.min(state.inventory.length - 1, index));
  return state.inventory[state.inHand];
}
export function heldItem(state) {
  return state.inventory[state.inHand];
}
export function itemAnswers(item, stage) {
  const answers = {
    'Iron Key': 'It wants the ceiling bowl, not the door. Not yet.',
    'Tea Tin': 'The tin smells of the blend the cups are waiting for.',
    'Paper Fan': 'One wave moves steam. Two waves move Auntie Sora.',
    'Moon Cup': stage === 'escape' ? 'Last sip, outside air. Earned.' : 'Empty, for now. The painting decides.',
  };
  return answers[item] ?? 'Nothing answers.';
}
