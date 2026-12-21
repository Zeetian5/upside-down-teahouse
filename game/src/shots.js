// Screenshot staging: the four album states, reached by playing
// the locks in order — never by painting a state the game cannot
// reach. Cover holds the tea tin; steam, the moon cup; flip, key.
export function stageShot(name, world) {
  const s = world.state;
  s.solved = 0;
  s.gravity = 'down';
  s.keyInBowl = false;
  s.escaped = false;
  s.mirrorFogged = false;
  if (name === 'cover') {
    s.solved = 1;
    s.stage = 'cover';
    s.inHand = 1;
  } else if (name === 'steam') {
    world.steamMirror();
    s.inHand = 3;
  } else if (name === 'flip') {
    world.steamMirror();
    world.ringBell();
    s.inHand = 0;
  } else if (name === 'escape') {
    world.steamMirror();
    world.ringBell();
    world.pourCups();
    s.inHand = 3;
  }
  return s.stage;
}
export const SHOT_ORDER = ['cover', 'steam', 'flip', 'escape'];
