# Brief: fleshing out Endless layers

You furnish several of nullion's Endless layers, one after the other. nullion is a daily computing trivia game; its world is 3D rooms drawn in game pixels, one per layer of the software stack. Your layers have an accepted scene but no props, critters or phone shot in it yet.

The owner, 2026-12-25, verbatim: "keep working on other tasks: optimization, fleshing out props on other layers, building the layers out, animations between them in dives, any work on pins you want to pick up like proposing different achivement designs, more critters, other notes, etc." Standing words from the owner: "The four finished layers are approved. Don't change how they look. No new critters." (now true of all ten daily rooms; ideas for new critters go in a list, not in the game.) "At most four headless browsers at once, always through tools/props/slot.sh, and never run Blender. Close leftover browsers when done."

Read `LAYERS.md`, then `LAYERS-ENDLESS.md`, in /Users/axvon/nullion/.lavish/fidelity. Look at Browser's result (`tools/props/work/browser/days.png`, `phone.png`) and at one approved room whose mood is near yours: that is the level.

Done when, for each layer: `check.py <layer> --full --fresh` passes; you have looked at `days.png` (8 days) and `phone.png` (8 days) at full size and would show them to the owner; the approved scene itself is unchanged. Finish one layer completely before the next. If one resists for long, say what is missing and go on.

Coordinator's reading: depart from it if you have something better.
- Props come from the game's own 2D layer first, then from what the place would really hold. Each is recognisable alone at game size, textured and lit, and has no face. Critters have a face and act.
- Each layer keeps its own mood and colours; do not make two of your layers alike.
- Look at a picture after each real change, at real size, rather than trusting a check.

Rules: only one browser at a time each, muted, through slot.sh, none left at the end. No git. Write only your layers' files as LAYERS-ENDLESS.md lists them; other agents are at work in this folder. Shared files (the `three/` folder, kits, play.js, manifest, the daily rooms) are not yours: tell the coordinator what they need. Keep any check about a minute. Do not start agents.

Report under 250 words: per layer, met or not, what is weak in it, paths of the sheets; then critter ideas that came up, one line each; then what you'd change in LAYERS-ENDLESS.md.
