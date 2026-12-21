// Auntie Sora's box: portrait, name, what she remembers, her line,
// and two choices. It never covers the lock being talked about.
import { text, measure, wrapText } from './serif-text-carries-the-voice.js';
import { rememberedCount } from '../systems/auntie-sora-remembers-every-choice.js';
export function dialogueBox(kit, state) {
  const { ctx } = kit;
  kit.fillRound(18, 584, 522, 140, 14, 'rgba(18,11,32,.94)');
  ctx.strokeStyle = 'rgba(232,180,90,.6)'; ctx.lineWidth = 1.8;
  kit.roundRect(18, 584, 522, 140, 14); ctx.stroke();
  kit.fillCircle(66, 640, 30, '#3f5a4a');
  ctx.strokeStyle = '#e8b45a'; ctx.lineWidth = 2.4;
  kit.circle(66, 640, 30); ctx.stroke();
  kit.fillCircle(66, 644, 17, '#e8b98a');
  ctx.fillStyle = '#c65f4e';
  ctx.beginPath(); ctx.ellipse(66, 630, 24, 8, 0, 0, 7); ctx.fill();
  kit.fillCircle(60, 644, 2.4, '#241430');
  kit.fillCircle(72, 644, 2.4, '#241430');
  text(kit, 'AUNTIE SORA', 112, 606, 18, '#f2c14e', 'left', 'bold');
  ctx.strokeStyle = 'rgba(94,224,160,.7)'; ctx.lineWidth = 1.4;
  kit.roundRect(262, 594, 218, 23, 11); ctx.stroke();
  text(kit, `REMEMBERS ${rememberedCount(state)} THINGS YOU DID`, 371, 606, 11.5, '#a8e6c3', 'center');
  wrapText(kit, state.note.replace(/^Auntie Sora[^:]*: /, ''), 112, 632, 408, 18, '#f5ead2');
  let cx = 112;
  state.choices.forEach((choice, i) => {
    const label = `${i + 1}. ${choice}`;
    const w = measure(kit, label, 14) + 28;
    ctx.strokeStyle = 'rgba(216,201,168,.65)'; ctx.lineWidth = 1.4;
    kit.roundRect(cx, 688, w, 27, 13); ctx.stroke();
    text(kit, label, cx + w / 2, 702, 14, '#e8dcc0', 'center');
    cx += w + 12;
  });
}
