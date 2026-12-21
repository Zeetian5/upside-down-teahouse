// The cat is the gravity gauge nobody can argue with. Ceiling cat
// means up is down; floor cat means the room is lying politely.
export function catSurface(state) {
  return state.gravity === 'up' ? 'floor' : 'ceiling';
}
export function catMood(state) {
  if (state.escaped) return 'smug, outdoors';
  return state.gravity === 'up' ? 'offended by the floor' : 'asleep, upside down';
}
export function catLine(state) {
  return state.gravity === 'up'
    ? 'The cat regards the floor as a personal insult.'
    : 'The cat sleeps on the ceiling, tail ticking like a clock.';
}
