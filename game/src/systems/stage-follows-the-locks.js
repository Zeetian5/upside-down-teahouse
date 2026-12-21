// Four stages, one per screenshot the house allows: the room, the
// mirror, the flip, the door. Stage is derived, never hand-set.
export const STAGES = ['cover', 'steam', 'flip', 'escape'];
export function stageFor(state) {
  if (state.escaped || state.solved >= 3) return 'escape';
  if (state.solved >= 2) return 'flip';
  if (state.mirrorFogged) return 'steam';
  return 'cover';
}
export function syncStage(state) {
  state.stage = stageFor(state);
  return state.stage;
}
