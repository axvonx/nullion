# Scoring report

No scoring report was written for killed-by-microsoft.

## Pipeline report

Generated 2026-12-25 05:35 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage merge failed: `/opt/homebrew/opt/python@3.15/bin/python3.15 -I /Users/axvon/nullion-wt-bank/scripts/score-candidates.py /Users/axvon/nullion-wt-bank/scripts/bank/mined/killed-by-microsoft/final.json` exited 1:     check(before, after, path, owner, approved, released, recased, noted)
    ~~~~~^^^^^^^^^^^^^^^^^^^^^**

Needs a human look:
- scripts/bank/plans/killed-by-microsoft.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 8 aliases claimed by two candidates were kept on one only: Windows Phone 7 (of Windows Phone, kept by Windows Phone 7); Windows Phone 8 (of Windows Phone, kept by Windows Phone 8); Windows Embedded CE 6.0 (of Windows CE, kept by Windows Embedded CE 6.0); Windows Embedded Compact 7 (of Windows CE, kept by Windows Embedded Compact 7); Windows CE 5.0 (of Windows CE, kept by Windows CE 5.0); Windows Mobile 5.0 (of Windows Mobile, kept by Windows Mobile 5.0); Windows Mobile 6.0 (of Windows Mobile, kept by Windows Mobile 6.0); Surface Pro 2017 (of Surface Pro (1st generation), kept by Surface Pro (2017))
- Bit Flip / Works on my machine are PRELIMINARY (Z-80 SoftCard; Microsoft Bob): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 719, pass B kept 717 of 2631 harvested lines |
| answer count | WARN | 0 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | WARN | 0 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 0 | 0 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 0 | 0 |
| Memory leak | 0 | 0 |
| Race condition | 0 | 0 |
| Heisenbug | 0 | 0 |
| Bit Flip | 0 | 0 |

Inbox (never accepted in play): 0.

### Preliminary picks (confirm or swap)

- **The bank's Bit Flip is now none** (the preliminary pick Z-80 SoftCard was replaced: by hand).
- **The bank's Works on my machine is now none** (changed since the preliminary picks below).

- **Bit Flip: Z-80 SoftCard**: first: The Z-80 SoftCard (1980) was Microsoft's first hardware product, letting an Apple II run CP/M software.
- **Works on my machine: Microsoft Bob** (joke): Show-offs type it for the laugh, as the cartoon-house interface is the industry's running shorthand for a Microsoft flop.

Contenders:

- Bit Flip: Microsoft Kin: cautionary: Microsoft launched the Kin phones in May 2010 and discontinued them about six weeks later, after very poor sales.
- Bit Flip: DONKEY.BAS: other: DONKEY.BAS was co-written by Bill Gates and Neil Konzen and shipped with the 1981 IBM PC to demonstrate BASICA.
- Works on my machine: Windows Me: A show-off types it to get a groan, given its long-running 'Mistake Edition' nickname.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## killed-by-microsoft
_Name a Microsoft product, service or device that Microsoft has discontinued (any Windows version, app, game, console or gadget)_

Works on my machine:
- [ ] Microsoft Bob
- [ ] Encarta
- [ ] Windows Me
- [ ] Zune
- [ ] Windows ME
- [ ] Windows CE
- [ ] Windows 1.0
- [ ] other: 

Bit Flip:
- [ ] Z-80 SoftCard
- [ ] Microsoft Cordless Phone System
- [ ] ActiMates
- [ ] Comic Chat
- [ ] DONKEY.BAS
- [ ] Actimates
- [ ] Microsoft Comic Chat
- [ ] Xenix
- [ ] Windows 3.2
- [ ] Windows Unified Data Storage Server
- [ ] Windows Essential Business Server
- [ ] Windows MultiPoint Server
- [ ] Windows NT Embedded
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 0 |
| filter | done | 255 |
| compare | done | 0 |
| escalate | done | 67 |
| merge | failed | 64 |
| aliases | pending |  |
| recall | pending |  |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
