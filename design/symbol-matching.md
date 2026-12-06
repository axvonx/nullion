# Symbol matching: categories whose answers are punctuation (draft, 2026-12-05)

Owner's yes (2026-12-05) to designing this before building. Nothing here is built: it waits until this round's
category builds are done (owner, 2026-12-05); vim-command stays held until then.

## The problem

The matcher's `normalize()` (`src/core/match.ts`) keeps only letters and digits, after spelling out `+ # *`. That suits
almost every category ("Mutex-Lock" = "mutex lock"), but not one whose answers are made of symbols:

- **vim-command** (held): 32 of its 678 answers key as empty (`$ % . / ~ @`), and 24 keys are shared by two answers
  (`:x`/`x`, `D`/`:d`, `a(`/`a<`). The game's `CategoryIndex` throws on both; bankedit now refuses both at write.
- **emoticon** (round 4, held by the prompt vet) has the same issue: `:)`, `:-(`, `<3` and `¯\_(ツ)_/¯` are the answers.
- Later candidates: C operators, regex syntax, shell metacharacters.
- **The bank format cannot hold `|` in a name**, because ` | ` separates aliases: `CTRL-W |` and Vim's `|` were
  renamed to `CTRL-W bar` and `bar`, which is the wrong reveal for a Vim user.

## Proposal

1. **An escaped bar in the bank format.** `\|` in a name is a literal bar: `- CTRL-W \| (auto)`. The game
   (`splitNames` in `src/data/bank-format.ts`) and bankedit's parser split only on an unescaped ` | ` and unescape `\|`;
   `bank/links` and `bank/search` key on the unescaped name (`CTRL-W |`). A bare `|` stays an error. Any category may
   use it; in the default mode it simply drops out of the key like other punctuation.
2. **A per-category match mode, `match: symbols`**, on the id line
   (`id: vim-command · domain: languages-tools · status: draft · match: symbols`). In that mode a key is the answer
   as typed, with only:
   - Unicode compatibility folding and accents dropped, as now;
   - whitespace runs collapsed and trimmed, so `CTRL-W  |` = `CTRL-W |`;
   - **case kept**: in Vim, `D` and `d` are different commands. Whether case counts is a property of the domain, so
     the mode may need a case-sensitive form and a case-insensitive one (emoticons: `:D` vs `:d` matter too, `XD` vs
     `xD` don't). Proposed: `match: symbols` keeps case, `match: symbols-nocase` folds it.
3. **Typos never change a symbol.** In symbols mode the typo budget (`typoBudget`) applies only to edits between
   letters; `CTRL-W \` must not fuzzy-match `CTRL-W |`. Phrasings (dropping "a"/"the", plurals, the prompt's noun)
   are off in symbols mode: `:x` is not `x`.
4. **Notation aliases are the category's data, not the matcher's.** Vim has several notations for one key
   (`CTRL-W`, `^W`, `<C-w>`, `C-w`). The pipeline adds them as aliases (a per-category alias rule in the scope spec)
   instead of the matcher learning Vim. The same goes for emoticon variants (`:-)` and `:)`, which are separate
   answers or aliases as the scope decides).
5. **Checks.** bankedit's `game_key` takes the mode; the parity test (`src/core/normalize-scripts.test.ts`) covers both
   modes; `bank.test.ts`'s "no phrasing lands on a different answer" check runs in each category's own mode.

## What it costs

- A game change, since matching rules change: a **minor** version bump and an Unreleased line (CLAUDE.md, Version).
- About a day: the format escape (game + bankedit + links/search keys), the mode in `CategoryIndex`, tests, then
  vim-command rebuilt from its plan with the escape and its notation aliases.
- Input on phones: symbols need the second keyboard page. That is fine for vim-command (entry 3+) but worth a feel
  check for emoticon at entry 1.

## Open questions (for the owner, when this is picked up)

- ~~Is case kept in Vim's mode?~~ **Decided (owner, 2026-12-05): yes.** `match: symbols` keeps case (`D` and `d` are
  different answers); `match: symbols-nocase` folds it.
- Does emoticon need this at all, or is it a "name the emoticon by meaning" category (wink, shrug)? The prompt vet has
  already held it for a reword.
