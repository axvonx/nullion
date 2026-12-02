# Reveal

What the tier reveal says once a dive lands: the time-out lines. Each tier's line is `quips.neutral.*` in quips.md.

## reveal.timeout.title
where: the big title of the reveal after a time-out
when: the watchdog ran out on a prompt
max: 20
status: draft

Time’s up

## reveal.timeout.rejected
where: the reveal line after a time-out, when the last guess was rejected
when: the watchdog ran out and the final guess was not accepted
max: 60
vars: {guess}
status: draft

{guess}: Not accepted

## reveal.timeout.line
where: the reveal line after a time-out with no rejected guess
when: the watchdog ran out, or the round was skipped, with nothing typed (also the quip engine's time-out line)
max: 60
status: draft

No answer, so no frames this round.

## reveal.outside-note
where: the line under the answer in the reveal, for an answer found on Wikipedia but not in the answer list
when: debug only (Outside answers on): the guess missed the bank and its Wikipedia article says it is the prompt's kind of thing
max: 60
status: draft

Not on our list yet: found on Wikipedia, unverified.
