# Themed days and observance months (WIP, not live)

Read by the scheduler's WIP curation (`SCHEDULE_WIP.themes` in src/data/schedule.ts, off). Day rules pin their
prompts onto the day; month and range rules make theirs come up MONTH_BOOST (3) times as often. `when` is
MM-DD, YYYY-MM-DD, an nth weekday (`2nd-tue-10`, `last-fri-07`, `4th-thu-11+4` = the Monday after the 4th
Thursday of November), `day-256`, a month `MM`, or a range `MM-DD..MM-DD`. `event` is the stable key the visual side reads (`eventsOn`). One global schedule cannot follow a
player's country, so regional months (Black History Month: Feb US / Oct UK; LGBT History Month: Feb UK / Oct US)
are boosted in both. `(planned: …)` names categories still to build (REVIEW-categories.md); add them to prompts
once approved. The theme text can key later day effects (fireworks). Dates checked 2026-11-29; sources are in
the categories review sheet.

| when | event | theme | prompts |
|---|---|---|---|
| 01-01 | new-year | New Year (planned: timekeeping-bug) | — |
| 01-19 | y2038-eve | Y2038 eve: 32-bit time_t overflows 2038-01-19 03:14:07 UTC (planned: timekeeping-bug) | — |
| 02 | february-history-months | Black History Month (US, CA); LGBT History Month (UK) (planned: black-computing-pioneer, lgbtq-person-in-computing) | — |
| 2nd-tue-02 | safer-internet-day | Safer Internet Day | web-attack |
| 02-11 | women-and-girls-in-science-day | International Day of Women and Girls in Science (planned: woman-in-computing) | — |
| 02-29 | leap-day | leap day (planned: timekeeping-bug) | — |
| 03 | womens-history-month | Women's History Month (US, UK, AU) (planned: woman-in-computing) | — |
| 03-08 | international-womens-day | International Women's Day (planned: woman-in-computing) | — |
| 03-14 | pi-day | Pi Day | multiplication-algorithm |
| 03-31 | trans-day-of-visibility | Transgender Day of Visibility; World Backup Day (planned: lgbtq-person-in-computing) | erasure-code |
| 04-01 | april-fools | April Fools (418 I'm a teapot) | http-status-code |
| 4th-thu-04 | girls-in-ict-day | International Girls in ICT Day (planned: woman-in-computing) | — |
| 05 | aapi-heritage-month | AAPI Heritage Month (US) (planned: aapi-computing-pioneer) | — |
| 3rd-thu-05 | accessibility-awareness-day | Global Accessibility Awareness Day: date rule unverified (planned: assistive-technology) | — |
| 06 | pride-month | Pride Month (planned: lgbtq-person-in-computing) | — |
| 06-23 | turing-birthday | Alan Turing's birthday | turing-award-winner |
| 07 | disability-pride-month | Disability Pride Month (planned: assistive-technology) | — |
| last-fri-07 | sysadmin-day | System Administrator Appreciation Day | unix-command |
| day-256 | programmers-day | Programmers' Day (the 256th day of the year) | programming-language |
| 09-15..10-15 | hispanic-heritage-month | Hispanic Heritage Month (US) (planned: hispanic-latino-computing-pioneer) | — |
| 10 | october-history-months | Black History Month (UK); LGBT History Month (US, CA); Cybersecurity Awareness Month (planned: black-computing-pioneer, lgbtq-person-in-computing) | web-attack, cpu-side-channel-attack |
| 2nd-tue-10 | ada-lovelace-day | Ada Lovelace Day (planned: woman-in-computing) | — |
| 10-31 | halloween | Halloween: daemons, zombies and kill signals | unix-daemon, unix-signal |
| 4th-thu-11+4 | cyber-monday | Cyber Monday (planned: it-outage) | — |
| 12-03 | disability-day | International Day of Persons with Disabilities (planned: assistive-technology) | — |
| 12-09 | grace-hopper-day | Grace Hopper's birthday, Computer Science Education Week (planned: woman-in-computing) | compiler |
