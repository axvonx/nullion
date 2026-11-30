---
description: Explain nullion's status line (the category-build lines under the Claude Code prompt)
---
Reply with exactly this legend (no other text, no tool calls):

**Line 2: builds.** Running builds first, then the rest of the last hour; `+N` when more don't fit. Each one:
- its **short name as a progress bar**: its letters turn bold green and underlined from the left as the build advances (the rest stays grey). Progress is expected time (each stage weighs its median duration over all past builds), not a stage count, so it moves steadily.
- the **current stage** in 4 letters: `plan` `harv`est `filt`er `comp`are `escl`ate `merg`e `alia`ses `rcll` recall `link`s `prec`ision `srch` search `rept` report, coloured by state: **bold yellow** running, **yellow** stopped at a quality gate, **red** failed, **grey** stale (no change for 30 min: its process died).
- a **status icon** and, while running, the stage's **elapsed time**. A finished build shows ✓ and a fully green, underlined name.

**Line 3: totals for the last 12 hours.** running, gate, failed, stale, built, and how long ago anything changed.

Short names are hand-picked in `.claude/statusline-project` (SHORT), else generic words are dropped and long ones become initials (dynamic-programming-problem → dp-problem). The status line refreshes every 2 s (`statusLine.refreshInterval`); an idle Claude Code may still repaint only on input (a known issue), but every timer is computed from the recorded start time, so it is right whenever it repaints.
