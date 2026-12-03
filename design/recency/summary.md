# Recency: summary

14 categories, 1306 answers, each compared with itself two years ago (2024-12 against now). Nothing here edits the bank. The rule is in `scripts/bank/recency.py`'s docstring.

- Confirmed rises that lift a scored tail tier by one: 8 (8 are `(auto)` lines `score.py --recency --apply` would move), out of 863 `(auto)` tail lines.
- Risen but already in the head: 7. One signal only (not acted on): 51. Fallen (report only): 46.
- Tides, 2024-12 to now (median over answers each source saw then): Wikipedia x0.61, Hacker News x0.84.
- Articles to check: 3. Answers no query finds: 0.

| category | answers | `(auto)` tail lines | lifted | would move in the bank | risen in the head | one signal only | fallen | article? | no query |
|---|---|---|---|---|---|---|---|---|---|
| lock | 117 | 12 | 0 | 0 | 0 | 1 | 3 | 0 | 0 |
| http-status-code | 60 | 37 | 1 | 1 | 0 | 4 | 2 | 0 | 0 |
| computing-benchmark | 230 | 161 | 2 | 2 | 0 | 8 | 10 | 0 | 0 |
| terminal-emulator | 75 | 46 | 0 | 0 | 2 | 5 | 0 | 0 | 0 |
| sorting-algorithm | 63 | 45 | 0 | 0 | 0 | 1 | 3 | 0 | 0 |
| dns-record-type | 89 | 79 | 0 | 0 | 0 | 3 | 2 | 0 | 0 |
| turing-award-winner | 80 | 33 | 1 | 1 | 0 | 4 | 0 | 0 | 0 |
| web-browser | 125 | 110 | 2 | 2 | 1 | 3 | 2 | 0 | 0 |
| home-computer-1980s | 67 | 43 | 0 | 0 | 0 | 2 | 0 | 0 | 0 |
| neural-network-architecture | 110 | 82 | 0 | 0 | 0 | 3 | 15 | 0 | 0 |
| chatbot | 57 | 31 | 1 | 1 | 4 | 7 | 4 | 0 | 0 |
| cpu-socket | 77 | 59 | 0 | 0 | 0 | 1 | 3 | 1 | 0 |
| image-file-format | 77 | 65 | 0 | 0 | 0 | 4 | 1 | 1 | 0 |
| window-manager | 79 | 60 | 1 | 1 | 0 | 5 | 1 | 1 | 0 |

## Every lift

### http-status-code

- **402 Payment Required**: scored Heisenbug -> Race condition; `--apply` moves it from Heisenbug — hn "http 402": 23 in the two years to 2024-12, 93 since (73 of them in the last 12 months)

### computing-benchmark

- **GPQA**: scored Heisenbug -> Race condition; `--apply` moves it from Heisenbug — hn "gpqa": 21 in the two years to 2024-12, 129 since (71 of them in the last 12 months)
- **Humanity's Last Exam**: scored Memory leak -> Null pointer exception; `--apply` moves it from Heisenbug (the bank is already off the scorer's Memory leak) — hn "humanity's last exam": 4 in the two years to 2024-12, 124 since (56 of them in the last 12 months); wiki Humanity's_Last_Exam: no recorded readers in 2024-11 under this or a former title, 7,709 a month now

### turing-award-winner

- **Richard Sutton**: scored Memory leak -> Null pointer exception; `--apply` moves it from Memory leak — hn "richard sutton": 10 in the two years to 2024-12, 75 since (39 of them in the last 12 months); wiki Richard_S._Sutton: 3,078 readers a month in 2024-11, 6,793 now

### web-browser

- **Comet**: scored Race condition -> Memory leak; `--apply` moves it from Race condition — hn "comet + perplexity": 0 in the two years to 2024-12, 145 since (30 of them in the last 12 months); wiki Comet_(browser): no recorded readers in 2024-11 under this or a former title, 1,842 a month now
- **Waterfox**: scored Memory leak -> Null pointer exception; `--apply` moves it from Memory leak — hn "waterfox": 140 in the two years to 2024-12, 447 since (225 of them in the last 12 months)

### chatbot

- **Kimi**: scored Memory leak -> Null pointer exception; `--apply` moves it from Memory leak — hn "kimi + moonshot": 2 in the two years to 2024-12, 402 since (316 of them in the last 12 months); wiki Kimi_(AI): no recorded readers in 2024-11 under this or a former title, 26,098 a month now

### window-manager

- **IceWM**: scored Race condition -> Memory leak; `--apply` moves it from Race condition — hn "icewm": 64 in the two years to 2024-12, 105 since (81 of them in the last 12 months)

