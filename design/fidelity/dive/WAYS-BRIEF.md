# Brief: three ways down into one room

nullion is a daily computing trivia game whose player falls down the software stack through ten 3D rooms drawn in game pixels. Between some rooms the fall has its own way down: about three seconds of real 3D standing in the arriving room's scene. You make three for one layer change, for the owner to pick from.

The owner, verbatim: "let's continue on to a few more layers of transitions, three picks each"; "not so much zooming in, but maybe ideas like going underground and whatnot ... unwinding 'further' does have an implication of going down"; "The clouds are just ovals and the gate that comes down looks quite 2D and textureless compared to the warm, living fire and gears of the kernel"; "remember to use your art process skill for the transitions too"; 2026-12-25: "animations between them in dives".

Read first: /Users/axvon/nullion/.claude/skills/art-process/SKILL.md and the docs it names; /Users/axvon/nullion/design/fidelity/dive/DESCENTS.md (takes, lessons). Then in /Users/axvon/nullion/.lavish/fidelity: `dive/descents.js` (kit and stage) and the ways that work, `dive/ways/kernel.js` (`shaft`), `drivers.js` (`train`), `firmware.js`, `ring-1.js`, `ring-3.js`; the older notes in `dive/art/`. Look at the films in `dive/clips6/`: that is the level.

Done when, for each of the three, wide and upright phone:
- `arrive.mjs` says its end is the approved room, and no approved picture changed;
- filmed in the real game (`dive/exact.mjs`, `?from=workshop`), `dive/cut.py` finds no cut and you have looked at the pictures around every moment the eye passes a roof or floor;
- a picture usually takes under 30 ms;
- the column of the cursor stays clear.

Lessons already paid for: something must pass close by from first to last second, or it does not feel like falling; no empty stretch; lit, textured, round things, never flat strips or ovals; the way sets off gently; the old room's floor and the new wall meet at a real edge; the room's own roof hides everything the moment the eye sinks below it (see `firmware.js`: it steps aside for a copy); on the phone the lens sees further down and sets may stand at another height, so film it early; new materials mean new shaders, so keep them few; the three ways differ in kind, not in props, and none repeats a way another room has.

Order: references you opened and looked at (public, licence and URL noted, generic client name), named takes, thumbnails, builds in passes, your own review against critiques.md, a landed record.

Rules: write only `dive/ways/<room>.js` and `dive/art/ways-<room>/`. No git, no Blender, no agents of your own. Browsers one at a time, muted, always through `zsh tools/props/slot.sh node ...`, none left at the end. The room's files, the kit and the player are not yours: say what they need. Checks about a minute each.

Report under 250 words: the three ways in a sentence each, which you recommend and why, what is weak, results against the done-when, anything the player needs, paths of the films.
