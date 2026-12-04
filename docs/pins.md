# Pins

A pin is something the owner wants to come back to: deferred work, or a watch-out. "Pin this" is the owner's
shorthand; Claude decides what it becomes and says so in one line ("pinned as work, wakes after achievements:
`pins/past-run-cards.md`") so the owner can correct it.

## What "pin this" turns into

| What was said | Where it goes |
|---|---|
| A rule that is now settled ("the site stays static") | the doc for that area (map in `CLAUDE.md`); not a pin |
| A brainstorm or design in progress (lore, names, options) | its own design doc; a pin may point at it |
| Work for later, or a thing to watch for | `pins/<slug>.md` |

A pin is short: the owner's words, a paragraph of context, links. Anything longer belongs in a doc the pin links to.

## The file

`pins/<slug>.md`, the slug in kebab-case. A header of `key: value` lines between `---` lines, then the body.

```
---
kind: work            # work (something to build or decide) | watch (a risk to keep in mind)
pinned: 2026-11-27    # when the owner pinned it
reviewed: 2026-12-03  # when the owner last looked at it and kept it; starts equal to pinned
size: session         # minutes | hour | session | sweeping (downstream of much else)
wake: pin:achievements
---
# Past runs as tape cartridges

> owner, 2026-11-28: "…the owner's words, verbatim…"

What it is, what is known, what it depends on. Links: source session, docs, code.
```

**`wake`** says when the pin is ready to be picked up. Leave it out if it is ready now.

- `pin:<slug>`: when that pin is resolved. The test fails if `<slug>` does not exist, so resolving a pin means
  rewriting each pin that waits on it to `woke: <date> <why>`.
- `YYYY-MM-DD`: on that date (a tickler).
- `when: <condition>`: a condition no script can check ("a second machine is being drawn"). An agent working in that
  area reads these first: `grep -l "when:" pins/*.md`.
- `woke: <date> <why>`: it has woken and is waiting for the owner or for an agent to pick it up.

## The status line

The status line (line 1, beside the session's working/idle time, `~/.claude/bin/statusline.py`) shows the pins of
whichever project the session is in, if it has a `pins/` folder:

`📌 2 woke · 5 >1w · stale 41d 33d`

- **woke**: pins whose `wake` has fired (a date passed, a `woke:` line, or a `pin:` naming a pin that is gone).
- **>1w**: pins not reviewed in over a week.
- **stale**: how long since review, for each pin not reviewed in 30 days, oldest first.

## Lifecycle

- **Pick up:** do the work; the commit that finishes it deletes the pin (git keeps it) and wakes anything waiting on
  it.
- **Review:** the owner keeps it, so `reviewed` moves to today; or re-wakes it (a new `wake`).
- **Drop:** the default for a stale pin. Delete the file; the commit message says why. A drop the owner might be
  asked about again goes in the relevant doc's "Rejected before" line.
- **Becomes a rule:** the rule goes to its doc, the pin is deleted.
