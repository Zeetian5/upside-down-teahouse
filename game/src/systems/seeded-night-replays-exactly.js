// Every night is seeded, so a shared seed is a shared room:
// same shelf, same cat, same steam, same argument with gravity.
export function makeRng(seed = 6) {
  let s = (seed >>> 0) || 1;
  return function next() {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}
export function seededPick(seed, list) {
  return list[Math.floor(makeRng(seed)() * list.length) % list.length];
}
export function specklePoints(seed, count, width, height) {
  const rng = makeRng(seed);
  return Array.from({ length: count }, () => ({ x: rng() * width, y: 46 + rng() * (height - 120), a: rng() }));
}
