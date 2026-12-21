// The round amber moon window at the room's heart, lattice over
// gold. It is the cover's focal point and the house's clock face.
export function moonWindow(kit, cx, cy, r) {
  const { ctx } = kit;
  kit.fillCircle(cx, cy, r + 16, '#140d26');
  const glow = ctx.createRadialGradient(cx, cy - 30, 30, cx, cy, r);
  glow.addColorStop(0, '#f7d488');
  glow.addColorStop(0.7, '#e8a458');
  glow.addColorStop(1, '#b06a3a');
  ctx.fillStyle = glow;
  kit.circle(cx, cy, r); ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,20,.55)'; ctx.lineWidth = 3;
  for (let i = -3; i <= 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.abs(i) * 42 + 8, r, 0, 0, 7);
    ctx.stroke();
    kit.line(cx - r, cy + i * 42, cx + r, cy + i * 42, 'rgba(90,50,20,.55)', 3);
  }
  ctx.strokeStyle = '#140d26'; ctx.lineWidth = 10;
  kit.circle(cx, cy, r + 8); ctx.stroke();
}
