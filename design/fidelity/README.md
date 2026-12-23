# Set-piece fidelity review: snapshot

A copy of the set-piece fidelity sandbox (`.lavish/fidelity/`, gitignored; the working copy). It holds the
accepted and current picks after round 13 (2026-12-22), the three.js kit, props, grades, the page builder and the checker,
refreshed after the titles (round 17) and the props pilot (round 18: props and critters in 3D for Runtime, Kernel and
Ring −1, their visibility and in-world indicators). The owner's picks are `SETTLED` in `grade.js`; the titles in
`titles-settled.json`; the props' visibility and indicators at the end of `SETTLED.md`.

Not included: the reference images (third-party, mixed licences; each version's `refs.json` keeps title, author,
licence and source URL), built pages (`index.html`, `out/`, `assets/`) and superseded versions (`archive/`). So
`build.py` cannot run from here without those images.

Refreshed 2026-12-22 (critters, second pass): `full.js` (the fullscreen prototype: each layer redrawn at a finer pixel
size), the size-independent critter fixes, and `ideas/` with `critter-ideas.html`: 80 proposed creatures in 124 forms, three to five per layer, sketches only,
nothing in the game. `ideas/a0` to `a10` each hold `sketches.js` (the drawings) and `final.json` (texts, rarities, duplicate
checks, reference credits); `ideas/lib/shoot.mjs` renders the sprites, `ideas/lib/build.py` checks the set and writes the
page, `ideas/lib/pagecheck.mjs` tests the page. `BRIEF-IDEAS.md` is the brief they were drawn from. Every sketch was then read blind by agents who had not seen it (`ideas/BRIEF-READERS.md`; `ideas/lib/cards.py` makes the cards) and the misread ones reworked by an agent who had not drawn them (`BRIEF-REWORK.md`), twice; `ideas/misread.json` lists the 24 at least one of two readers still got wrong. Sprites and reference
pictures are not stored here.

Refreshed 2026-12-22 (critters, evening): the owner found the proposals "too literally animals". `BRIEF-ABSTRACT.md` is the brief for
this round. `ideas/b0` to `b9` hold 106 new beings that are not animals; 72 of the first round's sketches were redrawn with
bodies no animal has (`ideas/revise/`), 42 left the page (`ideas/replaced.json`, still in `ideas/a*`), 10 stayed as they were.
The page now shows 167 creatures in 188 forms, four to seven per layer. New and redrawn sketches were each read by two agents who had not
seen them; `ideas/rework-b.json` and `rework-c.json` are the notes for those redrawn after that, and `ideas/misread.json` lists
the 25 whose point was still missed.

Refreshed 2026-12-23 (critters, simple ones): the owner found many proposals too complex, each one "explicitly trying to be a metaphor",
and some needlessly made abstract. `BRIEF-SIMPLE.md` is the brief for this round. `ideas/c0` to `c9` hold 70 new simple beings and 92
simpler redraws of earlier ones (`<sketch>--simple`, listed in `simple.json`), four or five per layer. The page now shows every version
a critter has had (`ideas/versions/`, pictures, so not stored here). Reviewers who drew none of them compared the versions blind
(`BRIEF-REVIEW.md`; `ideas/lib/revcards.py` deals the cards, `merge.py` counts), two for each critter and a third where they split;
`ideas/reviews/final.json` holds the favourite and the comment on each version. `ideas/lib/build.py` refuses a layer without three to
five simple ones, a version without a comment, or a critter without a favourite. `critter-rundown.html` (`ideas/lib/rundown.py`, sorted in
`taxa.py`) shows what each recommended critter is modelled on, where the real animal lives, and how the versions differ.
