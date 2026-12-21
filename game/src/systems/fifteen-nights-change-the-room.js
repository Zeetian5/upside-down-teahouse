// Fifteen nights re-dress the same room: shelf order, painting,
// cat perch and bell count shift, the three locks never move.
export function nightSetup(night) {
  const n = ((night - 1) % 15) + 1;
  return {
    night: n,
    shelfShift: n % 6,
    catPerch: ['ceiling', 'shelf', 'table', 'bowl rim'][n % 4],
    startingBell: 1 + (n % 3),
    moonPhase: ['new', 'crescent', 'half', 'gibbous', 'full'][n % 5],
  };
}
export function nightCount() {
  return 15;
}
export function nightTitle(night) {
  return `Night ${night} of 15`;
}
