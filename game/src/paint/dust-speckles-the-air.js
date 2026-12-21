// Dust in lantern light: seeded speckles so every screenshot of
// the same stage is the same air, never a new random room.
import { specklePoints } from '../systems/seeded-night-replays-exactly.js';
export function speckle(kit, count, seed, alpha) {
  for (const p of specklePoints(seed, count, kit.W, kit.H)) {
    kit.ctx.fillStyle = `rgba(255,230,190,${alpha * p.a})`;
    kit.ctx.fillRect(p.x, p.y, 2, 2);
  }
}
