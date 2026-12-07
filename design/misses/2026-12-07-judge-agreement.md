# Guess judge: Gemini vs Haiku (2026-12-07)

The owner's Claude usage ran low; misses.py's judge got a switch (`NULLION_MISSES_JUDGE=gemini` with
`NULLION_A_BACKEND=agy`: Gemini `gemini-4-hydrogen-low` through agy). Before bulk use, 300 items Haiku had judged in
the 2026-12-06 source-finding triage (design/misses/2026-12-06-sf2) were judged again by Gemini with the same prompt:
100 Haiku accepted, 100 Haiku rejected, 100 Haiku rejected as unsure or unrecognised (seed 11,
scratch script judge_agree.py).

| Haiku's verdict | Gemini member | Gemini not |
|---|---|---|
| accepted | 90 | 10 |
| rejected | 10 | 90 |
| rejected as unsure | 57 | 43 |

Reading (by hand, not a gold set): Gemini's extra members among Haiku's unsure are mostly real rare answers (InfoTM
iMAPx912, the Koren typeface, DEC VAXft 520, 1970s chess programs, brand TLDs); its rejections of Haiku's accepts are
mostly right (Xcode is an IDE, Woodpecker a training method, sFlow a protocol). Gemini is used for the bulk judging of
the items the old shape filter dropped; everything it accepts still passes inbox-triage's Sonnet guard.
