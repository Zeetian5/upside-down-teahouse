// Inventory row, bottom right: four cards, the held one ringed
// green and badged IN HAND so the next click is never a guess.
import { text } from './serif-text-carries-the-voice.js';
import { itemIcon } from './inventory-icons-drawn-by-hand.js';
import { KIT_ICONS } from '../systems/inventory-holds-four-things.js';
export function inventoryRow(kit, state) {
  const { ctx } = kit;
  state.inventory.forEach((name, i) => {
    const x = 820 + i * 112;
    const held = i === state.inHand;
    kit.fillRound(x, 600, 104, 124, 12, 'rgba(18,11,32,.94)');
    ctx.strokeStyle = held ? '#5ee0a0' : 'rgba(232,180,90,.55)';
    ctx.lineWidth = held ? 2.6 : 1.6;
    kit.roundRect(x, 600, 104, 124, 12); ctx.stroke();
    if (held) {
      kit.fillRound(x + 24, 588, 56, 24, 7, '#5ee0a0');
      text(kit, 'IN', x + 52, 596, 11, '#123524', 'center', 'bold');
      text(kit, 'HAND', x + 52, 607, 11, '#123524', 'center', 'bold');
    }
    itemIcon(kit, KIT_ICONS[i], x + 52, 648);
    text(kit, `${i + 1}. ${name}`, x + 52, 700, 14.5, '#f5ead2', 'center');
  });
}
