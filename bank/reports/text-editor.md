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

### 2026-12-07 20:28 UTC (Sonnet; precision check 3/10, second sample 4/5; flagged (stayed in the Inbox): Gummi (A LaTeX editor with live preview, i.e. a document-preparation front end rather than a general plain text editor. Judged out of scope.); Enter TeX (A LaTeX editor for GNOME, so a specialized TeX/LaTeX authoring tool rather than a general plain text editor. Judged out of scope; tier would also be deep.); Ace (Evidence is Wikipedia 'ACE (editor)' and Category:Free text editors, but the answer 'Ace' is the embeddable JavaScript editor component (Ajax.org Cloud9 Editor), which the scope excludes as an editor library. The source line refers to a different, older ACE editor, so the name is ambiguous and the entry as written is the excluded component.); Skywriter (Mozilla Skywriter was the renamed Bespin, a web-based code editor component embedded in pages, later merged into Ace. It is an editor component/online service, which is out of scope.); Texmaker (A cross-platform LaTeX editor, i.e. a specialized TeX authoring environment rather than a general plain text editor. Judged out of scope.); Atari Assembler Editor (Wikipedia article is about the Atari 8-bit cartridge combining an editor, assembler and debugger, i.e. an assembler development package rather than a plain text editor. Judged out of scope.); Kile (A TeX/LaTeX editor for KDE, a specialized LaTeX authoring environment rather than a general plain text editor. Judged out of scope.); Hypertext Editing System (HES (Brown University, 1967) was a hypertext authoring system for documents, not a plain text file editor; closer to word processing/hypertext, so out of scope.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 3.
- Left for you in the Inbox: 28 (26 unsure, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:56 UTC (Sonnet; its 15 unsure to Opus, which answered 13; precision check 7/10, second sample 5/8; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): Gummi (A LaTeX editor, which is a specialised document-preparation tool; for a LaTeX-focused editor the scope treats it as closer to a LaTeX IDE than a plain text editor, so it is out.); TeXShop (Described as a LaTeX development environment with typesetting/preview; out as an IDE-like tool rather than a plain text editor.); Ace (ACE (editor) is listed in Wikipedia text editor categories, but 'Ace' is the name of the well-known editor component/library (Ace, Cloud9), which the scope excludes; the bare name is ambiguous and likely to be read as the library.); JotterPad (Writing app for authors (Markdown/screenwriting, Android); more a word processor/writing app than a plain text editor. Listed in Wikipedia Category:Text editors, so existence is fine, but it's out of scope as a writing/note-style app.); emeraldian (Listed on Terminal Trove text editors, but I can't confirm it's a real, named editor from memory and there is no Wikipedia article. Unsure it exists, so reject.); Enter TeX (A LaTeX editor for GNOME (Wikipedia article, ports dir enter-tex). It is a TeX-specific editor/frontend. Borderline, but a specialised LaTeX tool rather than a general plain-text editor; reject per scope.))

- Accepted into their suggested tiers as (auto), no source names them (12): RPED, ttt-editor, Atari Assembler Editor, CANDE, iA Writer, Kile, Macromedia HomeSite, Sysedit, TeXstudio, TeXworks, Texmaker, Write!.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 6.
- Left for you in the Inbox: 10 (8 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:04 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 3/5; flagged (stayed in the Inbox): Gummi (Gummi is a LaTeX editor with live PDF preview, a document-preparation tool rather than a general plain text editor.); Enter TeX (LaTeX editor (GNOME) is a specialized LaTeX editor, not a plain text editor in scope; LaTeX-specific editors are closer to document/IDE tools. Obscure tier would fit if kept, but excluded.))

- Accepted into their suggested tiers as (auto), no source names them (3): Edwood, Lem, Notepad2.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 0.
- Left for you in the Inbox: 10 (8 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:33 UTC (Sonnet; its 24 unsure to Opus, which answered 20; precision check 7/10, second sample 6/10; below 90%: every accepted line reviewed (31 more, 8 more flagged); flagged (stayed in the Inbox): KED (Keypad Editor (KED) is only from model memory, no article or source line; unsure it is a real standalone named editor.); Flow Control (Only model memory; 'Flow Control' is a generic networking term and no editor by this name is confirmed.); Boxer (Boxer Text Editor is not clearly established; only a model memory and a disambiguation page, no source. Unsure it exists as a plain text editor.); Aurora (The Wikipedia article is about a protocol. 'Aurora Editor' from model memory is unverified, and I am unsure it exists as a plain text editor. The source line reads 'None'.); K2Editor (The source lines read 'None' and the name comes only from model memory. I am not sure it exists as a text editor, so it is rejected.); TurboText (I am unsure of this name. There is a TurboText for the Amiga, but that is a different program from the one suggested and nothing confirms it, so it is rejected.); iota (A Rust terminal editor named iota exists, but it is a tiny project that I cannot confirm. The only evidence is model memory, and the name is a generic word, so it is rejected.); Chime (No evidence of a text editor named Chime; only disambiguation page and empty source lines.); AcroEdit (Not sure it exists; no source, from memory only. Unable to confirm a text editor named AcroEdit.); Annotate (Not a recognizable text editor; Wikipedia 'Annotation' is a namesake. Source lines say None. Unsure it exists as a plain-text editor.); QuickEdit (Generic name with no source and no article. QuickEdit is a real Android text editor app, but I can't verify it as a notable named editor. Unsure.); Ki (Ki Editor is a structural/AST-based code editor I'm not sure of; the source line says only 'None' and the model suggestion has no article. Unsure it exists as a notable named editor.); Pepper (The Pepper editor cannot be confirmed; the source line says only 'None' and the Wikipedia page is a disambiguation. Unsure it exists.); Koder (No source names it; Koder for Haiku is not something I can confirm. The Wikipedia hit (Kodair) is a different subject. Unsure it exists.); SKEdit (No source line or article names it; it came only from a model's memory. I can't confirm a plain-text editor called SKEdit exists, so I'm rejecting it as unverified.))

- Accepted into their suggested tiers as (auto), no source names them (36): Enter TeX, Gummi, Acode, Chocolat, DroidEdit, Espresso, Fraise, Hidemaru Editor, ISPF editor, Jota Text Editor, MIFES, Markor, Mery, Norton Editor, Notepad3, Runestone, Sodium, Squircle CE, StrongED, StyledEdit, TVEDIT, TeraPad, Textastic, Tincta, Tinypad, Turbo Editor, WZ Editor, Wylbur, Zap, Zee, bim, hecto, mi, qedx, xi-editor, xyzzy.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 1.
- Left for you in the Inbox: 28 (26 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Jota+ -> Jota Text Editor.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/text-editor.md: 19.
- Left for you in the Inbox: 8 (6 unsure, 0 proposed aliases, 2 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
