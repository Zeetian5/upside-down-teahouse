// The low table at the room's centre: kettle, steam, one poured
// cup waiting. Everything the first lock needs, within reach.
import { teapot, steamCurls } from './teapot-breathes-steam.js';
export function lowTable(kit, state) {
  const { ctx } = kit;
  kit.fillRound(452, 540, 276, 20, 6, '#4a2c1e');
  kit.fillRound(476, 560, 18, 52, 4, '#4a2c1e');
  kit.fillRound(686, 560, 18, 52, 4, '#4a2c1e');
  teapot(kit, 560, 512, 1, '#3f7d7a');
  steamCurls(kit, 492, 472, 3, state.t);
  kit.fillRound(648, 518, 44, 24, 7, '#f5ead2');
  ctx.fillStyle = '#7a4a2c';
  ctx.beginPath(); ctx.ellipse(670, 520, 20, 6, 0, 0, 7); ctx.fill();
}
