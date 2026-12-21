// Six books a shelf, one spine wrong every night. Finding the
// wrong spine is a clue; pulling it is a conversation.
export const SPINE_COLOURS = ['#c65f4e', '#3f7d7a', '#e0a458', '#7a5aa0', '#4a7d4f', '#b04a6e'];
export function wrongSpine(night) {
  return (night * 2 + 1) % SPINE_COLOURS.length;
}
export function shelfLine(state) {
  return `One spine leans against its neighbours. Night ${state.night} does that.`;
}
