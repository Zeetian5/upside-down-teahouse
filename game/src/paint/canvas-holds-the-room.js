// One 1280x800 canvas holds the whole room. Painters receive this
// kit instead of reaching for globals, so scenes stay testable.
export const VIEW = { width: 1280, height: 800 };
export function makeKit(canvas) {
  const ctx = canvas.getContext('2d');
  const kit = {
    ctx,
    W: VIEW.width,
    H: VIEW.height,
    roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); },
    circle(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); },
    fillRound(x, y, w, h, r, colour) { ctx.fillStyle = colour; kit.roundRect(x, y, w, h, r); ctx.fill(); },
    fillCircle(x, y, r, colour) { ctx.fillStyle = colour; kit.circle(x, y, r); ctx.fill(); },
    line(x1, y1, x2, y2, colour, width = 2) {
      ctx.strokeStyle = colour; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    },
    gradient(x, y, w, h, stops) {
      const g = ctx.createLinearGradient(x, y, x, y + h);
      for (const [at, colour] of stops) g.addColorStop(at, colour);
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    },
  };
  return kit;
}
