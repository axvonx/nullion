# Field Manual style guide

The Field Manual is a cabinet of Unix-style manual pages (docs/field-manual.md). Each entry is one page:
name, also called, description, In real life with its link, Takes after, Bugs, See also. This guide says how to write those pages.
Every number below is a constant in `src/game/manual-style.ts`, and `styleProblems()` enforces the mechanical rules.
Change a limit in the code and here together.

Status (2026-12-28): 563 of the 620 pages of what stands in the 3D rooms follow the naming rules of §3 (`design/critter-names/batch-*.json`, written in by its `apply.py`); the others keep their words until their turn.

## 1. Voice

- **Dry, precise, man-page register.** Short declarative sentences. The subject is the thing, not the reader.
- **Computing-literate, readable by a casual player.** Name the real concept once, plainly. Do not assume the
  reader knows what SMM or a VMCS is; the sentence should make it clear anyway.
- **Humour lives in BUGS. Facts live in DESCRIPTION.** BUGS is where the joke goes; DESCRIPTION stays straight, even
  when the thing is a cartoon.
- **Third person, present tense.** "Glides", "holds", "counts". Never "you".
- **Understatement over exclamation.** The page never shouts. No exclamation marks, no emoji, no hype words.

## 2. Anatomy and limits

| Section | Field | Job | Limit (constant) |
|---|---|---|---|
| Name | `name` | What it is called (§3) | ≤ 16 characters (`NEW_NAME_MAX`), ≤ 2 words (`NEW_NAME_MAX_WORDS`) |
| Also called | `also` | What it was called before; optional | one line |
| The corner | `term` | The real term of computing; optional | one line |
| Description | `blurb` | What the thing is and does, in the world | exactly 1 sentence, ≤ 140 characters (`BLURB_MAX`) |
| In real life | `note` | The real computing fact | exactly 1 sentence, ≤ 160 characters (`NOTE_MAX`) |
| (its link) | `link` | One page on the real thing (§3) | https, checked by hand |
| Takes after | `takes` | What it was borrowed from, with a page on that; optional (§3) | one line, https |
| Bugs | `bugs` | One dry line | exactly 1 sentence, ≤ 110 characters (`BUGS_MAX`); optional (§8) |
| See also | `seeAlso` | Other entries to read next, shown by name | 0–3 existing ids (`SEE_ALSO_MAX`), never itself, no repeats |
| (not shown) | `sightings[].detailNote` | How it looks in one layer; off the page since 2026-12-28, write no new ones | ≤ 90 characters (`DETAIL_NOTE_MAX`), one line |

- **Every sentence ends with a full stop.** Do not use abbreviations with stops ("e.g.", "i.e.", "etc."). They break
  the sentence count. Write "for example" and "and so on".
- **BUGS is one sentence on one line.** No line breaks anywhere in any field.
- **Rarity never appears in prose.** No percentages and no tier words (common, uncommon, rare, mythic). The manual
  shows the measured share itself. Do not write "rare" to hint at it.
- **Reach is not rarity.** Do not write about how deep a thing is found as a chance. Say where it lives.

## 3. Names

The naming rules of 2026-12-28 (owner: today's names were "often verbose and immemorable"). Stop at the first that fits:

1. **It already has a name from folklore or history:** keep it, bare. Leshy, Cerberus, Kitsune.
2. **The real term is already a picture:** use it. Hot Potato, Thundering Herd, Heisenbug.
3. **Blend what is seen with what it does,** if that works said aloud. Advert-eyes, Hangsnail, Haltingale.
4. **Else a given name, or two short plain words.** Marco, Near Miss.

Then, for every name:

- **One or two words, at most 16 characters** (`NEW_NAME_MAX`, `NEW_NAME_MAX_WORDS`), about five syllables. Only a real term or the
  owner's own pick may run longer; those are listed with their reason in `LONG_NAMES`.
- **No leading "The".**
- **A hyphen only where the joke would be missed without it.** Advert-eyes, but Mergehog.
- **An acronym hidden in a name keeps its capitals,** so that it is obvious (owner). NATasha, JITtermoth.
- **An Error's name may be broken.** Chame/leon.
- **No two names in the catalog share an animal or an opening word.**
- **A prop follows the same rules, but takes a thing's name, not a person's.**
- Names are unique, ignoring case, with no filler words (`NAME_FILLER`; only checked for names from before the recipe) and no dash clause.

What goes with a name:

- **`also`** is what it was called before, without "The". The page says it as running text, "also called the drawer ghost", whatever
  its capitals here (`oldName`: a word like ELOOP or NaN, or one with a digit, stays as written), and search finds it. Leave it out
  where the name is as good as unchanged.
- **`term`** is the real term of computing, for the page's corner: "NAT", "OOM killer". Leave it out where the name is the term, or there is none.
- **`id`** is a lowercase hyphenated slug, at most 40 characters, unique. Saves are keyed by it: a new name never changes it.
- **`manTag`** stays in the files (`tag: BASE`, uppercase words joined by hyphens, at most 14 characters, unique) but is no longer shown,
  only searched. A suffix is accepted only when it equals the home chapter's number.

Pages from before the rules, which have none of the new fields, keep their names (at most 40 characters and four words) until they are renamed.

### Links and "Takes after"

- **The link under the note** is one page on the real thing, read before it is put in. A web search only where no good page exists. Its label
  is the page's title and whose it is: "NaN, Wikipedia".
- **"Takes after"** says what the thing was borrowed from, in folklore, a book, a game or nature, in one sentence, with a page on that. Only where there
  is a real source; most pages have none.
- Links are https. `npm run manual:links` asks each whether it still answers; it needs the network, so it is not in `npm test`.

## 4. The real-computing ground

- Every entry's `note` states **one true, checkable fact about the computing concept the thing stands for.** It is
  the only place the page teaches. A reader who looks the fact up should find it.
- A fact is checkable when a manual, a spec, a textbook or the kernel source says it. Prefer the general mechanism
  ("a tracing collector marks everything reachable from the roots") over a number, a version or a product name.
- **Do not invent technical claims.** No made-up registers, instructions, timings, sizes or CVE-style details. If
  you cannot state the fact without guessing, pick a different fact or a different thing.
- Metaphors go in `blurb`, where they belong. A metaphor in `note` ("a friendly picture of...") is not a fact.
- Keep the fact true at the level the page states it. "Ring −2 freezes the OS while SMM runs" is fine. A precise
  claim about one vendor's firmware is not.

## 5. Things to avoid

- **Marketing tone:** amazing, awesome, epic, ultimate, legendary, incredible, insane, crazy, super, mega, cool,
  fun, wow, magical. Also "unlock", "discover", "collect", "don't miss".
- **Exclamation marks and emoji.** Neither, anywhere.
- **Second person.** No "you", "your", "yours", "yourself". The reader is not in the page. (One name does it, by the owner's pick: Contain Yourself, listed in `LONG_NAMES`.)
- **Restating the name.** The blurb must not re-say the name ("A sky sprite glides..."). The note may
  name the concept it stands for ("a watchdog timer"), because that is the fact.
- **Filler and articles** in NAME (see section 3).
- **Rarity words or percentages** in any prose field.
- **Stacked clauses.** One sentence, one idea. If a blurb needs a semicolon and a dash, cut one.
- **A joke in DESCRIPTION.** Move it to BUGS.
- **Gossip about other entries.** SEE ALSO does that job.

## 6. Worked examples

These rewrite placeholder entries, under the names they had in 2026-11. Each "before" fails the checker for the reason shown.

**Heap Hopper** (`crit-helper`), a critter.

- Before: note `"A friendly metaphor for tracing garbage-collector workers hopping across live heap references."`
  This is a metaphor, not a fact, and it does not say what a collector does.
- After:
  - blurb: `"Never flies; it hops from one live allocation to the next."`
  - note: `"A tracing garbage collector marks every object reachable from the roots, then frees the rest."`
  - bugs: `"Hops over the one object it was meant to keep, and calls that a feature."`

**Small Ben** (`small-ben`), a multi-layer prop.

- Before: `manTag: "SMALL-BEN(2)"` on an Application entry. The checker refuses the suffix because the home chapter
  is 1, and the manual would ignore it anyway. The blurb says "follows you", which is second person.
- After:
  - manTag: `"SMALL-BEN"`
  - blurb: `"A stubborn wall clock that keeps time on every layer and stops only in System Management Mode."`
  - note: `"Computers keep wall-clock time in a real-time clock chip, so the time survives a power cut."`
  - bugs: `"Runs four minutes fast and has never once admitted it."`

**Recycle Goblin** (`trash-bin`), a prop.

- Before: blurb `"Politely holds onto deleted files until you finally click Empty — and immediately regret it."`
  It addresses the reader and joins two clauses with a dash.
- After:
  - blurb: `"Holds onto deleted files until someone empties it, then regrets it at once."`
  - note: `"Deleting a file usually only unlinks its directory entry until the space is overwritten."` (the
    placeholder's note was already a fact; keep it)
  - bugs: `"Has no memory of why anyone wanted the files back in the first place."`

## 7. What the checker covers and what a reviewer covers

The checker (`styleProblems`) catches: id, name and tag shape, uniqueness and lengths; filler and articles in names; for a page with any of the
new fields, the shorter name, no leading "The", and https links; one-sentence fields and their full stops; abbreviations with stops; emoji, exclamation marks,
second person, marketing words, rarity words and percentages; a blurb that restates the name;
SEE ALSO references; sighting order, layer names and the critter and prop field rules.

The checker cannot catch: whether a note's fact is true; whether a blurb is dry enough; whether a BUGS line is
funny; whether a name works said aloud, or shares an animal or an opening word with another; whether a link's page says what the note says. A reviewer does those, and the
entry is not done until one has read the fact against a source.

## 8. Decisions (owner, 2026-11-27)

1. **BUGS is optional.** Write one when there's a good line; never pad (`BUGS_REQUIRED = false`).
2. ~~The NAME line prints `tag — Name`.~~ The tag is no longer shown (owner, 2026-12-28).
3. **No new rumours** (owner, 2026-12-28). The ones there are stay for the flat cabinet (no WebGL): one line of at most
   `RUMOUR_MAX` characters, no "!". An entry without one shows a bare blank page there.
4. **No source field.** A checkable fact needs no citation unless it's very specific: "the first computer bug was a
   moth" is fine unsourced; an exact cycle count or a CVE number should name where it comes from in the note itself.
5. **DESCRIPTION stays two fields**: `blurb` (in-world) and `note` (the fact).
6. **Names (owner, 2026-12-28):** no leading "The", and a pun is welcome where it works said aloud (§3).
