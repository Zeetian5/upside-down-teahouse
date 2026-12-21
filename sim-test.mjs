// Solver proof: 1,000 seeded nights through the real world rules.
// Steam, bell, pour — in that order, every night, no shortcuts.
import { createWorld, simulate, DEPTH } from './game/src/world.js';

const result = simulate(1000);
console.log(`TEAHOUSE sim: ${result.escaped}/${result.runs} escaped `
  + `(${(result.escapeRate * 100).toFixed(1)}%), avg score ${result.avgScore}`);
console.log(`depth: ${DEPTH.nights} nights x ${DEPTH.bells} bells x `
  + `${DEPTH.houses} houses x ${DEPTH.blends} blends = ${DEPTH.escapes} escapes, `
  + `${DEPTH.locks} locks, ${DEPTH.clues} clues, ${DEPTH.endings} endings`);

const probe = createWorld(6);
probe.state.solved = 0;
console.log(probe.steamMirror());
console.log(probe.ringBell());
probe.pourCups();
console.log(JSON.stringify(probe.summary()));
if (result.escapeRate !== 1) process.exit(1);
