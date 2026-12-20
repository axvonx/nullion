# The art process: the steps

The loop is in [README.md](README.md); this is what each step takes in, puts out, and must pass. The `C` numbers point
at the owner critiques in [critiques.md](critiques.md) that each step exists to prevent.

## AP-0 Brief

What is made, where it is seen in the game (layer, band position, size on screen, what sits on top of it), and the
constraints: palette, the rules in `docs/art-style.md` (set pieces: S1–S6), motion and sound budgets, performance. Name
the done-when: one observable check that fails if the work is wrong. Name what is out of scope.

## AP-1 Card (C1, C18)

Who or what it is before how it looks. For a character: one verb, the bouba/kiki axes (sharp/round, still/restless,
sparse/dense, regular/erratic, smooth/rough), its motion. For a set piece or a place: what happened here, what it is
made of, its one slow motion (rule S3), the mood in a few words. No literal props on the card; the card is what stays
constant across directions. Example: `art/void/cards/` (cast/personalities.json, worlds).

## AP-2 References (C3, C4, C6, C20)

A board before any sketch. At least eight images across at least three kinds:

- **The real thing:** photographs of what the subject is or is made of (a clock movement, a foundry pour, a lake).
- **Master works:** paintings, prints, illustration, film stills, sculpture: how an artist solved the same subject,
  light or composition (Piranesi's prisons, Böcklin, Hiroshige, Charley Harper).
- **CG and game art:** how other games or renderers handle it at this scale or medium (pixel artists, demoscene,
  matte paintings).
- **Material and texture:** surfaces, wear, grain, from texture libraries or close photos.

Every image: file, title, author, licence, source URL. Fetch only what the licence lets us keep locally (PD, CC0, CC
BY, CC BY-SA); a link-only work is allowed, and a take from it says it was written from memory. The designer opens
every image. Palettes, shading and motion cite their works too, not only forms (C6).

## AP-3 Takes (C3)

A take is a named, concrete thing to carry over:

- `id` and `name` (K1 "Movement in a frame");
- `seen`: what is in the picture and where ("the gears hang in an iron A-frame, spoked with thin rims", ref ids);
- `rule`: what carries over, stated so it could be wrong;
- `apply`: which element of the draft it changes.

Cover form, palette, light, texture and motion, not only form. Extract numbers where the photo allows: a palette by
k-means from the photo, proportions measured off it, the value structure from a downsampled grey copy. When a take
needs a shape or effect the kit can't make, add the helper (AP-6) instead of dropping the take.

## AP-4 Directions (C5, C12, C13)

When the look is not settled, make several directions rather than one: each is a design language with its own
palette, shading and motion taken from its own references. Palettes are not modular across directions; some
languages only work with some palettes. Shared threads only where they are true. When the owner says "do many",
present them side by side; when a direction is settled, later rounds iterate on it and the rest are archived.

Coherence beats individual quality: a piece that clashes with its layer or neighbours is worse than a weak one that
fits (C13). Check a direction against what sits next to it in play (props, critters, UI, sound).

## AP-5 Thumbnails (C24, C25)

Six to twelve small value studies (three or four greys) of composition and silhouette, before detail. They vary the
big decisions: where the mass sits, what is cut by the frame, where the brightest value is, what stays clear for play
(the cursor lane, the reveal). One is picked with a one-line reason; an agent's pick is marked as such and the owner
can re-pick, so the page lets a click rebuild from another thumbnail where the medium allows.

## AP-6 Build in passes (C1, C8, C10, C17, C18, C19)

Build the pick in passes, each kept and shown:

1. **Forms:** shapes and flat colour; it should read as the card without light or texture.
2. **Light:** the key light and its direction, local lights, shadow and haze; one value structure from the thumbnail.
3. **Texture:** surface from the references (procedural rules, or photo textures with their licences recorded);
   wear where things are touched; grain at the scale the viewer sees it, not the close-up.
4. **Motion:** the one motion (rule S3) or the character's clips. Motion is built in with a direction (anticipation,
   follow-through), not a reaction bolted on; no whole-body wobble passed off as animation.
5. **In context:** as the player sees it: palette snap and post-processing on, dimmed for rule S2, the layer's real
   props and critters on top, at game scale. Show the unfiltered look beside the in-game one (C16).

The in-context pass is the only one that dims or filters for play. Pre-dimming the earlier passes "for S2" leaves
nothing to judge them by: the first Kernel draft of 2026-12-20 was dark grey line on black until it was relit as a
full set piece and dimmed only in pass 5. In restricted palettes, flat faces sit at a ramp step's centre and dither
only marks the step edges; a blanket dither reads as stipple.

Dim per material, not by one factor: scaling every ramp the same walks hue-shifting ramps into their dark ends
(greens went olive, water hard blue, wood to mud in the 2026-12-20 round). A material whose identity is its colour
gets its own quieter ramp in the same hue family; judge it behind the props, where it must recede yet still look like
itself (the same round's iron book tiers kept full gold and competed with the props). Moving parts get a keep-out over
their whole travel so props never land on them; broad ambient motion (water, dust, wind) stays open.

Build through the shared light and material passes, not by painting final pixels: a version painted pixel by pixel
(two Kernel versions of that round, to meet a reviewer's pixel-exact fixes) loses its passes, its per-material dim and
its atmosphere, and reads as a diagram.

Detail comes from rules (noise, scatter, growth, wear, grammars) drawn from the takes, not hand-placed vertices or
pixels. Detail follows physicality (rule S4): it varies because materials do, not because one piece got more time.

## AP-7 Checks (C7, C22)

Two kinds, both before the owner sees anything:

- **Code gates that fail loudly:** structure (contact, silhouette), palette membership, budgets, missing images,
  console errors. A check that only prints is not a check.
- **Explicit looks**, each reported: the subject itself is lit and readable (measured on the subject, not the frame's
  mean); every view and stage looked at, at the size it is seen; the in-context view; new poses and motions from the
  side and at first, middle and last frame; framing (does the camera crop or show what it should).

Stop every program you started (browsers, servers, Blender) when the run ends.

## AP-8 Review (C8, C9)

A fresh agent gets the references, the takes and the renders, not the designer's reasoning. It answers: what is
overdone (texture strength, grain, glow, stretch), what is underdone, what does not fit the references, what clashes
with its neighbours, and the three fixes that matter most, in order. The designer applies or declines each with a
reason. Owner-facing judgements stay pairwise.

## AP-9 Landed (C3)

For every take: `yes`, `partly` or `no`, with what is visible (or not) in the render and why. A miss is fixed in this
round or named as the next step. A take that reaches no draft is either dropped with a reason or the kit grows.

## AP-10 Present (C11, C15, C16, C21)

The owner page (usually Lavish) shows, per subject: the game today, the reference strip with credits, the takes with
their landed column, the thumbnails with the pick, the build passes, and the in-context version, ideally moving.
Pictures first, few words; no metrics or check summaries; takes as a short list with a yes/partly/no mark, the
full text folded away (a 15-take table is a wall of prose) (a failing check is a plain sentence). Questions go in the
page, numbered, each answerable by itself. Superseded iterations are removed from the page and archived. For feel
(motion, timing), record from the real game with the addition overlaid.

No annotation overlays (boxes or pins on the render marking where each take landed) unless the owner asks for them:
the landed list already says it, and the owner found the overlay unnecessary (2026-12-20).

## AP-11 Record

The owner's picks and answers, which takes landed, and any lesson go into the medium's doc (the instances in the
README) in the same commit as the work. A lesson that would have saved a round is written as a rule, with the date.
