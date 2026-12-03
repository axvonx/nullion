# Breadth pilot, second pass: summary

Report only; nothing in the bank moves from it. 14 categories, 1306 answers. Per category: `design/breadth/<id>.md`. What the columns mean is in `scripts/bank/breadth-pilot.py`'s docstring.

- A general audience (Wikipedia or Hacker News) sees 1065 of 1306 answers (82%), and 337 of 351 head answers.
- Bank tier against evidence tier: same 58%, one tier apart 20%, two or more 21% (139 banked deeper, 141 shallower).
- Tides, 2024-12 to now (median over answers each source saw then): Wikipedia x0.61, Hacker News x0.86.
- Drift against those tides: 38 answers by one tier, 16 by two or more; 158 more evidence tiers changed with no real change behind them (rank shuffles).
- Hacker News bursts: 10. Possible wrong articles: 20. Answers no query finds: 0.
- Pool sensitivity: widening the pool from 4 categories to 14 left 303 of 482 evidence tiers unchanged (63%); 86 moved two or more.

| category | answers | seen by a general audience | head seen | same tier | one apart | banked deeper 2+ | banked shallower 2+ | drift: 1 tier | 2+ | rank shuffles | bursts | wrong article? | no query |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| lock | 117 | 54% | 26 of 29 | 60% | 24% | 1 | 18 | 1 | 1 | 11 | 0 | 0 | 0 |
| http-status-code | 60 | 90% | 23 of 23 | 58% | 8% | 1 | 19 | 2 | 0 | 0 | 1 | 0 | 0 |
| computing-benchmark | 230 | 68% | 59 of 67 | 61% | 13% | 5 | 54 | 8 | 4 | 16 | 0 | 0 | 0 |
| terminal-emulator | 75 | 80% | 26 of 26 | 63% | 29% | 1 | 5 | 5 | 0 | 10 | 1 | 0 | 0 |
| sorting-algorithm | 63 | 90% | 11 of 11 | 63% | 27% | 6 | 0 | 0 | 2 | 10 | 0 | 2 | 0 |
| dns-record-type | 89 | 57% | 10 of 10 | 76% | 10% | 3 | 9 | 1 | 0 | 4 | 0 | 0 | 0 |
| turing-award-winner | 80 | 100% | 47 of 47 | 51% | 19% | 20 | 4 | 2 | 1 | 8 | 0 | 0 | 0 |
| web-browser | 125 | 98% | 13 of 13 | 36% | 28% | 43 | 2 | 4 | 1 | 28 | 0 | 4 | 0 |
| home-computer-1980s | 67 | 90% | 24 of 24 | 54% | 19% | 16 | 2 | 1 | 0 | 9 | 0 | 1 | 0 |
| neural-network-architecture | 110 | 86% | 28 of 28 | 72% | 15% | 9 | 6 | 2 | 2 | 10 | 1 | 2 | 0 |
| chatbot | 57 | 93% | 24 of 26 | 56% | 18% | 9 | 6 | 5 | 4 | 9 | 5 | 3 | 0 |
| cpu-socket | 77 | 97% | 18 of 18 | 62% | 22% | 4 | 8 | 0 | 1 | 21 | 0 | 6 | 0 |
| image-file-format | 77 | 83% | 11 of 11 | 40% | 40% | 11 | 4 | 1 | 0 | 12 | 0 | 1 | 0 |
| window-manager | 79 | 92% | 17 of 18 | 58% | 24% | 10 | 4 | 6 | 0 | 10 | 2 | 1 | 0 |

