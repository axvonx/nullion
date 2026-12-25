---
kind: work
pinned: 2026-12-03
reviewed: 2026-12-25
size: sweeping
---
# Achievements: build the real list

> owner, 2026-12-03: "achievements will be the next long pole I want to take on but getting some low hanging fruit
> before that would be nice"

The design session happened (2026-12-03, `USER-PROFILE-PLAN.md`) and the look is built in the debug build with
placeholder achievements. Left: the owner's ticks and names on `REVIEW-achievements.md`, then building the ticked ones
into `src/game/` in place of the placeholders. Pins that wait on it name it in their `wake`. The first release is
the daily and Field Manual achievements; Endless ones wait until it reopens (owner, 2026-12-25: "yes, for now"). Also waiting on the real
list: revives, "The Full Stack", machine unlocks.

**Looks in 3D (2026-12-25, `.lavish/achievements/index.html`; sources and takes in `design/achievements/`):** the owner let go of the rule of 2026-12-03
that the face is the tier's icon. Round one (fitted case, keepers, down the stack): the stack said too little about rarity, the keepers lost the
cursor. Round two framed the cursor four ways (D hung in a frame, E the layers as frame, F a shrine that opens, G soldered in). Their answer: a hybrid of
D and G, "the frame around the cursor ... a bottom to top filled up stack of colors, starting off empty for the first two ... a background thinner
layer/glow behind the main outline ... lighting up in segments from bottom to top until the bit flip rarity is painted in a rainbow of light". Built as H1 to H3 on D's frames.
Their answer: "tilt more towards the direction of G ... on a chip, in the background with the PCB ... the rainbow circling around it. no more framing or
anything, the cursor stays the same ... just make it G but with the colors lighting up along the edges and glowing". Built as G2, first on the page; after their next note ("slim it down a
bit ... a literal glow that reflects and bounces off surfaces and actually provides lighting") its strip is thin and three.js lamps light the pins, board and
chip. **G2 is the look** (owner, 2026-12-25: "works great, the light is
just a little bright"); the brightness they set per rarity, against
the first version's 100: Null pointer 40, Memory leak 50, Race condition 65, Heisenbug 75, Bit Flip 105 (`design/achievements/3d/src/light.js`). Settled.
Nothing is in the game.

**What is on the list is separate from how it looks** (owner, 2026-12-25): "seven off by ones and a perfect day are both equally ridiculously improbable.
They're interesting as concepts, but to work in game would require some kind of "error" rarity above bit flip". Their idea for it, "only half sure we'd do
that": a black glitching box when locked; unlocked, a glitching mess "almost 'eating' into the background", which now and then jumps to the player's cursor
and back. Sketched on `.lavish/achievements/error.html`. **Decided the same day:
yes**, with a guard: glitches may cover another achievement's text for at most two seconds, then a short cooldown of varying length. Only the perfect day
is an Error (owner); seven Off-by-ones can be aimed for and stays at Works on my machine.
