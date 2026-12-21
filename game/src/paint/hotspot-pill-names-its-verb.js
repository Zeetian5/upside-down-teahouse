// Hotspot pills sit on the room itself: verb chip first, plain
// label after, green only on the step the room wants next.
import { text, measure } from './serif-text-carries-the-voice.js';
export function hotspotPill(kit, x, y, verb, label, accent) {
  const { ctx } = kit;
  const w = 64 + measure(kit, label, 17) + 30;
  kit.fillRound(x, y, w, 34, 17, 'rgba(18,11,32,.92)');
  ctx.strokeStyle = accent ? '#5ee0a0' : 'rgba(232,180,90,.7)';
  ctx.lineWidth = 2;
  kit.roundRect(x, y, w, 34, 17); ctx.stroke();
  kit.fillRound(x + 5, y + 5, 52, 24, 12, accent ? '#5ee0a0' : '#f2c14e');
  text(kit, verb, x + 31, y + 18, 13, '#1c1430', 'center', 'bold');
  text(kit, label, x + 66, y + 18, 17, '#f5ead2');
  return w;
}
export function drawHotspots(kit, spots, accentAction) {
  for (const s of spots) {
    hotspotPill(kit, s.x, s.y, s.verb, s.label, s.action === accentAction);
  }
}
