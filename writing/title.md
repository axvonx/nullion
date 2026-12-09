# Title screen

The tagline, the start button and the How to play dialog with its tier guide.

## title.tag
where: the tagline above the start button on the title screen
when: the title screen is up
max: 100
status: draft

Seven prompts a day. The rarer your answer, the further you unwind.

## title.start
where: the title screen’s start button
when: the title screen is up
max: 24
status: draft

Unwind the stack

## title.rule.prompts
where: the first line of the How to play list
when: the player opens How to play
max: 80
vars: {prompts}, {seconds}
status: draft

There are {prompts} prompts a day, {seconds} seconds each

## title.rule.answer
where: the second line of the How to play list
when: the player opens How to play
max: 90
status: draft

One answer per prompt: whatever's accepted first is submitted.

## title.rule.frames
where: the third line of the How to play list
when: the player opens How to play
max: 100
vars: {min}, {max}
status: draft

If your answer is rarer, you unwind more stack frames ({min} to {max}) and descend deeper.

## title.rule.depth
where: the fourth line of the How to play list
when: the player opens How to play
max: 100
status: draft

The more stack frames you've unwound, the deeper in the machine you are.

## title.rule.bugs
where: the fifth line of the How to play list
when: the player opens How to play
max: 100
status: draft

Tier names are bug types, and rarer answers are harder-to-reproduce kinds.

## title.rule.same
where: the sixth line of the How to play list
when: the player opens How to play
max: 60
status: draft

Everyone gets the same stack and questions.

## title.rule.midnight
where: the last line of the How to play list
when: the player opens How to play
max: 60
status: draft

Unwind the next one at midnight.

## title.tiers.heading
where: the heading over the tier guide inside How to play
when: the player opens How to play
max: 40
status: draft

Tiers {sq} stack frames

## title.how.midgame
where: the note at the bottom of the static How to play dialog
when: the player opens ? during an active stack
max: 90
status: draft

Finish unwinding your current stack to view the interactive version.

## title.tutorial.timeout
where: the message shown when the 25-second tutorial timer expires without an accepted answer
when: the player times out on the tutorial prompt
max: 80
status: draft

You timed out. This time I’ll save you, next time I won’t.

## title.tutorial.next
where: the primary button that advances through the interactive tutorial
when: the interactive tutorial is waiting for the player to continue
max: 20
status: draft

Next

## title.tutorial.heading
where: the titlebar of the interactive tutorial's message box, before the step's frame number (#2 / 7)
when: the interactive tutorial is open
max: 16
status: draft

How to play

## title.tutorial.skip
where: the escape-hatch key at the right end of the tutorial message box's titlebar (with " (Esc)" where there is a keyboard)
when: the interactive tutorial is open
max: 24
status: draft

Skip tutorial

## title.tutorial.done
where: the final button of the interactive tutorial when returning to the current screen
when: the interactive tutorial reaches its last step outside the title screen
max: 28
status: draft

Back to nullion

## title.tutorial.ready
where: the final prompt at the end of the interactive tutorial
when: the interactive tutorial reaches its final stage
max: 32
status: draft

Ready to play?

## title.tutorial.play
where: the final primary button at the end of the interactive tutorial
when: the interactive tutorial reaches its final stage from the title screen
max: 28
status: draft

Unwind today’s stack

## title.tutorial.okay
where: the acknowledgement button shown below the timeout save message in the tutorial
when: the player times out during the interactive tutorial prompt
max: 16
status: draft

Okay

## title.tutorial.return
where: the quiet key in the titlebar of the final "Ready to play?" step of the tutorial, beside the primary's Unwind today's stack
when: the interactive tutorial reaches its final "Ready to play?" step after being opened from the title screen
max: 24
status: draft

Return to menu

## title.how.button
where: the How to play button under the start button
when: the title screen is up
max: 24
status: draft

How to play

## title.tutorial.placeholder
where: the entry box's placeholder in the How to play walkthrough
when: the walkthrough's practice prompt is open
max: 44
status: draft

type a programming language, press Enter
