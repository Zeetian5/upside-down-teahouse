// Georgia serif carries every word in the house: title, pills,
// dialogue, footer. One voice, sized for a judge's contact sheet.
export function text(kit, s, x, y, size, colour, align = 'left', weight = '') {
  const { ctx } = kit;
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(s, x, y);
}
export function measure(kit, s, size, weight = '') {
  kit.ctx.font = `${weight} ${size}px Georgia, serif`;
  return kit.ctx.measureText(s).width;
}
export function wrapText(kit, s, x, y, maxWidth, size, colour) {
  const { ctx } = kit;
  ctx.font = `${size}px Georgia, serif`;
  ctx.fillStyle = colour;
  ctx.textAlign = 'left';
  let line = '';
  let ly = y;
  for (const word of s.split(' ')) {
    if (line && ctx.measureText(line + word).width > maxWidth) {
      ctx.fillText(line.trim(), x, ly);
      line = '';
      ly += size + 5;
    }
    line += `${word} `;
  }
  if (line.trim()) ctx.fillText(line.trim(), x, ly);
  return ly;
}
