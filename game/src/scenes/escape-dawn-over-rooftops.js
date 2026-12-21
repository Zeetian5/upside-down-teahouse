// Escape scene: dawn over the rooftops, teahouse door standing
// open with light inside, both figures and the cat already out.
import { lantern } from '../paint/lantern-glow-warms-the-walls.js';
import { figure, ceilingCat } from '../paint/figures-stand-where-gravity-says.js';
import { speckle } from '../paint/dust-speckles-the-air.js';
import { drawHotspots } from '../paint/hotspot-pill-names-its-verb.js';
import { hotspotsFor } from '../systems/hotspot-look-use-talk-go.js';
export function sceneEscape(kit, state) {
  const { ctx, W } = kit;
  kit.gradient(0, 46, W, 680, [[0, '#5b3a6e'], [0.45, '#c65f4e'], [0.78, '#f2a65a'], [1, '#f7c98a']]);
  kit.fillCircle(1010, 300, 96, 'rgba(247,227,176,.35)');
  kit.fillCircle(1010, 300, 62, '#f7e3b0');
  ctx.fillStyle = '#2c1e42';
  ctx.beginPath();
  ctx.moveTo(430, 300); ctx.lineTo(640, 196); ctx.lineTo(850, 300);
  ctx.fill();
  ctx.fillRect(478, 300, 324, 300);
  ctx.fillStyle = '#1c1430';
  ctx.beginPath();
  ctx.moveTo(560, 196); ctx.lineTo(640, 140); ctx.lineTo(720, 196);
  ctx.fill();
  kit.fillCircle(640, 252, 34, '#ffc46e');
  ctx.strokeStyle = '#2c1e42'; ctx.lineWidth = 4;
  kit.circle(640, 252, 34); ctx.stroke();
  kit.line(606, 252, 674, 252, '#2c1e42', 4);
  kit.fillRound(592, 452, 96, 148, 8, '#f7c98a');
  kit.fillRound(516, 356, 56, 72, 6, '#ffc46e');
  kit.fillRound(708, 356, 56, 72, 6, '#ffc46e');
  lantern(kit, 452, 380);
  lantern(kit, 828, 380);
  ctx.fillStyle = '#241636';
  for (const [x, y, w] of [[0, 470, 300], [980, 450, 300], [120, 540, 260], [900, 550, 280]]) {
    ctx.beginPath();
    ctx.moveTo(x, y + 70); ctx.lineTo(x + w / 2, y); ctx.lineTo(x + w, y + 70);
    ctx.fill();
    ctx.fillRect(x + 26, y + 70, w - 52, 726 - y - 70);
  }
  ctx.fillStyle = '#ffc46e';
  for (const [x, y] of [[150, 620], [230, 660], [1030, 610], [1110, 655]]) {
    ctx.fillRect(x, y, 26, 34);
  }
  kit.gradient(0, 600, W, 126, [[0, 'rgba(36,22,54,0)'], [1, '#241636']]);
  figure(kit, 540, 512, '#b04a3a', '#2e5a6e');
  figure(kit, 748, 512, '#2e5a6e', '#3a2440');
  ceilingCat(kit, 640, 596, false);
  drawHotspots(kit, hotspotsFor('escape'), 'sip');
  speckle(kit, 380, 999, 0.2);
  void state;
}
