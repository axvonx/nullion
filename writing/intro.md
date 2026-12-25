# First-run intro

The words of the intro new players see once, before the title screen (`src/ui/intro`, `docs/intro.md`). The two lines
with a 7 must start with that 7: it is what the line of code `strlen("nullion")` is.

## intro.hint.keys
where: small, under the caret on the black opening screen, on a device with a mouse and keyboard
when: the intro starts and nothing has been typed yet
max: 24
status: draft

Type anything

## intro.hint.touch
where: small, under the caret on the black opening screen, on a touch screen
when: the intro starts and nothing has been tapped yet
max: 24
status: draft

Tap anywhere

## intro.prompts
where: the first big line of the intro
when: `strlen("nullion")` has answered 7
max: 28
vars: {prompts}
status: owner

{prompts} prompts a day

## intro.kinds
where: the second big line of the intro, written over a copy of the first
when: just after the first line
max: 28
vars: {tiers}
status: owner

{tiers} kinds of rare

## intro.rarer
where: alone on black, after the cursor's fall
when: the screen has dimmed all the way; its letters then flip into the question
max: 30
status: owner

Rarer answers unwind further

## intro.ready
where: the question the last line's letters flip into, over the Ready button
when: the end of the intro
max: 30
status: owner

Ready to play?

## intro.button
where: the button that ends the intro and starts the day's first prompt
when: the end of the intro
max: 12
status: owner

Ready

## intro.skip
where: the quiet key in the bottom right corner of the intro (with " (Esc)" where there is a keyboard)
when: the intro is playing
max: 12
status: draft

Skip
