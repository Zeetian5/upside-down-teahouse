// The kettle in profile, spout left, and its steam curling up in
// seeded waves — the motion that says the mirror is about to talk.
import { steamPhase } from '../systems/kettle-steam-fogs-the-glass.js';
export function teapot(kit, x, y, scale, colour) {
  const { ctx } = kit;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.ellipse(0, 0, 44, 34, 0, 0, 7); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-40, -8);
  ctx.quadraticCurveTo(-72, -22, -78, -44);
  ctx.lineTo(-58, -46);
  ctx.quadraticCurveTo(-52, -28, -34, -22);
  ctx.fill();
  ctx.strokeStyle = colour; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(48, -4, 22, -1.2, 1.2); ctx.stroke();
  kit.fillCircle(0, -36, 9, '#241430');
  ctx.fillStyle = 'rgba(255,240,210,.5)';
  ctx.beginPath(); ctx.ellipse(-16, -14, 15, 8, -0.6, 0, 7); ctx.fill();
  ctx.restore();
}
export function steamCurls(kit, x, y, count, t) {
  const { ctx } = kit;
  ctx.strokeStyle = 'rgba(240,248,255,.75)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i += 1) {
    const sx = x + (i - (count - 1) / 2) * 26;
    const sway = steamPhase(t, i);
    ctx.beginPath();
    ctx.moveTo(sx, y);
    ctx.bezierCurveTo(sx - 14 + sway, y - 34, sx + 14 - sway, y - 62, sx + sway, y - 96);
    ctx.stroke();
  }
}
