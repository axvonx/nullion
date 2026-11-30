# Console

The feedback line under the entry box, the prompt's book area above it (hint and answer sources), and the entry box’s countdown placeholder.

## console.rejected
where: the first words of the feedback line under the entry box
when: the guess was not accepted
max: 30
status: draft

Not accepted

## console.missing-link
where: a link after “Not accepted” that opens a prefilled report
when: the guess was not accepted
max: 30
status: draft

Missing an answer?

## console.hint
where: above the entry box, under the prompt (the book's area)
when: two or more guesses on this prompt were rejected
max: 120
vars: {hint}
status: draft

Hint: {hint}

## console.sources
where: above the entry box, under the prompt (the book's area), and atop the end card's answer sheet
when: the book is open: two or more misses, a tap on the book, or Settings set to always show
max: 120
vars: {sources}
status: draft

Answers drawn from {sources} and more.

## console.sources.button
where: the screen-reader label of the small book left of the prompt
when: always, during a prompt
max: 60
status: draft

Where this prompt's answers come from

## console.hint.generic
where: the hint, when the prompt has no hint of its own
when: two or more guesses were rejected and the prompt has no “Accepts” line
max: 60
status: draft

Try a broad, common name.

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
