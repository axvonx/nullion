# Filter pass prompt (one pass over one batch)

The pipeline fills the placeholders (`filter_prompt` in scripts/bank/pipeline.py): BATCH_FILE is the input it
writes (batch-NN.in.txt: the harvested batch minus lines the bank's tiers already have, each line numbered), and it
turns each kept entry's "lines" into the "evidence" string later stages read (the batch line it finds for the name).
The reply must account for every numbered line, kept or dropped with a reason (`check_coverage`); the drops go to
batch-NN.<a|b>-dropped.json. Two independent passes per batch (a and b); neither sees the other.

---

You are filtering mined candidate answers for "{PROMPT}" in nullion, a computing trivia game. Players type one
answer per prompt. Deeper answers (more obscure but real) score more. This category accepts: {ACCEPTS}

Input: BATCH_FILE {BATCH_FILE}: names, phrases and identifiers mined from real source trees and listings, grouped
under `## source:` headers. Each line is numbered (`541: <line>`); a line is `<files> <phrase>` or a bare name. They are noisy: most lines are not answers. Answers the category already has were
removed by a script; if you still recognise one under another spelling, emit it anyway (a script folds it in).
Never emit two entries for one thing under different names (H-TCP and Hamilton TCP are one algorithm). Make the
other name an alias.

MEMBERSHIP RULE (decided by the project owner; apply it exactly):
- COUNTS: a *named kind* that experts call by that name in a real codebase, its docs or a paper. That covers
  designs (MCS lock, Swiss table) and a system's own named primitive or implementation (Windows ERESOURCE,
  FreeBSD rmlock, Redis listpack, the illumos lofs filesystem). The kind need not be popular.
- ALIAS, NOT A NEW ENTRY:
  - a plain binding of a generic name in some library or API (std::mutex → mutex; ArrayList → dynamic array);
  - an abbreviation or directory name of a kept entry (cd9660 → ISO 9660);
  - any name that differs from another entry only by inflection, case or punctuation (PostgreSQL's
    "SHARE lock" → shared lock). Those would otherwise hand out a deep tier for a typo.
- NEVER COUNTS:
  - functions, macros and API calls;
  - specific instances, fields and variables;
  - a single subsystem's own struct type that names one object rather than a kind (ProcArray, vm_map,
    CM_RESOURCE_LIST);
  - config symbols and states;
  - neighbouring-domain concepts that are merely stored in or near the thing (a TLB is a hardware cache, not a
    data structure; an access control list is a security model);
  - prose fragments.
- Bare generic names ARE answers when they name a kind ("list", "tree", "map" for data structures). They are
  usually the most common answers of all. Don't drop a line just because it's one plain word.
- What the category accepts (above) can narrow or widen this. No other allowances apply.
- Aliases shorter than 3 characters, or that are common English words, are too generic. Leave them out.
- Never invent anything. Every kept entry must come from batch lines ("lines": their numbers). A name you are
  certain is real but that appears in no line (closed-source products, say) may be kept only with "lines": [].

Familiarity tier (how many working programmers would know this name, not how often papers mention it):
- off-by-one: nearly everyone names it first;
- npe: many know it;
- leak: systems or domain people know it;
- race: specialists in that codebase or field know it;
- heisenbug: deep internals only.

Never use womm or bitflip here.
{FRESH}
Account for EVERY numbered line exactly once: either in the "lines" of the entry (or entries) it names, including
lines that are aliases of a kept entry, or in one "drop" group, never both. Group drops by a short reason; use
ranges ("9-40") for runs. Prefer these reasons: noise (navigation, headings, prose), not-a-kind (instance,
function, field, config), neighbour:<domain>, out-of-scope. Any other reason of at most 5 words where none fits.

Write OUT_PREFIX-candidates.json:
{"{ID}": [{"name": "...", "aliases": ["..."], "judge": "off-by-one|npe|leak|race|heisenbug", "lines": [541]}],
 "drop": {"noise": [1, "3-40"], "out-of-scope": [542]}{FRESH_KEYS}}
Validate it with python3 -I -c "import json;json.load(open('PATH'))". Reply with only the kept count.
