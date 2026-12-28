# The Void as an anthology: working notes

First-iteration ideas (2026-12-26), all open to change. The settled spec is `docs/void.md`; nothing here replaces it yet.

## The owner's direction

- Chapters, each a massive set piece (the black hole), made of self-contained episodes (its islands) with three or four
  puzzles that solve a mystery or move things forward. You move around in and interact with the 3D space.
- Episodes unlock each other as a graph, with several paths to the same one. Chapters can be played in any order and are only
  broadly linked, by small references.
- "You can't ever lock yourself out of an episode in a chapter" (a change being considered).
- "Naming things" is "not a rule, but a broad, more abstract direction": the text prompt recurs near a similar place on
  screen, "other than for certain sequences, say, a lock code".
- "I generally want every chapter to have 1-2 points where a player might genuinely learn something, baked into the story
  or maybe in a side note lore piece."
- Fixed viewpoints: "broadly so, but I want to iterate"; more detail to come.
- Influences: S.P.L.I.T., TIS-100, early-internet to 2000s interactive fiction (its storytelling and structure, not a text
  game), A Dark Room.
- No first build yet: "I still want to iterate and refine/think on things".
- Still sketching (2026-12-28): "not yet, I still want to stay in sketching/planning". Asked for: "bite/"byte" sized puzzle games
  with small self-contained, maybe partially procedurally generated levels", since Shadows of Doubt is "far too sprawling and
  complex for our 10-20 minute episodes".
- The old games they remember were "mainly word based", downloaded and opened in a player app. The app with the castle icon is
  [Fabularium](https://github.com/tccowper/fabularium) (icon compared by eye), so: text adventures you type into.

**The Frozen Machine** (one chapter idea): noir investigations. You are a detective inside the machine; everything has stopped
and only you remain. Backtraces and debugging, simulated and with hints, lead to a secret freezer and some kind of boss.
Eight or nine episodes, a few characters marked in the UI, catch-up notes.

## Claude's suggestions, to argue with

- **The twist:** you are the task that wouldn't freeze, so the machine is stuck half-asleep because of you. The real freezer
  works this way: a freezable kernel thread that never yields makes the whole suspend fail
  ([kernel docs](https://docs.kernel.org/7.1/power/freezing-of-tasks.html)). Owner: "perhaps".
- **The backtrace is the map:** each stack frame is a frozen scene, and going up leads to whoever called it.
- **Unlock by what the player knows**, not by which episodes are finished. Catch-up notes come from the same list.
- **The prompt asks for nouns, never commands:** "Name what stopped it."
- **A learning moment is the solution itself:** the player works out the mechanism, then a side note gives its real name.

## What interactive fiction offers

Quotes were checked against their sources by a research agent; none of the works was played. Lengths are IFDB votes, often few.

| Work | Length | Worth taking |
|---|---|---|
| [Spider and Web](https://iplayif.com/?story=https%3A%2F%2Fifarchive.org%2Fif-archive%2Fgames%2Fzcode%2FTangle.z5) (Plotkin, 1998) | 4.5 h | You retell events to an interrogator; a wrong move is a lie he catches, and you tell it again |
| [Suveh Nux](https://iplayif.com/?story=https%3A%2F%2Fifarchive.org%2Fif-archive%2Fgames%2Fzcode%2Fsuvehnux.z5) (Fisher, 2007) | 2 h | One room and one small consistent language: an episode-sized puzzle |
| [Photopia](https://iplayif.com/?story=https%3A%2F%2Fifarchive.org%2Fif-archive%2Fgames%2Fzcode%2Fphotopia.z5) (Cadre, 1998) | 1 h | Scenes out of order that the player puts together |
| [Toby's Nose](https://ifdb.org/viewgame?id=xf5y04yekcrqtnc) (Groover, 2015) | 2 h | One room; examining one thing opens another place |
| [Slouching Towards Bedlam](https://ifdb.org/viewgame?id=032krqe6bjn5au78) (Foster and Ravipinto, 2003) | 1.75 h | Undo and restore have a reason in the story |
| [Babel](https://iplayif.com/?story=https%3A%2F%2Fifarchive.org%2Fif-archive%2Fgames%2Ftads%2FBabel31.gam) (Finley, 1997) | 3.75 h | A dead station replays its past; also a warning, since a critic found the flashbacks passive |

- **No lockouts has a name:** "Merciful: cannot get stuck". Loop games stay merciful "by wrapping all failures in a diegetic
  storyline", and "You only ever gain skills, not lose them"
  ([Plotkin](https://eblong.com/zarf/essays/cruelty-revisited.html)). It prevents dead ends, not being stumped: that needs
  hints or a second route.
- **An open prompt promises too much:** "the command prompt is a lie. It tells the player 'type something, and I'll understand
  you.' Which it won't." ([Short](https://emshort.blog/2010/06/07/so-do-we-need-this-parser-thing-anyway/))
- **Useful knowledge** is "useful more than once and/or far away from the site where it's gained"
  ([Dias, quoted by Weizenbaum](https://nex-3.com/blog/metroidbrainia/)).
- **Structure:** branches that "regularly rejoin"
  ([Ashwell](https://heterogenoustasks.wordpress.com/2015/01/26/standard-patterns-in-choice-based-games/)), or facts found in any
  order that together open one scene
  ([Short](https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/)).
- **Experts may know an answer early.** Reward it, or ask about this machine rather than general knowledge.

## What A Dark Room offers

From its source and its [authors' commentary draft](https://s3.us-east-2.amazonaws.com/amirrajan-public/design-process.pdf).

- It opens on one button, "light fire", and the interface grows with the story. Places are renamed as they change: "A Silent
  Forest" becomes "A Raucous Village".
- Story comes as one-line consequences: "a small group arrives, all dust and bones."
- Each reveal overturns what you thought the world was; the last is about who you are.
- An early version could stall when the fire died, so a character now tends it: a helper as the safety net.
- Its cooldowns, grinding and random losses fill hours, and would not suit short episodes.

## Bite-sized mysteries

Researched 2026-12-28 by two agents who read pages and played nothing. Times are what the linked pages report.

**Handmade**

| Work | One unit | Worth taking |
|---|---|---|
| [Julia Evans' debugging mysteries](https://jvns.ca/blog/2021/04/16/notes-on-debugging-puzzles/) | about 5 min | A mystery inside a computer. Findings collect in a "What you know" list; an epilogue says how likely the bug is in real life |
| [SQL Murder Mystery](https://github.com/NUKnightLab/sql-mysteries) | not published | You lost the crime report. Two witnesses' half-clues make one name; typing it brings "But wait, there's more..." About 150 words of story |
| [The Command Line Murders](https://github.com/veltman/clmystery) | [20 min](https://sadservers.com/scenario/command-line-murders) | Three real clues in a pile of noise; hints follow the order of the solution |
| [Golden Idol](https://www.gamedeveloper.com/design/case-of-the-golden-idol) | roughly 20-40 min (inferred) | One or two screens a case. The designers list what the player must realise, in order (a "thought path") |
| [Cube Escape: The Lake](https://www.hardcoregaming101.net/cube-escape-the-lake/) | 10-15 min | A code from one episode opens another ending elsewhere. Also a warning: a critic found it thin and abrupt |
| [MicroMacro](https://icv2.com/articles/reviews/view/47052/review-micromacro-crime-city-board-game) | 15-45 min | Sixteen cases share one big map |
| [The Operator](https://mssv.net/2024/11/12/the-operator) | 3.5 h in all | You call your supervisor for hints; wrong answers cost nothing |

**Generated**

| Work | What is generated | Worth taking |
|---|---|---|
| [Murdle](https://www.hey.gg/blog/murdle) | Who had what, and true clues; checked for one solution | The last clue never repeats what another gave away |
| [murder-mystery-game](https://github.com/KRISH123no/murder-mystery-game) | Truth first, then statements, then the fewest clues needed | A solver that reasons like a player |
| [Shadows of Doubt](https://www.pcgamer.com/games/sim/shadows-of-doubt-review/) | City, people, murders | Evidence as the trace of something that really happened. It repeats itself, and some side jobs couldn't be solved |
| [Noir Syndrome](https://theartsdesk.com/gaming/noir-syndrome) | The killer and where clues lie | The warning: clues scattered "with no real logic" |
| [Space Dust](https://www.kmjn.org/publications/Puzzle_CIG12.pdf) | One puzzle, built backwards from its goal | A variable puzzle in a fixed story slot |

Common thread: generated evidence can hold up; generated motives, prose and places are where critics saw the seams.

### Claude's ideas from this, to argue with

- **An episode's shape:** something is missing; two short trails, open in any order; they meet in one name you type; one twist
  using the same skill; a side note gives the mechanism's real name.
- **A first budget (guess, from two or three games):** 1-2 places, 4-6 clues, 3 puzzles and a final name, 400-800 words. Walking in
  3D is not counted, so expect less.
- **Handmade story, dealt evidence:** at most one puzzle per episode varies (who waits on whom, log times, a door code), from a
  small set made and solved beforehand, picked by hand. The mechanism, scene, characters and reveal stay fixed.
- **Teach once, then test:** the first case teaches the mechanism; an optional second one has a new culprit.
- **One place, many cases:** a chapter's set piece is reused by its episodes, changed each time, instead of an island each.
- **"What you know" is the catch-up note**, and the same list decides what opens next. A character gives the hints.

### Case sketches for the Frozen Machine

The Quiet One, Nobody Came for the Body and The Wrong Man have a source found by search; the other three are from memory. Check
each in full before use.

- **The Circle:** everyone is waiting for somebody. Follow who holds what until it loops. *Deadlock.*
- **Nobody Came for the Body:** a process finished long ago but is still on the books. Name the one who never collected it.
  *Zombie process* ([pidfd_open](https://man7.org/linux/man-pages/man2/pidfd_open.2.html)).
- **Two Clocks:** the log says the reply came before the question. Order events by who heard from whom. *Clock skew; happened-before.*
- **The Wrong Man:** the order to kill named a number, and the number had a new owner. *PID reuse* (same page).
- **The Biggest Appetite:** the system killed the largest one in the room, but who had been eating the memory? *Out-of-memory killer.*
- **The Quiet One:** the most important task waits on the least important, which never gets a turn. *Priority inversion, as on
  [Mars Pathfinder](https://www.cs.cornell.edu/courses/cs614/1999sp/papers/pathfinder2.html) in 1997.*

## Open

Viewpoints and movement; what "boss" means with nothing to lose; how the prompt looks in 3D; what the black hole and other
chapters are about; how hints are given.
