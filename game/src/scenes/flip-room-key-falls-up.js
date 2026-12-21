// Puzzle scene: gravity upside down. Auntie Sora stands on the
// ceiling, the cat owns the floor, the key falls up into the bowl.
import { brickWall, woodenFloor } from '../paint/brick-wall-and-wooden-floor.js';
import { archWindow } from '../paint/arch-window-frames-the-night.js';
import { lantern } from '../paint/lantern-glow-warms-the-walls.js';
import { ceilingBowl, houseBell, threeCupsOnTable } from '../paint/house-bell-and-ceiling-bowl.js';
import { lockedDoor } from '../paint/three-padlocks-on-the-door.js';
import { figure, ceilingCat } from '../paint/figures-stand-where-gravity-says.js';
import { speckle } from '../paint/dust-speckles-the-air.js';
import { drawHotspots } from '../paint/hotspot-pill-names-its-verb.js';
import { hotspotsFor } from '../systems/hotspot-look-use-talk-go.js';
export function sceneFlip(kit, state) {
  brickWall(kit, '#3a2c4a', '#2c1e3a');
  woodenFloor(kit);
  archWindow(kit, 70, 116, 190, 392);
  lantern(kit, 300, 560, true);
  lantern(kit, 760, 560, true);
  ceilingBowl(kit);
  houseBell(kit);
  threeCupsOnTable(kit);
  lockedDoor(kit, 1062, state.solved);
  figure(kit, 400, 420, '#b04a3a', '#2e5a6e', true);
  ceilingCat(kit, 452, 600, false);
  drawHotspots(kit, hotspotsFor('flip'), 'bell');
  speckle(kit, 460, 4242, 0.15);
}
