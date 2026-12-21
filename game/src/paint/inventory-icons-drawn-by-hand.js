// Four held things, four hand-drawn icons: key, tin, fan, cup.
// No emoji, no borrowed art — shapes the room itself would own.
import { text } from './serif-text-carries-the-voice.js';
export function itemIcon(kit, kind, x, y) {
  const { ctx } = kit;
  ctx.save();
  ctx.translate(x, y);
  if (kind === 'key') {
    ctx.strokeStyle = '#b8c4d4'; ctx.lineWidth = 7;
    kit.circle(-13, -13, 13); ctx.stroke();
    kit.line(-4, -4, 20, 20, '#b8c4d4', 7);
    kit.line(12, 12, 22, 6, '#b8c4d4', 6);
    kit.line(19, 19, 29, 13, '#b8c4d4', 6);
  } else if (kind === 'tin') {
    kit.fillRound(-19, -24, 38, 48, 6, '#3f7d7a');
    kit.fillRound(-19, -24, 38, 11, 5, '#e0a458');
    kit.fillCircle(0, 4, 11, '#f5ead2');
    text(kit, '茶', 0, 5, 14, '#7a341e', 'center', 'bold');
  } else if (kind === 'fan') {
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath(); ctx.moveTo(0, 24);
    ctx.arc(0, 24, 34, Math.PI * 1.18, Math.PI * 1.82); ctx.fill();
    for (let i = 0; i < 5; i += 1) {
      const a = Math.PI * (1.22 + i * 0.14);
      kit.line(0, 24, Math.cos(a) * 34, 24 + Math.sin(a) * 34, '#b04a6e', 2.4);
    }
    kit.fillCircle(0, -2, 7, '#c65f4e');
  } else {
    kit.fillRound(-21, -16, 42, 34, 8, '#f5ead2');
    ctx.fillStyle = '#7a4a2c';
    ctx.beginPath(); ctx.ellipse(0, -13, 19, 6, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#f5ead2'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(27, 0, 11, -1.2, 1.2); ctx.stroke();
    kit.fillCircle(0, 4, 6, '#e8b45a');
  }
  ctx.restore();
}
