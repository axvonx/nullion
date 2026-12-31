# People prompts and the filter that hid their main categories (2026-12-30)

The planner suggests Wikipedia categories from a prompt's examples, and dropped every one starting with "American",
"British" or "Japanese" (`EXAMPLE_BUCKETS`, fixed 2026-12-30). No bank file was changed for this report.

"Not in the bank" counts the category's articles whose title is no name or alias in the bank. It is an upper bound: it
includes people outside the prompt's scope and a few non-people, and nobody has judged them.

| Prompt | Hidden category | Articles | Not in the bank | Read |
|---|---|---|---|---|
| A woman in computing | American women computer scientists | 670 | 571 | **Affected most.** The category is the prompt almost word for word |
| A woman in computing | British women computer scientists | 93 | 65 | Same |
| Who created or leads an open-source project | American computer programmers | 508 | 423 | Affected, but most are not open-source leads: needs judging |
| A famous hacker (draft) | American cybercriminals | 41 | 26 | Small and cheap to add before approval |
| A famous hacker (draft) | British cybercriminals | 15 | 3 | Nearly covered |
| An LGBTQ+ person in computing | American LGBTQ businesspeople / scientists | 239 / 192 | 226 / 184 | Mostly people outside computing: low yield |
| A Black pioneer in computing | African-American computer scientists | 41 | 13 | Nearly covered; its plan lists no Wikipedia category |
| A computer graphics pioneer | American computer scientists | 2,200 | 2,158 | Not a source: over the 1,500 size limit and too general |
| A Hispanic or Latino computing pioneer | Hispanic and Latino American scientists | 86 | 80 | Mostly other sciences: low yield |
| A Turing Award winner | Turing Award laureates (not hidden, in the plan) | 81 | 0 | Complete |

"A woman in computing" was fixed on 2026-12-31: 1,461 people added.

Not measured: Asian American or Pacific Islander pioneers. Its plan lists no Wikipedia category, and the two titles
tried for one do not exist, so its main source still has to be found.
