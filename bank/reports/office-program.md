# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Microsoft Office, Microsoft 365, Office 365, Office suite.

## office-program

41 candidates; 28 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Excel | 0 | 2 | 7 | 0.80 | off-by-one | judge | off-by-one | — |
| Access | 0 | 2 | 11 | 0.80 | npe | counts | off-by-one | — |
| Skype for Business | 0 | 1 | 4 | 0.58 | leak | judge | leak | — |
| Project | 0 | 0 | 6 | 0.40 | npe | judge | npe | — |
| InfoPath | 0 | 2 | 0 | 0.40 | leak | judge | leak | — |
| Teams | 0 | 0 | 4 | 0.33 | npe | judge | npe | — |
| PowerPoint | 0 | 0 | 3 | 0.28 | off-by-one | judge | off-by-one | — |
| Forms | 0 | 0 | 3 | 0.28 | leak | judge | leak | — |
| Word | 0 | 0 | 2 | 0.23 | off-by-one | judge | off-by-one | — |
| Stream | 0 | 0 | 2 | 0.23 | race | judge | race | — |
| Publisher | 0 | 0 | 1 | 0.14 | npe | judge | npe | — |
| Visio | 0 | 0 | 1 | 0.14 | npe | judge | npe | — |
| Outlook ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| OneNote ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| FrontPage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Binder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Planner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Entourage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SharePoint Workspace | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Sway ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Picture Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Loop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Photo Editor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clip Organizer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SharePoint Designer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Delve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Lens ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clipchamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PhotoDraw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Office Document Imaging ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| To Do ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Schedule+ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bookings ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Document Scanning ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Data Analyzer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InterConnect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Whiteboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Viva Engage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kaizala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Query ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lists ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:05 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/office-program.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (SharePoint Workspace; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/office-program.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 66, pass B kept 72 of 2261 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | head 15/18 well-known probe answers playable (83%, bar 80% for claude-sonnet-5-5); all depths 36/51 (71%); 2 Inbox-only, 13 added to the Inbox; misses: Microsoft Query, Whiteboard, Microsoft Graph, Microsoft Organization Chart, Office Shortcut Bar, Spreadsheet Compare, Database Compare, Office Upload Center, Save My Settings Wizard, Office Application Recovery, Office Language Preferences, Digital Certificate for VBA Projects ... (design/recall/office-program-probe.md) |
| link coverage | PASS | 28/38 answers have an article (28 found now) (74%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | WARN | 38 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | common-password: 7/38 (18%) already score there, e.g. word, access, project, binder, loop |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 7 | 7 |
| Race condition | 11 | 11 |
| Heisenbug | 9 | 9 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 16.

Source gaps (report only, adopting a source is the owner's call): 19 listed answers the bank lacks; 21 proposed sources exist (design/source-audit/office-program.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: SharePoint Workspace**: other: It began as Groove, made by Groove Networks, which Lotus Notes creator Ray Ozzie founded; Microsoft bought the company in 2005 and Ozzie went on to succeed Bill Gates as Chief Software Architect in 2006.
- **Works on my machine: none**: No candidate passes all three tests: FrontPage, Entourage and Binder are known to many tech-literate players and typed sincerely, while Groove, InfoPath and Sway have no clear in-joke reputation.

Contenders:

- Bit Flip: Schedule+: first: It was Office's calendar and scheduler before Outlook 97 took over that role, which makes it the forerunner of Outlook's calendar.
- Bit Flip: InterConnect: oddity: It was an Office program sold only in Japanese editions of the suite and built around managing business-card contacts.
- Works on my machine: Entourage: Mac Office users who remember it as the pre-Outlook Mac mail client might type it to show deep knowledge, but it is too widely known to count as a shibboleth.
- Works on my machine: Binder: The long-gone Office Binder that grouped documents into one file is a nostalgic deep cut, but it has no strong in-joke reputation.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## office-program
_Name a Microsoft Office program_

Works on my machine:
- [ ] Entourage
- [ ] Binder
- [ ] SharePoint Workspace
- [ ] FrontPage
- [ ] InfoPath
- [ ] Sway
- [ ] Groove
- [ ] other: 

Bit Flip:
- [ ] Clip Organizer
- [ ] PhotoDraw
- [ ] Office Document Imaging
- [ ] InterConnect
- [ ] Data Analyzer
- [ ] Schedule+
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 17 |
| harvest | done | 0 |
| filter | done | 22 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 34 |
| aliases | done | 16 |
| recall | done | 93 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:06 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Whiteboard.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/office-program.md: 1.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:14 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 9/10; flagged (rejected): Office Mobile (List lines show the mobile edition of the Office suite, not a distinct program within it.))

- Accepted into their suggested tiers as (auto), no source names them (23): Kaizala, Microsoft Query, Microsoft Organization Chart, Office Shortcut Bar, Spreadsheet Compare, Database Compare, Office Upload Center, Save My Settings Wizard, Microsoft Office Application Recovery, Microsoft Office Language Preferences, Digital Certificate for VBA Projects, Microsoft Messenger for Mac, Microsoft Document Connection, Microsoft Designer, Microsoft Direct Mail Manager, Microsoft Equation Editor, Microsoft Office Accounting, Microsoft Office Diagnostics, Office Telemetry Dashboard, Office Telemetry Log, Power Apps, Power Automate, Project Gallery.
- Folded into an existing answer as an alias (7): Microsoft Communicator for Mac -> Skype for Business, OneNote Mobile -> OneNote, Pocket Excel -> Excel, Pocket Outlook -> Outlook, Pocket PowerPoint -> PowerPoint, Pocket Word -> Word, Microsoft Office Small Business Accounting -> Microsoft Office Accounting.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/office-program.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
