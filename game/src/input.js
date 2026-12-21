// Mouse and keys, one path into the world. Inventory cards take
// their clicks first; anywhere else in the room takes the next
// honest step, so a first click always does something readable.
import { keyAction } from './systems/keys-drive-every-verb.js';
import { saveNight } from './systems/save-state-keeps-the-night.js';

export function bindInput(canvas, world) {
  addEventListener('keydown', (event) => {
    const action = keyAction(event.key);
    if (!action) return;
    if (action.type === 'hold') world.hold(action.index);
    else if (action.type === 'steam') world.steamMirror();
    else if (action.type === 'bell') world.ringBell();
    else if (action.type === 'pour') world.pourCups();
    else if (action.type === 'advance') world.act();
    saveNight(world.state);
  });
  canvas.addEventListener('click', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) * 1280) / rect.width;
    const y = ((event.clientY - rect.top) * 800) / rect.height;
    if (y > 600 && x > 820) {
      world.hold(Math.min(3, Math.floor((x - 820) / 112)));
    } else if (y > 584 && x < 540) {
      world.talk(x > 320 ? 1 : 0);
    } else {
      world.act();
    }
    saveNight(world.state);
  });
}
