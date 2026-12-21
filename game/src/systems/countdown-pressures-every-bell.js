// Seven bells stand between lock-in and dawn. The countdown is
// told in bells, never seconds, so pressure stays inside the story.
export const LAST_BELL = 7;
export function bellLabel(state) {
  const names = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
  return names[Math.min(state.bell, LAST_BELL - 1)] ?? 'seventh';
}
export function chapterLine(state) {
  const lines = {
    cover: 'Chapter 2 of 3 · Seventh bell at dawn — the teahouse is locked from outside',
    steam: 'Chapter 2 of 3 · Sixth bell gone — the mirror room',
    flip: 'Chapter 2 of 3 · Fifth bell — gravity is upside down',
    escape: 'Chapter 3 of 3 · Dawn — the teahouse door stands open',
  };
  return lines[state.stage] ?? lines.cover;
}
export function dawnReached(state) {
  return state.bell >= LAST_BELL || state.escaped;
}
