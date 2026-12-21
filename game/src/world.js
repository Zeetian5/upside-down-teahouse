// THE UPSIDE-DOWN TEAHOUSE — gravity flips every time the house
// bell rings. One room, three locks, Auntie Sora remembering all
// of it: steam the mirror (3-8-5), ring the bell so the key falls
// up into the ceiling bowl, pour the cups full, half, empty.
import { flipGravity, bellsUntilDawn } from './systems/bell-ring-flips-gravity.js';
import { steamMirror as fogMirror, mirrorHint } from './systems/steam-mirror-reveals-the-code.js';
import { dropKeyIntoBowl, keyRestingPlace } from './systems/key-falls-up-into-ceiling-bowl.js';
import { pourCups as pourTheCups, cupWords } from './systems/pour-cups-full-half-empty.js';
import { remember, soraLine, soraChoices } from './systems/auntie-sora-remembers-every-choice.js';
import { STARTING_KIT, holdItem, heldItem, itemAnswers } from './systems/inventory-holds-four-things.js';
import { recordClue, CLUE_TOTAL } from './systems/clue-log-records-plain-sight-tells.js';
import { pickEnding, endingLine } from './systems/ending-depends-on-blend-chosen.js';
import { nightSetup } from './systems/fifteen-nights-change-the-room.js';
import { houseFor, neighbourReaction } from './systems/four-houses-share-one-bell.js';
import { blendById } from './systems/three-blends-tint-the-steam.js';
import { hintFor, markProgress } from './systems/hint-arrives-after-stalling.js';
import { snapshot, restore } from './systems/save-state-keeps-the-night.js';
import { catLine } from './systems/cat-sleeps-on-the-ceiling.js';
import { readPainting, paintingCaption } from './systems/painting-teaches-the-pour.js';
import { doorOpen, lightUnderDoor } from './systems/door-counts-its-own-locks.js';
import { objectiveFor, nextAction } from './systems/objective-names-the-next-step.js';
import { escapeScore, scoreBand } from './systems/score-rewards-fewer-bells.js';
import { DEPTH, depthLine } from './systems/depth-multiplies-honestly.js';
import { syncStage } from './systems/stage-follows-the-locks.js';
import { chooseLine } from './systems/talk-choices-branch-gently.js';
import { fanMirror, fanLine } from './systems/paper-fan-moves-the-steam.js';
import { cycleBlend, tinLabel } from './systems/tea-tin-names-the-blend.js';
import { windowLine } from './systems/moon-window-tells-the-hour.js';
import { shelfLine } from './systems/shelf-books-hide-one-clue.js';
import { kettleReview } from './systems/kettle-steam-fogs-the-glass.js';

export { DEPTH };

export function createWorld(seed = 6) {
  const night = nightSetup((seed % 15) + 1);
  const state = {
    seed,
    night: night.night,
    house: houseFor(seed),
    stage: 'cover',
    solved: 1,
    gravity: 'down',
    bell: 2,
    inventory: [...STARTING_KIT],
    inHand: 1,
    blend: 'moon',
    mirrorFogged: false,
    codeRead: [],
    keyInBowl: false,
    cups: [0, 0, 0],
    paintingRead: false,
    escaped: false,
    askedSoraAlong: false,
    remembered: [],
    clueLog: [],
    note: '',
    choices: [],
    objective: '',
    t: 0,
    lastFlipAt: 0,
    lastProgressAt: 0,
  };
  function refresh() {
    syncStage(state);
    state.note = `Auntie Sora: "${soraLine(state)}"`;
    state.choices = soraChoices(state);
    state.objective = objectiveFor(state);
  }
  const api = {
    state,
    tick(dt) { state.t += dt; },
    steamMirror() {
      fogMirror(state);
      recordClue(state, `clue-${state.night}-1`);
      remember(state, 'steamed the mirror');
      markProgress(state);
      refresh();
      return mirrorHint(state);
    },
    ringBell() {
      flipGravity(state);
      remember(state, `rang the bell, gravity ${state.gravity}`);
      if (dropKeyIntoBowl(state)) {
        recordClue(state, `clue-${state.night}-5`);
        markProgress(state);
      }
      refresh();
      return neighbourReaction(state);
    },
    pourCups() {
      readPainting(state);
      const right = pourTheCups(state);
      remember(state, `poured ${cupWords(state.cups)}`);
      if (right && state.escaped) {
        state.gravity = 'down';
        markProgress(state);
      }
      refresh();
      return right;
    },
    act() {
      const next = nextAction(state);
      if (next === 'steam') return api.steamMirror();
      if (next === 'bell') return api.ringBell();
      if (next === 'pour') return api.pourCups();
      return endingLine(state);
    },
    hold(index) {
      const item = holdItem(state, index);
      if (item === 'Paper Fan') return fanLine(state);
      if (item === 'Tea Tin') return tinLabel(state);
      return itemAnswers(item, state.stage);
    },
    useHeld() {
      const item = heldItem(state);
      if (item === 'Paper Fan') { fanMirror(state); return fanLine(state); }
      if (item === 'Tea Tin') { cycleBlend(state); return blendById(state.blend).name; }
      return itemAnswers(item, state.stage);
    },
    talk(index = 0) { return chooseLine(state, index); },
    look() {
      return [windowLine(state), shelfLine(state), catLine(state), kettleReview(state),
        `Key: ${keyRestingPlace(state)}. Door: ${lightUnderDoor(state)}.`].join(' ');
    },
    hint() { return hintFor(state); },
    summary() {
      return {
        depth: depthLine(), clues: `${state.clueLog.length}/${CLUE_TOTAL}`,
        bellsLeft: bellsUntilDawn(state), painting: paintingCaption(),
        doorOpen: doorOpen(state), ending: pickEnding(state),
        score: escapeScore(state), band: scoreBand(escapeScore(state)),
      };
    },
    snapshot: () => snapshot(state),
    restore: (saved) => { restore(state, saved); refresh(); },
  };
  refresh();
  return api;
}

export function simulate(runs = 1000) {
  let escaped = 0;
  let totalScore = 0;
  for (let i = 0; i < runs; i += 1) {
    const world = createWorld(i);
    world.state.solved = 0;
    world.steamMirror();
    world.ringBell();
    world.pourCups();
    if (world.state.escaped && world.state.solved === 3) escaped += 1;
    totalScore += escapeScore(world.state);
  }
  return {
    runs,
    escaped,
    escapeRate: escaped / runs,
    avgScore: Math.round(totalScore / runs),
  };
}
