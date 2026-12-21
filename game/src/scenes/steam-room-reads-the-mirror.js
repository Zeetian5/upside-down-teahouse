// Clue scene: the fogged mirror fills the frame, 3-8-5 written
// in steam, cup painting below the shelf teaching lock three.
import { brickWall, woodenFloor } from '../paint/brick-wall-and-wooden-floor.js';
import { archWindow } from '../paint/arch-window-frames-the-night.js';
import { lantern } from '../paint/lantern-glow-warms-the-walls.js';
import { bookShelf } from '../paint/shelf-of-coloured-spines.js';
import { steamMirrorGlass, cupPainting } from '../paint/steam-mirror-writes-in-fog.js';
import { teapot, steamCurls } from '../paint/teapot-breathes-steam.js';
import { figure } from '../paint/figures-stand-where-gravity-says.js';
import { speckle } from '../paint/dust-speckles-the-air.js';
import { drawHotspots } from '../paint/hotspot-pill-names-its-verb.js';
import { hotspotsFor } from '../systems/hotspot-look-use-talk-go.js';
export function sceneSteam(kit, state) {
  brickWall(kit, '#2c3a55', '#1e2a42');
  woodenFloor(kit);
  archWindow(kit, 1018, 116, 182, 392);
  lantern(kit, 210, 132);
  bookShelf(kit, 70, 330, 230);
  bookShelf(kit, 70, 448, 230);
  steamMirrorGlass(kit);
  teapot(kit, 587, 556, 1.15, '#b04a3a');
  steamCurls(kit, 510, 506, 5, state.t);
  figure(kit, 920, 492, '#2e5a6e', '#3a2440');
  cupPainting(kit, 88, 466);
  drawHotspots(kit, hotspotsFor('steam'), 'look');
  speckle(kit, 420, 777, 0.14);
}
