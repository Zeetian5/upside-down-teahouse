// The big mirror, fogged edge to edge, digits written where the
// steam thins. The clue is the size of a door: plain sight indeed.
import { text } from './serif-text-carries-the-voice.js';
export function steamMirrorGlass(kit) {
  const { ctx } = kit;
  kit.fillRound(352, 116, 470, 404, 18, '#140d26');
  const glass = ctx.createLinearGradient(368, 132, 806, 504);
  glass.addColorStop(0, '#cfe4e2');
  glass.addColorStop(0.5, '#8fb8b4');
  glass.addColorStop(1, '#5a8a8e');
  ctx.fillStyle = glass;
  kit.roundRect(368, 132, 438, 372, 12); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.35)';
  ctx.beginPath();
  ctx.moveTo(430, 504); ctx.lineTo(620, 132);
  ctx.lineTo(710, 132); ctx.lineTo(520, 504);
  ctx.fill();
  for (let i = 0; i < 40; i += 1) {
    kit.fillCircle(390 + ((i * 97) % 396), 152 + ((i * 61) % 330), 3 + (i % 4), 'rgba(255,255,255,.5)');
  }
  text(kit, '3 · 8 · 5', 587, 300, 96, 'rgba(28,52,66,.88)', 'center', 'bold');
  text(kit, 'written in steam, plain as day', 587, 368, 21, 'rgba(28,52,66,.8)', 'center');
}
export function cupPainting(kit, x, y) {
  const { ctx } = kit;
  kit.fillRound(x, y, 196, 92, 6, '#f0e2c4');
  ctx.strokeStyle = '#7a4a2c'; ctx.lineWidth = 5;
  kit.roundRect(x, y, 196, 92, 6); ctx.stroke();
  text(kit, 'full · half · empty', x + 98, y + 18, 15, '#5a341e', 'center', 'bold');
  [0, 0.5, 1].forEach((f, i) => {
    const cx = x + 34 + i * 56;
    kit.fillRound(cx, y + 28, 40, 42, 6, '#fff8ea');
    if (f > 0) {
      ctx.fillStyle = '#7a4a2c';
      ctx.fillRect(cx + 4, y + 28 + 38 * (1 - f), 32, 38 * f);
    }
    ctx.strokeStyle = '#7a4a2c'; ctx.lineWidth = 2.4;
    kit.roundRect(cx, y + 28, 40, 42, 6); ctx.stroke();
  });
}
