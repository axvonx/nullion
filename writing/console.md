# Console

The feedback line under the entry box, the prompt's scope row (chips or subtitle, and the sources badge) and the book's area above the entry box, and the entry box’s countdown placeholder.

## console.rejected
where: the first words of the feedback line under the entry box
when: the guess was not accepted
max: 30
status: draft

Not accepted

## console.check-spelling
where: the first words of the feedback line under the entry box, in place of “Not accepted”
when: a guess under 7 letters is one typo away from a Race condition or deeper, so it is not corrected
max: 30
status: draft

Check your spelling

## console.missing-link
where: a link after “Not accepted” that opens a prefilled report
when: the guess was not accepted
max: 30
status: draft

Missing an answer?

## console.chip.in
where: the screen-reader label of a ✓ chip under the prompt (the ✓ icon says it on screen)
when: the prompt has chips (bank/chips.json)
max: 60
vars: {rule}
status: draft

Counts: {rule}

## console.chip.out
where: the screen-reader label of an ✗ chip under the prompt (the ✗ icon says it on screen)
when: the prompt has chips (bank/chips.json)
max: 60
vars: {rule}
status: draft

Doesn't count: {rule}

## console.sources.more
where: after the top source's name in the sources badge under the prompt
when: the category has more than one answer source
max: 6
vars: {n}
status: draft

+{n}

## console.sources.label
where: the screen-reader label of the sources badge (under the prompt and atop the end card's answer sheet)
when: the category has answer sources
max: 40
status: draft

Answers drawn from

## console.scope.button
where: the screen-reader label of the small book left of the prompt
when: always, during a prompt with a scope line
max: 60
status: draft

The full scope of this prompt

## console.duplicate
where: the feedback line under the entry box
when: the player typed an answer already accepted this game
max: 80
vars: {name}
status: draft

{name} is already on the stack

## console.suggestion
where: the feedback line under the entry box
when: a typo (the “Ask first” setting), or an alias or other non-canonical form (always), was corrected in place to the answer name and waits for Enter
max: 80
vars: {name}
status: draft

Corrected to '{name}'. Press Enter to submit.

## console.corrected
where: the feedback line under the entry box
when: a typo was corrected and the answer accepted on its own
max: 60
vars: {name}
status: draft

read as '{name}'

## console.countdown
where: the entry box’s placeholder while the prompt is being read
when: the first seconds of a round, before input opens
max: 30
vars: {secs}
status: draft

Prompt in {secs}s

## console.placeholder
where: the entry box's placeholder while answering
when: a round is open (or between rounds), on a screen wider than 520px
max: 34
status: draft

type an answer

## console.placeholder.narrow
where: the entry box's placeholder while answering, on a phone
when: a round is open (or between rounds), on a screen 520px wide or less
max: 20
status: draft

type an answer…

## console.ok
where: the entry box's submit button
when: a round is open
max: 4
status: draft

OK

## console.next
where: the button that replaces the entry box during the reveal (a ▾ follows it)
when: the reveal is up
max: 20
status: draft

Unwind further

## console.bios-footer
where: the BIOS-style footer under the console, one item per line: the key, a space, then what it does
when: the console looks like a BIOS screen
status: draft

- F10 Save
- Enter Select
- ESC Exit

## console.scroll-hint
where: the hint in scroll-only mode, one item per line, separated by squares
when: the player is scrolling the stack outside a game
status: draft

- scroll
- drag
- ↑ ↓
- PgUp PgDn
