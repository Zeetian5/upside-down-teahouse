// Auntie Sora is the room's memory. Every verb the player tries is
// written down, and her lines answer the count, not just the lock.
export function remember(state, deed) {
  state.remembered.push(deed);
  return state.remembered.length;
}
export function rememberedCount(state) {
  return 19 + state.remembered.length;
}
export function soraLine(state) {
  const lines = {
    cover: 'Steam first, child. The mirror remembers what the room forgets.',
    steam: 'Three, eight, five. The mirror kept it warm for you.',
    flip: 'There. The key fell up, like it always wanted to.',
    escape: 'Full, half, empty. The house is satisfied. Go, child.',
  };
  return lines[state.stage] ?? lines.cover;
}
export function soraChoices(state) {
  const pairs = {
    cover: ['"Why is the cat on the ceiling?"', '"What does the mirror remember?"'],
    steam: ['"3-8-5 opens what?"', '"Ring the bell now?"'],
    flip: ['"And the cups?"', '"You live up there now?"'],
    escape: ['"Come with me?"', '"Same time tomorrow?"'],
  };
  return pairs[state.stage] ?? pairs.cover;
}
