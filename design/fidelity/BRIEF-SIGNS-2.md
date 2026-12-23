# Second pass: mend what strangers misread

Fresh readers who were told nothing looked at your redraws as 16 stills. The ones that did not come across are in `readings-1.json` in your set: what you meant, what two strangers said, what they were unsure of, what the reviewers saw.
Everything in `BRIEF-SIGNS.md` still holds. Only these need work; leave the rest of your set alone.

- Take what the strangers were unsure of as the thing to change. Usually the cause is missing, there are too many things at once, or a prop looks like something else. **Take something away before you add anything.** You may
  change the event itself if a simpler one carries the same idea.
- If an older version already says it better, build on that one.
- If a stranger's reading is a good story in itself, you may adopt it: change the small thing that contradicts it, and the `differs` text to match.
- Keep the same id (`<sketch>--sign`) and overwrite it. Update `differs` and `added` in `signs.json` so that they are true to the new picture.

Done when: `shoot.mjs <set> <ids>` prints `ok`, `--parts` no LOOSE, you looked at the big stills and `--around`, and nothing is cut off, floats loose or passes through. Write in `readings-1-answer.json`: `[{ "sketch", "changed" (one sentence), "stranger_would_say" }]`.
Report in four lines or fewer.
