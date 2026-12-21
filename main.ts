// THE UPSIDE-DOWN TEAHOUSE hand-in (Node 22, standard library).
// Gravity flips every time the house bell rings: steam the mirror
// for 3-8-5, ring the bell so the key falls up into the ceiling
// bowl, pour the cups full, half, empty. This program copies the
// game and its four screenshots to the output directory and writes
// the dossier with the vendored make.fun library, after checking
// the screenshot gate itself so a bad album never leaves the house.

import { cpSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_SHOT_BYTES = 262144;

function jpegDimensions(bytes: Buffer): { width: number; height: number } | null {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) return null;
    const marker = bytes[offset + 1];
    const segment = bytes.readUInt16BE(offset + 2);
    const isFrame = marker >= 0xc0 && marker <= 0xcf
      && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) {
      return { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) };
    }
    offset += 2 + segment;
  }
  return null;
}

function albumProblems(dir: string): string[] {
  const names = readdirSync(dir).filter((name) => !name.startsWith('.')).sort();
  const problems: string[] = [];
  if (names.length < 3 || names.length > 4) {
    problems.push(`screenshots/ holds ${names.length} files, the gate wants 3 or 4`);
  }
  for (const name of names) {
    const path = join(dir, name);
    const size = statSync(path).size;
    if (size > MAX_SHOT_BYTES) {
      problems.push(`screenshots/${name} is ${size} bytes, over the 256 KiB cap`);
    }
    const dims = jpegDimensions(readFileSync(path));
    if (!dims) {
      problems.push(`screenshots/${name} is not a readable JPEG`);
    } else if (Math.max(dims.width, dims.height) > 1280) {
      problems.push(`screenshots/${name} long side over 1280`);
    } else if (Math.min(dims.width, dims.height) < 480) {
      problems.push(`screenshots/${name} short side under 480`);
    }
  }
  return problems;
}

const problems = albumProblems(join(root, 'screenshots'));
if (problems.length > 0) {
  for (const problem of problems) console.error(`TEAHOUSE album refused: ${problem}`);
  process.exit(1);
}

mkdirSync(output, { recursive: true });
cpSync(join(root, 'game'), join(output, 'game'), { recursive: true });
cpSync(join(root, 'screenshots'), join(output, 'screenshots'), { recursive: true });

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: MAX_SHOT_BYTES },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(output, 'dossier.json'), buildDossier(output, caps));
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`TEAHOUSE dossier refused: ${error.message}`);
    process.exit(1);
  }
  throw error;
}
console.log('TEAHOUSE handed in: game/, screenshots/ and dossier.json written.');
