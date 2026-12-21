// Two choices at a time, both safe, neither free: Auntie Sora
// remembers which one you picked and prices the ending with it.
export function chooseLine(state, index) {
  const picked = state.choices[index] ?? state.choices[0];
  state.remembered.push(`asked ${picked}`);
  if (/Come with me/.test(picked)) state.askedSoraAlong = true;
  return picked;
}
export function choiceCount(state) {
  return state.choices.length;
}
