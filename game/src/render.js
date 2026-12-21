// Renderer: scene first, chrome over it. The room fills the frame;
// title, dialogue, inventory and footer are the house's furniture.
import { makeKit } from './paint/canvas-holds-the-room.js';
import { titleStrip } from './paint/title-strip-and-solved-pill.js';
import { dialogueBox } from './paint/dialogue-box-with-portrait.js';
import { inventoryRow } from './paint/inventory-row-shows-four-things.js';
import { depthFooter } from './paint/depth-footer-closes-the-frame.js';
import { sceneCover } from './scenes/cover-room-under-moon-window.js';
import { sceneSteam } from './scenes/steam-room-reads-the-mirror.js';
import { sceneFlip } from './scenes/flip-room-key-falls-up.js';
import { sceneEscape } from './scenes/escape-dawn-over-rooftops.js';

const SCENES = {
  cover: sceneCover,
  steam: sceneSteam,
  flip: sceneFlip,
  escape: sceneEscape,
};

export function createRenderer(canvas) {
  const kit = makeKit(canvas);
  return {
    kit,
    draw(state) {
      kit.ctx.clearRect(0, 0, kit.W, kit.H);
      (SCENES[state.stage] ?? sceneCover)(kit, state);
      titleStrip(kit, state);
      dialogueBox(kit, state);
      inventoryRow(kit, state);
      depthFooter(kit);
    },
  };
}
