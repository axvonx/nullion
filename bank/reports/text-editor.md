# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: text editor, editor.

## text-editor

51 candidates; 45 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Brief ⚠ counts said npe | 0 | 5 | 12 | 0.80 | race | judge (override) | race | — |
| Fresh | 0 | 2 | 7 | 0.80 | heisenbug | judge | heisenbug | — |
| Red | 0 | 1 | 2 | 0.65 | heisenbug | judge | heisenbug | — |
| Pe | 1 | 1 | 1 | 0.50 | heisenbug | judge | heisenbug | — |
| Eddie | 0 | 3 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| Epsilon | 0 | 0 | 1 | 0.25 | race | judge | race | — |
| LEXX | 0 | 1 | 0 | 0.25 | heisenbug | judge | heisenbug | — |
| DR-DOS EDIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Light Table ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E (1970s text editor) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lapis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| O26 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SETEDIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PolyEdit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EDIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Univac Text Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Edinburgh Compatible Context Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEC SED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freemacs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MarkEdit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apostrophe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FXite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EncryptPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| elementary Code ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DeforaOS Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The SemWare Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EDT (Univac) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| E (PC DOS) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ED (CP/M) ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUED/M ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KEDIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mcedit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoMate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aewan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MINCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MoonEdit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WinEdt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TED Notepad ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Source Program Maintenance Online II ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bvi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| aee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tex-Edit Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xeditor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPEditor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xerlin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jedit X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| e93 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ecrire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Brief (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: acme, alpha, alphatk, amp, aquamacs, atom, bbedit, bluefish, brackets, context, cooledit, coteditor, crimson editor, cudatext, cygnused, deepin-editor, diakonos, dte, e3, ed, editpad, editplus, editra, edlin, edt, ee, efte, eine, elvis, emacs, emeditor, enki, eve, ex, featherpad, fte, geany, gedit, ghostwriter, gnome text editor, gnu moe, gobby, gosling emacs, gphpedit, helix, hemlock, jed, jedit, jedit ω, joe, jove, juffed, jupp, kakoune, kate, kibi, kilo, komodo edit, kwrite, l3afpad, language-sensitive editor, lapce, le, leafpad, levee, lite xl, macvim, meadow, metapad, mg, micro, microemacs, mined, mle, mousepad, ms-dos editor, multi-edit, multics emacs, nano, ne, neatvi, nedit, neovim, notepad, notepad++, notepadnext, notepadqq, notetab, nvi, orbiton, ox, panic nova, phoenix code, pico, pluma, pragtical, programmer's file editor, programmer's notepad, pspad, pulsar, qed, qemacs, retext, rj texted, sakura editor, sam, scite, sciteco, scribes, se, simpletext, slickedit, smultron, spfpc, stevie, subethaedit, sublime text, tea, teachtext, teco, textadept, textedit, textmate, textpad, textwrangler, the, tilde, ultraedit, ved, vedit, vi, vigor, vile, vim, vimr, vis, vs code, vz editor, wily, xcoral, xed, xedit, xemacs, xnedit, yi, yudit, zed, zile, zmacs, zwei

## Re-source report

2026-11-30 16:00 UTC, scripts/bank/resource.py (pipeline v1, 567a81a). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 150 -> 201 (51 added). Scope: existing.
- Head recall (probe of 58): 56 -> 57 playable. Still missed (no source names them; add by hand if they belong): SOS.
- Precision on added answers: 10/10 members.
- Sources added to the plan: Category:Text editors, refs/wikipedia-lists/Comparison_of_text_editors.links.txt, refs/wikipedia-lists/List_of_text_editors.links.txt; scope Main sources written: freebsd/freebsd-ports/editors, Text editors, List of text editors, Comparison of text editors, NixOS/nixpkgs/pkgs/applications/editors.
- Cost: 7 calls, 46,435 tokens in, 54,995 out; 186 s wall (memory 34s, sources 5s, pipeline 109s, names 26s, precision 12s).

### Added, by tier

- **Memory leak** (2): Brief, Light Table
- **Race condition** (5): Epsilon, KEDIT, mcedit, TED Notepad, The SemWare Editor
- **Heisenbug** (44): Red, Tex-Edit Plus, WinEdt, DR-DOS EDIT, Pe, E (1970s text editor), Lapis, LEXX, O26, STET, SETEDIT, PolyEdit, Eddie, EDIX, Univac Text Editor, Edinburgh Compatible Context Editor, DEC SED, Freemacs, MarkEdit, Apostrophe, Fresh, FXite, HTE, EncryptPad, elementary Code, DeforaOS Editor, EDT (Univac), E (PC DOS), ED (CP/M), QUED/M, GoMate, Aewan, MINCE, MoonEdit, Source Program Maintenance Online II, bvi, aee, Xeditor, Cream, CPEditor, Xerlin, Jedit X, e93, ecrire

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (3): Arachnophilia, GoldED, TPU.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 1.
- Left for you in the Inbox: 7.

### 2026-12-01 03:14 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): CodeWright.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 0.
- Left for you in the Inbox: 7 (5 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:18 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): SOS.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 0.
- Left for you in the Inbox: 7 (5 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:15 UTC (Sonnet; precision check 1/2; flagged (stayed in the Inbox): Ace (Evidence: Wikipedia Category:Text editors lists 'ACE (editor)', but the bare 'Ace' is the namesake and in scope spec Ace is an editor component (Ajax.org Cloud9 Editor library), listed as Out. The ACE (editor) article is a separate, obscure text editor, yet the answer as named 'Ace' is ambiguous with the component, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (1): Roscoe.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 8.
- Left for you in the Inbox: 9 (7 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:19 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Leo, VSCodium.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 1.
- Left for you in the Inbox: 12 (10 unsure, 2 titles to name, 0 clash with a tiered name).
