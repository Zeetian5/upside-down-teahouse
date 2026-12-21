// Tall arch windows flank the room: indigo night, a held moon,
// rooftops below. At dawn the same arches go ember and gold.
export function archWindow(kit, x, y, w, h, dawn = false) {
  const { ctx } = kit;
  kit.fillRound(x - 6, y - 6, w + 12, h + 12, 90, '#140d26');
  ctx.save();
  kit.roundRect(x, y, w, h, 84); ctx.clip();
  kit.gradient(x, y, w, h, dawn
    ? [[0, '#5b3a6e'], [0.55, '#c65f4e'], [1, '#f2a65a']]
    : [[0, '#1d2450'], [0.6, '#4a3566'], [1, '#8a4a52']]);
  kit.fillCircle(x + w * 0.68, y + h * 0.3, 24, '#f7e3b0');
  ctx.fillStyle = 'rgba(20,13,38,.85)';
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x + w * 0.34, y + h * 0.62);
  ctx.lineTo(x + w * 0.58, y + h * 0.8);
  ctx.lineTo(x + w * 0.8, y + h * 0.58);
  ctx.lineTo(x + w, y + h * 0.78);
  ctx.lineTo(x + w, y + h);
  ctx.fill();
  for (let i = 0; i < 26; i += 1) {
    ctx.fillStyle = 'rgba(255,240,200,.8)';
    ctx.fillRect(x + ((i * 53) % w), y + ((i * 37) % (h * 0.5)), 2, 2);
  }
  ctx.restore();
  kit.line(x + w / 2, y, x + w / 2, y + h, '#140d26', 5);
  kit.line(x, y + h * 0.42, x + w, y + h * 0.42, '#140d26', 5);
}
