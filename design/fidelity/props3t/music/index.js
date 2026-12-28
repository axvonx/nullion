// The day's musician (owner, 2026-12-27; docs/sound.md, "Critters that play"): on a day with a tune the squeezebox walker or the barrel organ wears
// its playing drawing; on every other day, and for whoever does not play, the critter is as it was. Set by the game before the room is built:
//   window.SP_MUSIC = { turns: { <critter>: [turn...] }, secs: { <critter>: s }, who? }   the tune as each would play it; who: always this one (debug)
//   window.SP_SONG()   where in it what is heard now is, in seconds; without it the same tune is played silently on the page's clock
import { THREE } from './kit.js';
import { squeezebox } from './squeeze.js';
import { organ } from './organ.js';
for (const [k, make] of [['squeezebox-internet', squeezebox], ['barrel-organ-me-minix-user', organ]]) {
  const o = window.SP_SKETCH[k]; if (!o) continue;
  const plain = o.make;
  o.make = () => {
    const M = plain(), G = new THREE.Group(); G.add(M.G); let P = null, turns = null; // made when first needed: other days pay nothing
    const playing = () => !!window.SP_MUSIC && window.SP_PLAYER?.musician() === k;
    return { ...M, G, way: () => (playing() ? P?.way?.() : undefined), tick(u) {
      const on = playing(); M.G.visible = !on; if (P) P.G.visible = on; if (!on) return M.tick(u);
      if (!P) { P = make(); G.add(P.G); turns = window.SP_MUSIC.turns[k].map((t) => ({ ...t, melody: t.melody.map(([t, d, p]) => ({ t, d, p })), back: t.back.map(([t, d, p]) => ({ t, d, p })) })); }
      P.at(window.SP_SONG?.() ?? (performance.now() / 1000) % window.SP_MUSIC.secs[k], turns);
    } };
  };
}
