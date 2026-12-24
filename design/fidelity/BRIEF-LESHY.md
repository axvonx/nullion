# Brief: the leshy, a rare shapeshifter in the Runtime

F = /Users/axvon/nullion/.lavish/fidelity. Read `F/BRIEF-REVISE.md` (context, kit, rules, checks) and `F/ideas/lib/README.md` first; this replaces its job list. Your folder is `F/ideas/e18/`, your scratch folder
`/private/tmp/claude-501/s/567278182058/scratchpad/e18/`. Your drawing: `leshy-runtime`, one new creature, in `sketches.js` and `final.json`.

## The owner's words (verbatim, 2026-12-23, 20:57)

> can you try to make leshy for polymorphism at the same layer as the blobfish? (shapeshifting slavic mythology figure) it can be a rarer form of the same idea, just like how the forest spirit is supposedly a trickster of
> the woods, just as a one-off and also to test what the animation work can do since this will be trickier to pull off too

Their standing wishes for every critter: simple, one body, a face, one gag; no staged metaphor; "no need for the dots and spikes, it makes it a bit visually busy"; "just little effects/graphics to indicate what something is doing";
"make sure that animations (all of them) are also understandable at a glance", by which they mean 'not "Is this X?" but rather, "What does this look like"'; "make sure collisions and clipping and connections etc. are fine".

## Steps, small but none skipped

1. References. Find and open three or more real pictures of the leshy (Wikimedia Commons, old illustrations) and one of something changing shape well in animation or puppetry. Keep the ones you use in `e18/refs/` with title, author, licence and address,
   as `F/ideas/a2/final.json` records them in `refs` (a real licence that allows showing them; else look only). Check the folklore you use in a source and name it in `source`: what it looks like, which forms it takes, what tricks it plays.
2. Two or three quick, different thumbnails in the kit, each a different way to tell it. Pick one and say why in `took`.
3. Draw, in passes: silhouette of each form, then the change between them, then the face and timing.

## Coordinator's reading: depart from it if you have something better

- The blobfish next door (`F/ideas/e3/sketches.js`, `blobfish-runtime--rev`) is dynamic typing: one name, any kind of thing. This should show polymorphism, which is its cousin: the same call to different kinds of thing, and each answers in its own way.
  So perhaps one unchanging call, and a leshy that answers it differently in each form.
- The change itself is the test. The owner wants to see what the animation can do: let one body really flow into the next, with weight, squash and overshoot, not a swap behind smoke, a cut or a scale to nothing. Two or three forms done beautifully beat five.
- It should be plain that it is the same spirit throughout: something of it stays in every form (eyes, beard, moss, colour), and it has a trickster's look. It should also be seen once as itself, a leshy, so the name makes sense.
- Rarity: `rare` or `mythic`; the blobfish is `uncommon`, and the owner asked for a rarer form.
- Smooth, chunky shapes: twigs and beard as a few big forms, never bristles. Runtime is its place: look at `F/critters-page/runtime.png`; it must not need a forest around it.
- It may cost more than the others to draw, but it is one critter about 30 pixels high in the game: the forms must be told apart by silhouette alone.

## Done when

- `tools/props/slot.sh node ideas/lib/shoot.mjs e18` prints `ok`, and with `--parts` no LOOSE; the loop joins, 60 pictures a second, 4 to 8 seconds.
- You looked closely at stills all through each change (not only at the finished forms, at least twelve per change): no holes, pops, loose bits, or parts passing through each other.
- From the stills alone you wrote what a stranger would say, and it includes "it changes into different things" and "it is the same creature".
- `final.json` is complete in the format of `F/ideas/e3/final.json`, with `"idea": "owner"`, a true `means`, and texts in plain words and sentence case.

Be quick with renders: the laptop is on battery and other artists share the four browser slots. Web searches only for general facts and pictures; no names, project details or addresses in them, a plain generic User-Agent for downloads. No Blender, no git writes, nothing left running.
Report in eight lines or fewer: the takes and which you chose, what the change looks like, what you checked, what still looks wrong.
