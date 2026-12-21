// Violet brick above, dark boards below, one round rug to stand
// on — or under, depending on the bell. The room's stage floor.
export function brickWall(kit, top, bottom) {
  const { ctx, W } = kit;
  kit.gradient(0, 46, W, 680, [[0, top], [1, bottom]]);
  ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 2;
  for (let y = 92; y < 726; y += 46) kit.line(0, y, W, y, 'rgba(0,0,0,.18)', 2);
  for (let row = 0; row < 15; row += 1) {
    for (let x = (row % 2) * 70; x < W; x += 140) {
      kit.line(x, 46 + row * 46, x, 92 + row * 46, 'rgba(0,0,0,.18)', 2);
    }
  }
}
export function woodenFloor(kit) {
  const { ctx, W } = kit;
  kit.gradient(0, 612, W, 114, [[0, '#3a2440'], [1, '#241430']]);
  for (let i = 0; i < 9; i += 1) {
    kit.line(i * 160 - 80, 726, 640 + (i - 4) * 90, 612, 'rgba(255,210,150,.14)', 1.5);
  }
  ctx.fillStyle = '#6e2f3d';
  ctx.beginPath(); ctx.ellipse(640, 682, 330, 42, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#c98a4b'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 682, 330, 42, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(640, 682, 258, 30, 0, 0, 7); ctx.stroke();
}
