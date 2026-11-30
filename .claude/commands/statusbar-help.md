---
description: Explain nullion's status line (the category-build lines under the Claude Code prompt)
---
Reply with exactly this legend (no other text, no tool calls):

**Line 2: builds.** Each category's name, then its pipeline as one letter per stage. Running builds come first, then those touched in the last hour; `+N` when more don't fit.
`P` plan · `H` harvest · `F` filter · `C` compare · `E` escalate · `M` merge · `A` aliases · `R` recall · `L` links · `V` precision (verify) · `S` search · `O` report (output)
Colours: **green** done · **bold yellow** running · **red** failed · **dark yellow** interrupted · **grey** not reached.

**Line 3: totals for the last 12 hours.** running, `gate` (stopped by a quality gate: recall, precision...), `failed` (an error), `stale` (a "running" stage untouched for 30 min: its process died), `built`, then how long ago anything changed.

Source: `.claude/statusline-project` reads `scripts/bank/runs/<id>/state.json`.
