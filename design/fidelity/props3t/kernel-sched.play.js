// Scheduler on the layers page (see application.play.js): where critters stand on the plates before the great wheel: the props stand behind them, one by the left pier and two before the belt; the wheel's pit, where the car tips, stays open.
{
const VID = 'kernel-sched/z3t';
const PAIRS = {}; // none settled
P3C.layer('kernel-sched', { vid: VID, title: 'Scheduler', solo: 'r1', glow: 0.75, floor: 0.012, critters: window.SP_ROSTER['kernel-sched'], pairs: PAIRS, still: {}, mine: { 'crit-threadbot@kernel-sched': { day: ['crit0'], takes: ['l3'] } },
  size: { 'tick-clock-kernel-arch': 0.88, 'sch-sofa-kernel-sched': 0.92, 'one-key-runtime': 0.92 },
  // a hall of grey concrete and steel: cool shadows, a warm lamp on top
  tone: { ramp: ['#121418', '#7c8088', '#f2ead6'], keep: 0.82 },
  spots: [
    { id: 'l1', px: [84, 153], w: 36, h: 27 }, { id: 'l2', px: [111, 168], w: 34, h: 29 }, { id: 'l3', px: [38, 167], w: 40, h: 30 },
    { id: 'r1', px: [230, 150], w: 38, h: 27 }, { id: 'r2', px: [274, 166], w: 42, h: 30 }, { id: 'r3', px: [198, 167], w: 42, h: 30 } ] });
// the thread-bot's round, before the left pier, a little smaller among the others
{ const s = P3.seats[VID].find((q) => q.id === 'crit0'); s.scale = (s.scale ?? 1) * 0.7; }
}
