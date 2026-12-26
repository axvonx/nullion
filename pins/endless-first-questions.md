---
kind: work
pinned: 2026-12-25
reviewed: 2026-12-25
size: session
---
# Endless loads its first questions, the rest during play

> owner, 2026-12-25, asked whether Endless should stop loading every question before it starts: "yes: load the first
> questions, the rest while playing"

Entering Endless loads and indexes every category (about 760 files, 3.3 MB as sent) before a run can start: about 5 s on a
computer over 4G, 10 to 15 s on a phone four times slower (headless Chrome, 2026-12-25; not a real phone). Skip loading can only come
after that. Its own piece of work, after the loading screen (`docs/loading.md`).

Watch for: the run's order of questions must not depend on what has arrived; a question whose words are late needs an answer
of its own (wait, or draw another); GitHub Pages answers bursts with 503s (`src/data/chunk-load.ts`). Afterwards look at the
time left again (`src/loading/progress.ts`): it reads several seconds low on a slow phone's way in.
