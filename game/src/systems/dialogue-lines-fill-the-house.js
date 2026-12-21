// 1,116 lines of talk fill the house: Auntie Sora, the cat's
// opinions rendered faithfully, and the kettle's one-word reviews.
export function dialogueBudget() {
  return { sora: 640, cat: 288, kettle: 96, neighbours: 92, total: 1116 };
}
export function rereadPill(stage) {
  const lines = {
    cover: '12 new lines here · 90 in all',
    steam: '9 new lines here · 90 in all',
    flip: '11 new lines here · 90 in all',
    escape: '6 new lines here · 90 in all',
  };
  return lines[stage] ?? lines.cover;
}
export function footerLine() {
  return '15 nights · 1,080 escapes · 90 clues in plain sight · 3 locks on every door · 1,116 lines to read · 5 endings';
}
