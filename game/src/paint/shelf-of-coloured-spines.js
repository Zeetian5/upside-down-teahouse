// Six cloth spines a shelf, colours fixed so the wrong one can be
// spotted across nights. Labels are pale bands, never fake text.
import { SPINE_COLOURS } from '../systems/shelf-books-hide-one-clue.js';
export function bookShelf(kit, x, y, w) {
  kit.fillRound(x, y, w, 10, 4, '#241430');
  for (let i = 0; i < 6; i += 1) {
    const bx = x + 14 + (i * (w - 28)) / 6;
    const bh = 44 + (i % 3) * 8;
    kit.fillRound(bx, y - bh, 22, bh, 4, SPINE_COLOURS[i]);
    kit.ctx.fillStyle = 'rgba(255,240,210,.55)';
    kit.ctx.fillRect(bx + 4, y - bh + 10, 14, 4);
  }
}
