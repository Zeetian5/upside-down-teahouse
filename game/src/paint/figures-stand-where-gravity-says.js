// Two figures and a cat, drawn as warm silhouettes. The flip flag
// stands them on the ceiling without redrawing a single robe.
export function figure(kit, x, y, robe, hat, flipped = false) {
  const { ctx } = kit;
  ctx.save();
  ctx.translate(x, y);
  if (flipped) ctx.scale(1, -1);
  kit.fillRound(-27, -6, 54, 104, 20, robe);
  kit.fillRound(-27, 34, 54, 10, 5, 'rgba(255,220,170,.25)');
  kit.fillCircle(0, -26, 19, '#e8b98a');
  ctx.fillStyle = hat;
  ctx.beginPath(); ctx.ellipse(0, -40, 34, 10, 0, 0, 7); ctx.fill();
  kit.fillRound(-16, -62, 32, 24, 8, hat);
  kit.fillCircle(-6, -26, 2.6, '#241430');
  kit.fillCircle(7, -26, 2.6, '#241430');
  ctx.strokeStyle = '#241430'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -18, 6, 0.3, Math.PI - 0.3); ctx.stroke();
  ctx.restore();
}
export function ceilingCat(kit, x, y, flipped) {
  const { ctx } = kit;
  ctx.save();
  ctx.translate(x, y);
  if (flipped) ctx.scale(1, -1);
  ctx.fillStyle = '#1c1430';
  ctx.beginPath(); ctx.ellipse(0, 0, 30, 17, 0, 0, 7); ctx.fill();
  kit.circle(27, -12, 14); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(17, -22); ctx.lineTo(21, -36); ctx.lineTo(28, -24);
  ctx.moveTo(30, -24); ctx.lineTo(38, -34); ctx.lineTo(39, -20);
  ctx.fill();
  ctx.strokeStyle = '#1c1430'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(-28, -4);
  ctx.quadraticCurveTo(-52, -26, -40, -44); ctx.stroke();
  kit.fillCircle(23, -13, 2.6, '#ffc46e');
  kit.fillCircle(32, -13, 2.6, '#ffc46e');
  ctx.restore();
}
