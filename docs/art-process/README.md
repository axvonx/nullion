# The art process

When the owner says "the art process" (or "art pipeline", "use the process"), they mean this loop. It applies to anything
made to be looked at or listened to: set pieces, props, critters, characters, environments, UI looks, motion and sound.
It exists because work made without it came back generic, inconsistent or "made up out of nowhere" (owner, 2026-12-20),
and the same critiques kept recurring; [critiques.md](critiques.md) lists them, each tied to the step that prevents it.

The trigger is the `art-process` skill (`.claude/skills/art-process/`), which loads these documents.

## The loop

Every step has an anchor (`AP-n`) so a brief, a page or a review can name it. Detail per step: [steps.md](steps.md).

| Anchor | Step | Output | Who decides |
|---|---|---|---|
| AP-0 | Brief | what it is, where it lives in the game, constraints, done-when | owner's request; the designer writes it |
| AP-1 | Card | who or what it is before how it looks: a verb, the bouba/kiki axes, the one motion | owner may veto |
| AP-2 | References | a board across kinds (real things, master works, CG or game art, materials), every image opened by the designer | designer |
| AP-3 | Takes | named takes: `seen` / `rule` / `apply`, with numbers where a photo allows | designer |
| AP-4 | Directions | several directions, each owning its palette, shading and motion from its own references | owner picks, or "do many" |
| AP-5 | Thumbnails | 6–12 small value thumbnails, one pick with a reason | owner, or agent pick the owner can re-pick |
| AP-6 | Build in passes | forms → light → texture → motion → in context; detail from rules, not hand-placed shapes | designer |
| AP-7 | Checks | code gates that fail loudly, plus explicit looks (the subject, every view, in context) | code and designer |
| AP-8 | Review | a fresh agent judges over- or underdone against the references, pairwise | independent reviewer |
| AP-9 | Landed | per take: yes, partly or no, and why; a miss is fixed or named as the next step | designer |
| AP-10 | Present | an owner page: pictures first, references beside the work, little text, no logs, questions in the page | owner judges by looking |
| AP-11 | Record | picks, landed takes and lessons go into the medium's doc; superseded iterations are archived, not shown | designer |

AP-1 and AP-4 are skipped only when the brief already fixes them (a settled cast, a settled language). Everything else
runs every time, at whatever size the job is: a single prop gets a short board and three thumbnails, not none.

## Roles

- **Designer:** whoever draws or builds (me, or a drafting agent). Looks at every reference, writes the takes, picks,
  records what landed. Takes are never delegated to the agent that fetched the images.
- **Fetcher:** may gather references in parallel; reports what is in each image (shapes, light, values, scale,
  licence), never takes.
- **Reviewer:** a fresh agent with the references and the renders, not the designer's reasoning. Says what is over- or
  underdone and what fits the references; does not rebuild.
- **Owner:** decides by looking and listening. Asked pairwise ("which reads better"), not for scores.

## Instances

Each medium has a document that maps the loop onto its tools and keeps its own lessons:

- 3D characters and sets for the Void: [`docs/void-art-pipeline.md`](../void-art-pipeline.md) (cards, thumbnails,
  procedural build, rig, screen print, environments, viewer checks).
- Sound: [`docs/sound-direction.md`](../sound-direction.md) (what each place sounds like and why; read first),
  [`docs/sound.md`](../sound.md) (the language) and [`docs/sound-derivation.md`](../sound-derivation.md) (real
  recordings, chip copies, the harsh gate); the round 11 SFX lab showed directions, master references and per-prop
  options on one page.
- 2D world art (set pieces, props, critters): the style rules in [`docs/art-style.md`](../art-style.md) are the
  constraints for AP-0; the set-piece spike in `.lavish/fidelity/` (local, gitignored) prototypes AP-6 as a ramp-shaded
  renderer with one scene file per layer, a build that inlines each board, and `tools/check.mjs`, which fails on missing
  steps (board, takes, landed, thumbnails, passes, palette, motion, cost). Its first round (2026-12-20) drafted
  Application, Libraries, Kernel, Firmware and Ring −3 with five parallel agents.
  The pinned re-draft of the 2D world (`pins/world-redraft-void-process.md`) is this loop applied to v4.

## Running it with agents

Parallel drafting agents get a brief built from [brief.md](brief.md): one agent per subject (a layer, a character, a
direction), each with its own files so none edits another's. A coordinator (me) owns shared code and the final page,
looks at every render before the owner does, and runs the checks. Breadth beats long iteration: two or three passes per
draft, then the owner's pick drives the next round.
