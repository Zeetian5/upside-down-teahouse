// Paper lanterns hang from whichever surface is up. When gravity
// flips, their cords point the other way and nobody comments.
export function lantern(kit, x, y, flipped = false) {
  const { ctx } = kit;
  kit.line(x, flipped ? y + 52 : 46, x, y - 18, '#17102a', 3);
  const glow = ctx.createRadialGradient(x, y, 4, x, y, 74);
  glow.addColorStop(0, 'rgba(255,196,110,.55)');
  glow.addColorStop(1, 'rgba(255,196,110,0)');
  ctx.fillStyle = glow;
  kit.circle(x, y, 74); ctx.fill();
  kit.fillRound(x - 21, y - 20, 42, 46, 8, '#2a1c3f');
  kit.fillCircle(x, y + 2, 13, '#ffc46e');
  ctx.strokeStyle = '#0f0a1e'; ctx.lineWidth = 3;
  kit.roundRect(x - 21, y - 20, 42, 46, 8); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 20); ctx.lineTo(x, y - 36); ctx.lineTo(x + 26, y - 20);
  ctx.stroke();
}
