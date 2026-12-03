---
description: Explain nullion's status line (the category-build lines under the Claude Code prompt)
---
Reply with exactly this legend (no other text, no tool calls):

**Line 1.** Left: where you are (path, branch, git counts). Middle: the session (working + this turn's time and where it went, or idle + how long the last turn took). Right: model and effort, context left, 󰘕 compactions, cost.

**Line 2: what's moving** (only when something is). ✓ the current batch's finished count (`11/21`: builds whose report finished since the batch began; each new `bank:build` batch resets it, and it clears itself an hour after the whole batch is finished), the running count, then each running build: spinner, its **short name as a progress bar** (letters turn bold green and underlined from the left by expected time; each stage weighs its median duration), the current stage in 4 letters (`plan harv filt comp escl merg alia rcll link prec srch rept`) and the time since the build started; then ✓ builds finished in the last hour; `+N` for the rest; how long since anything changed.

**Line 3: what needs you** (only when something does). ✗ failed and ⏸ paused counts, then each failed draft with its stage and why (a gate's value like `78%`, `thin` for too few candidates, else the error's type; a refused rerun is looked past to the real failure), then paused ones (the process died or was interrupted) with how long ago.

**Last line: background jobs** (only while one runs). The count, then each of this session's background shells: spinner, its name, its stage if it reports one, and the time since it started. A job that knows its total (it writes `~/.claude/job-status/<pid>.json`) fills its name green from the left; one that does not shows name and clock only, never an estimate. A job whose process has died is dropped; `+N more` when they do not fit. Category builds are never here: `.claude/statusline-claims` leaves them to line 2.

A failure stays on line 3 until it is fixed (a state, not a time window, the same in every session). Short names: hand-picked in `.claude/statusline-project` (SHORT), else generic words dropped and long ones turned to initials. Refresh every 2 s; every timer is computed from recorded start times.
