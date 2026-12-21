// The night survives a closed tab: stage, locks, gravity and the
// held item are written down, the steam is allowed to fade.
const SAVE_KEY = 'upside-down-teahouse-night';
export function snapshot(state) {
  return {
    stage: state.stage, solved: state.solved, gravity: state.gravity,
    bell: state.bell, inHand: state.inHand, blend: state.blend,
    keyInBowl: state.keyInBowl, clueLog: [...state.clueLog],
  };
}
export function restore(state, saved) {
  if (!saved) return state;
  Object.assign(state, saved, { mirrorFogged: false });
  return state;
}
export function saveNight(state, store) {
  try { (store ?? globalThis.localStorage)?.setItem(SAVE_KEY, JSON.stringify(snapshot(state))); } catch { /* private mode */ }
}
export function loadNight(store) {
  try { return JSON.parse((store ?? globalThis.localStorage)?.getItem(SAVE_KEY) ?? 'null'); } catch { return null; }
}
