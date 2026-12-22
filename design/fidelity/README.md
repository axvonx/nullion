# Set-piece fidelity review: snapshot

A copy of the set-piece fidelity sandbox (`.lavish/fidelity/`, gitignored; the working copy). It holds the
accepted and current picks after round 13 (2026-12-22), the three.js kit, props, grades, the page builder and the checker,
refreshed after the titles (round 17) and the props pilot (round 18: props and critters in 3D for Runtime, Kernel and
Ring −1, their visibility and in-world indicators). The owner's picks are `SETTLED` in `grade.js`; the titles in
`titles-settled.json`; the props' visibility and indicators at the end of `SETTLED.md`.

Not included: the reference images (third-party, mixed licences; each version's `refs.json` keeps title, author,
licence and source URL), built pages (`index.html`, `out/`, `assets/`) and superseded versions (`archive/`). So
`build.py` cannot run from here without those images.
