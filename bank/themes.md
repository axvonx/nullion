# Themed days (WIP, not live)

Dates whose categories are pinned before the scheduler fills the rest of the day (`SCHEDULE_WIP.themes` in
src/data/schedule.ts, off). Date is MM-DD (every year) or YYYY-MM-DD (that day only). Prompts may be empty while
the theme's category is not built yet (timekeeping-bug, joke-rfc, leap-year-bug are still to draft). The theme
text is also meant to key later day-specific effects (fireworks on New Year). The leap-year and Programmers' Day
rows need a rule for non-leap / leap years before the flag goes on.

| date | theme | prompts |
|---|---|---|
| 01-01 | new-year: timekeeping bugs (Y2K, Y2038, leap seconds, GPS week rollover) | — |
| 01-19 | Y2038 eve (03:14:07 UTC on 2038-01-19 is when 32-bit time_t overflows) | — |
| 02-29 | leap day: leap-year bugs | — |
| 03-31 | World Backup Day | erasure-code, filesystem |
| 04-01 | April Fools: joke RFCs (418 I'm a teapot, IP over Avian Carriers) | http-status-code |
| 06-23 | Alan Turing's birthday | turing-award-winner, computational-model |
| 09-13 | Programmers' Day (the 256th day; 09-12 in leap years) | programming-language |
| 10-31 | Halloween: daemons, zombies and kill signals | unix-daemon, unix-signal |
| 12-25 | Christmas (a Christmas tree packet has every TCP flag lit) | — |
