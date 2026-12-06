# Bit Flip membership: is each new pick one of what the prompt asks for? (2026-12-05)

Lock's Bit Flip was priority inheritance, a scheduling protocol rather than a lock (fixed: Malthusian lock, commit
80dbd9c3). The Opus judge never checked membership; it does now. Sonnet asked one question of each of the 122 picks
the storied-rarity review changed: is this answer a member of its category? 112 yes, 8 borderline, 2 no. Claude
checked the 10 against each scope. Results: `design/bitflip/membership-2026-12-05.json`.

Ranked by how clearly the pick fails the category. Tick to repin; a ticked item's replacement is a runner-up the Opus judge
already named, with its story. Tell Claude when done: it repins the ticked ones (old pick to Heisenbug as auto).

## Needs you

- [x] **1. Name a video codec: MDEC → Sorenson Spark** · `video-codec`
  - recommended fix: MDEC is the PlayStation's hardware decoder chip, not a codec. The format it decodes has no name of its own. Accepts: "any named video compression codec".
  - replacement: Sorenson Spark (Race condition, auto): an H.263 variant licensed into Flash Player 6, the codec inside the FLV files early YouTube streamed from 2005.
  - other runner-up: Dirac, the BBC's royalty-free wavelet codec named after Paul Dirac.
- [x] **2. Name an FFT algorithm: irrational base discrete weighted transform → Danielson-Lanczos algorithm** · `fft-algorithm`
  - recommended fix: the IBDWT is a weighted transform for multiplying modulo Mersenne numbers (GIMPS). It runs on an FFT; it is not a way of computing the DFT, which is what the scope's In asks for.
  - replacement: Danielson-Lanczos algorithm (auto): a recursive halving FFT published in 1942 for X-ray crystallography, 23 years before Cooley and Tukey.
- [x] **3. Name a procedural noise function: Weierstrass–Mandelbrot function → curl noise** · `procedural-noise-function`
  - recommended fix: a deterministic fractal sum of sinusoids. The scope wants noise generated from a seed, lattice or hash. Its story (Weierstrass's 1872 nowhere-differentiable function) belongs to a different object.
  - replacement: curl noise (auto): Bridson, Hourihan and Nordenstam (SIGGRAPH 2007) take the curl of a noise potential to get fluid-like, divergence-free motion without simulating a fluid.
  - other runner-up: Voronoise (Inigo Quilez, 2014), one function that morphs between value noise and Voronoi.

## Claude's calls (keep; tick to object)

- [ ] **4. Name a bus standard: Greybus (keep)** · `bus-standard`
  - why keep: Sonnet said "borderline" because Greybus is a protocol layered on UniPro. But Accepts admits "peripheral interface", and Linux registers it as a bus. Its story is Project Ara's module bus, merged into Linux the year Ara was cancelled.
  - runner-up if you object: VMBus (Hyper-V's bus with no wires).
- [ ] **5. Name a design pattern: strangler fig (keep)** · `design-pattern`
  - why keep: Sonnet said "borderline" because it is architectural, not Gang of Four. Accepts admits "a published pattern language", and Fowler published it in his pattern catalogue.
  - runner-up if you object: Monostate (Martelli's "Borg").
- [ ] **6. Name a Unix daemon: endlessh (keep)** · `unix-daemon`
  - why keep: Sonnet said "borderline" because it has no 'd' suffix. It is a long-running SSH tarpit server with a systemd unit, which matches the scope's In.
- [ ] **7. Name an IEEE 802 standard: 10BASE5 (keep)** · `ieee-802-standard`
  - why keep: Sonnet said "borderline" because it is a clause of 802.3. The scope admits a standard's common name or its amendments, and 10BASE5 is the original 802.3 medium.
- [ ] **8. Name an MCMC sampling algorithm: coupling from the past (keep)** · `mcmc-sampling-algorithm`
  - why keep: Sonnet said "borderline" because it is perfect sampling. It runs coupled Markov chains, and the literature files it under MCMC (Propp-Wilson).
- [ ] **9. Name a code smell: jaywalking (keep)** · `code-smell`
  - why keep: Sonnet said "no" and called it a traffic offense. That is wrong: Jaywalking is a named antipattern in Karwin's *SQL Antipatterns*, and code-smell's scope admits SQL smells.
- [ ] **10. Name a documentation generator: TestDox (keep)** · `documentation-generator`
  - why keep: Sonnet said "no" because it documents tests. It builds readable documentation from source code (test method names), which the scope's first line admits.
