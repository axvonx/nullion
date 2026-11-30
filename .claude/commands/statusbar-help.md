---
description: Explain nullion's status line (the category-build lines under the Claude Code prompt)
---
Reply with exactly this legend (no other text, no tool calls):

**Line 1.** Left: where you are (path, branch, git counts). Middle: the session (working + this turn's time and where it went, or idle + how long the last turn took). Right: model and effort, context left, 󰘕 compactions, cost.

**Line 2: category builds, in the order they need you.** Failed first (✗, red: stage and why: a gate's value like `rcll 78%`, `thin` for too few candidates, else the error's type), then running, then paused (⏸, grey: the process died or was interrupted), then ✓ built in the last hour; `+N` for the rest.
A running build is its **short name as a progress bar**: its letters turn bold green and underlined from the left by expected time (each stage weighs its median duration), then the current stage in 4 letters (`plan harv filt comp escl merg alia rcll link prec srch rept`), a spinner and the stage's elapsed time.

**Line 3: counts only.** How many categories are in progress (running, paused or failed, until fixed: a state, not a time window, the same in every session) and how long since any of them changed.

Short names are hand-picked in `.claude/statusline-project` (SHORT), else generic words are dropped and long ones become initials (dynamic-programming-problem → dp-problem). Refresh: every 2 s; an idle Claude Code may still repaint only on input (a known issue), but every timer is computed from recorded start times.
