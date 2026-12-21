// The door drawn honestly: three padlocks down its middle, green
// as they open, so solved-count reads from across the room.
export function lockedDoor(kit, x, solved) {
  const { ctx } = kit;
  kit.fillRound(x - 10, 186, 176, 440, 6, '#160e28');
  kit.gradient(x, 196, 156, 430, [[0, '#7a4a2c'], [1, '#5a341e']]);
  for (const px of [x + 39, x + 78, x + 117]) {
    kit.line(px, 196, px, 626, 'rgba(0,0,0,.35)', 3);
  }
  for (let i = 0; i < 3; i += 1) {
    const ly = 262 + i * 118;
    const open = i < solved;
    ctx.strokeStyle = '#e8b45a'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(x + 78, ly, 20, Math.PI, 0); ctx.stroke();
    kit.fillRound(x + 52, ly, 52, 46, 7, open ? '#3f7d5a' : '#33264f');
    kit.fillCircle(x + 78, ly + 22, 7, open ? '#bff0cf' : '#0f0a1e');
  }
  kit.fillCircle(x + 136, 428, 9, '#e8b45a');
}
