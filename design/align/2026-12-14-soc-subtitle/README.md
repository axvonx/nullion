# Align, Phase 0 (2026-12-14-soc-subtitle): does each definition match what the player sees?

Read-only (`scripts/bank/align.py`, `docs/category-card.md`). Per category: the probes the matcher rejects, classed by two J_text calls (prompt + subtitle) and two J_card calls (the scope spec). **gap**: the definition says in, the bank lacks it. **misaligned**: the player's text says in, the definition says out. **excluded**: both out (cost 2+ = both reader families named it unprompted, or a player missed it). **split**: a judge flipped or the views half-disagree.

Totals over 1 categories: 0 gap, 1 form, 0 misaligned, 11 excluded, 1 split, 2 junk.

| Category | Subtitle | Probes | Misaligned | Gap | Split | Excluded (cost 2+) |
|---|---|---|---|---|---|---|
| system-on-chip | yes | 42 | 0 | 0 | 1 | 11 (0) |

## Per category

### system-on-chip: Name a system on a chip · *The chip itself, not a board or device (Raspberry Pi), a CPU core (XScale), or 8051*
- form of an existing line (alias pass): Tensor G3 → Google Tensor G3

## Changes since 2026-12-14-hybrids-recheck

Probes whose class moved, on the same probes (`--probes-from`).
1 probes moved.


- **system-on-chip**: ARM SoC: split → excluded