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

## Open

Viewpoints and movement; what "boss" means with nothing to lose; how the prompt looks in 3D; what the black hole and other
chapters are about; how hints are given.
