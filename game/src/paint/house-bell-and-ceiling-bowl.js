// Lock two in one frame: the brass house bell below, the ceiling
// bowl above, and the dashed green path the key falls up along.
import { text } from './serif-text-carries-the-voice.js';
import { itemIcon } from './inventory-icons-drawn-by-hand.js';
export function ceilingBowl(kit) {
  const { ctx } = kit;
  ctx.fillStyle = '#4a2c1e';
  ctx.fillRect(520, 104, 240, 24);
  ctx.fillStyle = '#e8b45a';
  ctx.beginPath(); ctx.ellipse(640, 128, 92, 30, 0, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = '#8a5a1e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(640, 128, 92, 30, 0, 0, Math.PI); ctx.stroke();
  text(kit, 'the ceiling bowl', 640, 172, 17, '#e8dcc0', 'center');
  ctx.strokeStyle = 'rgba(94,224,160,.8)'; ctx.lineWidth = 4;
  ctx.setLineDash([10, 10]);
  ctx.beginPath(); ctx.moveTo(640, 430); ctx.lineTo(640, 196); ctx.stroke();
  ctx.setLineDash([]);
  ctx.save();
  ctx.translate(640, 300);
  ctx.rotate(-0.7);
  itemIcon(kit, 'key', 0, 0);
  ctx.restore();
  text(kit, 'the key falls UP', 640, 356, 22, '#a8e6c3', 'center', 'bold');
}
export function houseBell(kit) {
  const { ctx } = kit;
  kit.fillRound(500, 440, 280, 16, 6, '#6e4a2c');
  kit.line(640, 456, 640, 486, '#17102a', 5);
  const brass = ctx.createLinearGradient(590, 486, 690, 566);
  brass.addColorStop(0, '#f2c14e');
  brass.addColorStop(1, '#b07a2a');
  ctx.fillStyle = brass;
  ctx.beginPath();
  ctx.moveTo(640, 482);
  ctx.quadraticCurveTo(596, 500, 592, 552);
  ctx.lineTo(688, 552);
  ctx.quadraticCurveTo(684, 500, 640, 482);
  ctx.fill();
  kit.fillRound(584, 552, 112, 14, 6, '#8a5a1e');
  kit.fillCircle(640, 578, 11, '#8a5a1e');
}
export function threeCupsOnTable(kit) {
  const { ctx } = kit;
  kit.fillRound(806, 540, 240, 18, 6, '#4a2c1e');
  [1, 0.5, 0].forEach((f, i) => {
    const x = 838 + i * 70;
    kit.fillRound(x, 498, 48, 44, 7, '#f5ead2');
    if (f > 0) {
      ctx.fillStyle = '#7a4a2c';
      ctx.fillRect(x + 5, 498 + 40 * (1 - f), 38, 40 * f);
    }
    ctx.strokeStyle = '#7a4a2c'; ctx.lineWidth = 2.4;
    kit.roundRect(x, 498, 48, 44, 7); ctx.stroke();
  });
}
