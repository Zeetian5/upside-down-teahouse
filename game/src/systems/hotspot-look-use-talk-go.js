// Four verbs cover the whole room. Each hotspot names its verb so
// the player always knows whether a click reads, works, asks, walks.
export const VERBS = ['LOOK', 'USE', 'TALK', 'GO'];
export function hotspot(verb, label, x, y, action) {
  if (!VERBS.includes(verb)) throw new Error(`unknown verb ${verb}`);
  return { verb, label, x, y, action };
}
export function hotspotsFor(stage) {
  const table = {
    cover: [
      hotspot('LOOK', 'Moon window', 428, 252, 'look'),
      hotspot('USE', 'Kettle · steam the mirror', 402, 446, 'steam'),
      hotspot('TALK', 'Auntie Sora', 700, 392, 'talk'),
    ],
    steam: [
      hotspot('LOOK', 'Mirror · 3-8-5', 376, 104, 'look'),
      hotspot('TALK', 'Auntie Sora', 838, 400, 'talk'),
      hotspot('LOOK', 'Cup painting', 96, 428, 'look'),
    ],
    flip: [
      hotspot('USE', 'House bell · gravity flips', 468, 404, 'bell'),
      hotspot('USE', 'Three cups · full half empty', 780, 452, 'pour'),
      hotspot('TALK', 'Auntie Sora', 300, 250, 'talk'),
    ],
    escape: [
      hotspot('USE', 'Moon Cup · last sip outside', 552, 392, 'sip'),
      hotspot('GO', 'Morning market', 330, 420, 'go'),
      hotspot('TALK', 'Auntie Sora', 800, 436, 'talk'),
    ],
  };
  return table[stage] ?? table.cover;
}
