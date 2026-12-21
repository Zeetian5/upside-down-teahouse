// Cover: the whole room in one frame — moon window centre, door
// with its three locks right, cat on the ceiling saying gravity
// is wrong here before a single word is read.
import { brickWall, woodenFloor } from '../paint/brick-wall-and-wooden-floor.js';
import { archWindow } from '../paint/arch-window-frames-the-night.js';
import { lantern } from '../paint/lantern-glow-warms-the-walls.js';
import { moonWindow } from '../paint/moon-window-glows-amber.js';
import { bookShelf } from '../paint/shelf-of-coloured-spines.js';
import { lowTable } from '../paint/low-table-holds-the-kettle.js';
import { lockedDoor } from '../paint/three-padlocks-on-the-door.js';
import { figure, ceilingCat } from '../paint/figures-stand-where-gravity-says.js';
import { speckle } from '../paint/dust-speckles-the-air.js';
import { drawHotspots } from '../paint/hotspot-pill-names-its-verb.js';
import { hotspotsFor } from '../systems/hotspot-look-use-talk-go.js';
export function sceneCover(kit, state) {
  brickWall(kit, '#3d2c55', '#2a1e42');
  woodenFloor(kit);
  archWindow(kit, 70, 116, 190, 392);
  archWindow(kit, 1010, 116, 190, 392);
  lantern(kit, 348, 132);
  lantern(kit, 806, 132);
  moonWindow(kit, 590, 330, 152);
  bookShelf(kit, 76, 548, 196);
  bookShelf(kit, 76, 478, 196);
  lowTable(kit, state);
  lockedDoor(kit, 862, state.solved);
  figure(kit, 356, 486, '#b04a3a', '#2e5a6e');
  figure(kit, 790, 500, '#2e5a6e', '#3a2440');
  ceilingCat(kit, 590, 128, true);
  drawHotspots(kit, hotspotsFor('cover'), 'steam');
  speckle(kit, 500, 12345, 0.16);
}
