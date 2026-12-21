// The footer carries the honest arithmetic under every scene:
// nights, escapes, clues, locks, lines, endings. Nothing inflated.
import { text } from './serif-text-carries-the-voice.js';
import { footerLine } from '../systems/dialogue-lines-fill-the-house.js';
export function depthFooter(kit) {
  const { ctx, W } = kit;
  kit.gradient(0, 726, W, 74, [[0, '#120b24'], [1, '#0d0820']]);
  ctx.fillStyle = '#e8b45a';
  ctx.fillRect(0, 726, W, 1.5);
  text(kit, footerLine(), 640, 762, 16.5, '#d8c9a8', 'center');
}
export function chrome(kit, state, titleStripFn, dialogueFn, inventoryFn) {
  titleStripFn(kit, state);
  dialogueFn(kit, state);
  inventoryFn(kit, state);
  depthFooter(kit);
}
