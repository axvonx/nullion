// Internet on the layers page (see application.play.js): where critters stand on the ledge before the relay station, and who walks across it.
{
const st = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const VID = 'internet/y3t', PAIRS = {}; // none settled
P3C.layer('internet', { vid: VID, title: 'Internet', solo: 'r1', glow: 0.7, floor: 0.4, critters: window.SP_ROSTER['internet'], pairs: PAIRS, still: {}, mine: { 'crit-internet': { day: 1 }, 'crit-internet-drone': { day: 1 } }, // the carrier and the drone fly: they take nobody's place
  // natural sizes: small animals and hand-held things smaller than the big ones
  size: { 'echo-hare-internet': 0.85, 'shuffle-buntings-internet': 0.85, 'mojibake-fish-libraries': 0.8, 'marmot-internet': 0.85, 'drone-internet': 0.9, 'billboard-internet': 0.8, 'slime-mould-internet': 0.9 },
  // who walks: rounds on the ledge, between the props and the places before them, there along one row and back along the other: past the edge there is only air. Their steps as in Application
  walk: { like: { id: 'like', px: [110, 112], w: 34, h: 25 }, lanes: [{ id: 'far', z: 6.7, r: 0.22, x: [-2.6, 2.1], start: 0.12 }, { id: 'near', z: 4.75, r: 0.16, x: [-1.4, 1.7], start: 0.6 }], who: {
    'possum-internet': { heading: 0.15, pace: 1.3, hide: ['dcefff'], d: (u) => 4.08 * u }, 'squeezebox-internet': { heading: 0.12, pace: 1.5, d: (u) => 1.36 * u } } },
  spots: [ // by eye: three on each side of the cursor's lane (x 128 to 172), clear of the ice crystals; the ledge is lumpy, so each has its own floor
    { id: 'l1', px: [98, 141], floor: 0.42, w: 40, h: 28 }, { id: 'l2', px: [27, 152], floor: 0.68, w: 42, h: 30 }, { id: 'l3', px: [88, 166], floor: 0.4, w: 44, h: 32 },
    { id: 'r1', px: [196, 126], floor: 0.32, w: 36, h: 27 }, { id: 'r2', px: [226, 148], floor: 0.33, w: 42, h: 30 }, { id: 'r3', px: [200, 166], floor: 0.3, w: 46, h: 33 } ] });
}
