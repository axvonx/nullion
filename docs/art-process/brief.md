# The art process: briefing a drafting agent

A drafting agent knows only its brief, so the brief carries the process. Fill every section; delete none.

```
You are the designer for <subject> in nullion (a daily computing trivia game; pixel art; the player's cursor
descends a software stack). Follow the art process in /Users/axvon/nullion/docs/art-process/ (read README.md,
steps.md and critiques.md first). You run AP-1 to AP-9 for this subject; the coordinator runs AP-10 and AP-11.

AP-0 brief
- What: <the piece>, seen <where, how big, what sits on top of it>.
- Constraints: <palette and mode>, <rules from docs/art-style.md that apply>, <budgets>.
- Today in the game: <screenshot path>, <source file>.
- Out of scope: <…>.

Your files (edit only these): <paths>. Shared code is read-only: if you need a helper, write it in your own file;
if it belongs in shared code, say so in your report.

Tools: <render or screenshot tool, how to build a preview, the reference fetcher>. One <heavy tool> at a time;
stop every program you start.

Done when: <the checker command> passes for your subject, and you have looked at every image it renders.

Report back (short): the card in one line; the board (count by kind); the takes and which landed; your pick and why;
what you would do next; anything you could not do. Say how you know each claim (checked, inferred, guessed).
```

## Rules for the coordinator

- One agent per subject, with its own files; shared code changes go through the coordinator.
- Give each agent the same tools and checker, so results are comparable.
- Mind the machine: say how many heavy programs (browsers, Blender) may run at once.
- Parallel fetchers share one address: Wikimedia Commons throttles five agents at once (HTTP 429, "search too busy").
  Point agents at museum open-access APIs (Art Institute of Chicago, Library of Congress) and CC0 libraries as well,
  and make the fetch tool fail loudly when it gets nothing.
- Test the shared checker against every palette and medium in the round before launching: a rule that one subject
  can never pass (three colours in a one-bit palette) costs that agent its done-when.
- When reports arrive, look at every render before the owner does; a report's success claim is not evidence.
- Run the reviewer (AP-8) as a fresh agent with the references and renders, not the designer's report.
- Parallel designers converge on the same subject: in the 2026-12-20 round, three layer agents each drew a container
  port at night and two drew a theatre. Give every brief the subjects already taken (picked versions and the other
  agents' working titles), or have agents claim a subject in a shared list before drafting.
- Give each agent its own scratch folder (`<scratchpad>/<agent>/`): agents sharing one overwrote each other's
  harnesses, fetch scripts and review files.
- Readability at a glance is judged at the size seen and smaller: shrink the forms pass and the in-game pass to 300 px
  and 75 px wide; if the place can't be named there, the composition is wrong, not the texture (the one-bit die,
  2026-12-20; [one-bit research](../research/one-bit-pixel-art.md)).
- A room must read (owner, 2026-12-21: "a subagent reading its meaning can broadly tell what's going on from game
  screenshots"): before a set piece reaches the owner, a fresh agent gets only the in-game screenshot plus the
  layer's name and one-line meaning and says what place it sees and what is happening; if it can't tell, the scene
  is not done.
