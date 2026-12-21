// Top chrome: title, chapter line, re-read pill, and the solved
// pill centred under it — progress readable in three seconds.
import { text, measure } from './serif-text-carries-the-voice.js';
import { chapterLine } from '../systems/countdown-pressures-every-bell.js';
import { solvedPill } from '../systems/three-locks-guard-every-door.js';
import { rereadPill } from '../systems/dialogue-lines-fill-the-house.js';
import { controlsLine } from '../systems/keys-drive-every-verb.js';
export function titleStrip(kit, state) {
  const { ctx, W } = kit;
  kit.gradient(0, 0, W, 46, [[0, '#1a1130'], [1, '#120b24']]);
  ctx.fillStyle = '#e8b45a';
  ctx.fillRect(0, 45, W, 1.5);
  text(kit, 'THE UPSIDE-DOWN TEAHOUSE', 18, 24, 21, '#f2c14e', 'left', 'bold');
  text(kit, chapterLine(state), 372, 24, 15, '#d8c9a8');
  kit.fillRound(1006, 5, 258, 37, 18, 'rgba(18,11,32,.9)');
  ctx.strokeStyle = 'rgba(232,180,90,.65)'; ctx.lineWidth = 1.6;
  kit.roundRect(1006, 5, 258, 37, 18); ctx.stroke();
  text(kit, `RE-READ: ${rereadPill(state.stage)}`, 1022, 17, 13, '#f2c14e', 'left', 'bold');
  text(kit, controlsLine(), 1022, 34, 11.5, '#cbbd9d');
  const solved = solvedPill(state);
  const w = measure(kit, solved, 17) + 52;
  kit.fillRound(640 - w / 2, 58, w, 36, 18, 'rgba(18,11,32,.92)');
  ctx.strokeStyle = 'rgba(232,180,90,.55)';
  kit.roundRect(640 - w / 2, 58, w, 36, 18); ctx.stroke();
  text(kit, solved, 640, 77, 17, '#f5ead2', 'center');
}
