// Keyboard parity: 1-4 hold things, M steams, B rings, P pours,
// Enter takes the next honest step. Mouse and keys share one path.
export function keyAction(key) {
  const k = String(key).toLowerCase();
  if (k >= '1' && k <= '4') return { type: 'hold', index: Number(k) - 1 };
  if (k === 'm') return { type: 'steam' };
  if (k === 'b') return { type: 'bell' };
  if (k === 'p') return { type: 'pour' };
  if (k === 'enter') return { type: 'advance' };
  if (k === 'h') return { type: 'hint' };
  return null;
}
export function controlsLine() {
  return 'Click a hotspot · keys 1–4 inventory';
}
export function reducedMotionPreferred(matchMediaFn) {
  try { return Boolean(matchMediaFn?.('(prefers-reduced-motion: reduce)').matches); } catch { return false; }
}
