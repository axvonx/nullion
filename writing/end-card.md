# End card

The end-of-day card: headlines, the next-day footer, the Field Manual button and row details.

## end-card.headline.daily
where: the share text’s headline, in the daily game
when: the day is over
max: 60
vars: {frames}, {layer}
status: draft

{frames} {sq} {layer}

## end-card.headline.endless
where: the share text’s headline, in the strike modes (Endless)
when: the third strike ended the run
max: 60
vars: {frames}, {layer}
status: draft

KERNEL PANIC {sq} {frames} {sq} {layer}

## end-card.headline.aborted
where: the share text’s headline, in Endless
when: the player ended the run from the menu (Abort run)
max: 60
vars: {frames}, {layer}
status: draft

ABORTED {sq} {frames} {sq} {layer}

## end-card.summary.daily
where: the end card's summary line, under "nullion #n" and above the drawn stack
when: the day is over
max: 40
vars: {frames}
status: draft

{frames}

## end-card.summary.endless
where: the end card's summary line, under the ENDLESS chip and above the drawn stack
when: the third strike ended the run
max: 40
vars: {frames}
status: draft

KERNEL PANIC {sq} {frames}

## end-card.summary.aborted
where: the end card's summary line, under the ENDLESS chip and above the drawn stack
when: the player ended the run from the menu (Abort run)
max: 40
vars: {frames}
status: draft

ABORTED {sq} {frames}

## end-card.next.waiting
where: the footer of the end card, until the countdown starts, and in games that do not count down
when: the day is over
max: 60
status: draft

Unwind the next stack at midnight.

## end-card.next.countdown
where: the footer of the end card
when: the day is over; it ticks down to local midnight
max: 60
vars: {countdown}
status: draft

Next stack in {countdown}

## end-card.next.reload
where: the footer button of the end card
when: local midnight has passed with the end card still open
max: 40
status: draft

New stack ready {sq} reload

## end-card.manual.found
where: the line under “Field Manual” on the end card button
when: the day is over and at least one page is logged
max: 80
vars: {found}
status: draft

{found} logged {sq} click characters & props to log more

## end-card.manual.none
where: the line under “Field Manual” on the end card button
when: the day is over and no page is logged yet
max: 80
status: draft

Click characters & props in the stack to log them

## end-card.row.timed-out
where: a backtrace row’s detail, once opened
when: the round ended on the watchdog
max: 40
status: draft

Timed out {sq} no frames

## end-card.row.skipped
where: a backtrace row’s detail, once opened
when: the round was skipped
max: 40
status: draft

Skipped {sq} no frames

## end-card.link.missed
where: a link at the bottom of the end card
when: the day is over
max: 40
status: draft

Report a missed answer

## end-card.link.suggest
where: a link at the bottom of the end card
when: the day is over
max: 40
status: draft

Suggest a question

## end-card.sheet.search
where: the search box at the top of a backtrace row’s dropdown
when: the player opens a row’s dropdown at the end of the day
max: 30
status: draft

Search all answers…

## end-card.sheet.no-match
where: the answer sheet, in place of the list, when a search finds nothing
when: the player types a search that matches no answer to this prompt
max: 60
vars: {query}
status: draft

Nothing matches “{query}”.

## end-card.sheet.empty-tier
where: the answer sheet, in place of the list, for a tier with no answers
when: the player picks a tier tab with no answers (the tab is dimmed, count 0)
max: 40
status: draft

No answers here.

## end-card.sheet.you
where: after the player's own answer in the answer sheet, after a square separator
when: the player opens a row's dropdown at the end of the day
max: 8
status: draft

you

## end-card.endless.enter
where: the button under Share result on the daily end card
when: the day is over and no Endless run is waiting; pressing it lights up and drops into Endless
max: 30
status: draft

Enter endless ▾

## end-card.endless.resume
where: the button under Share result on the daily end card
when: the day is over and an unfinished Endless run is saved
max: 30
status: draft

Resume endless run ▾

## end-card.endless.wip
where: the screen in Endless's place until it has its 3D rooms; its sign says the same in pixel letters, this is what a screen reader hears
when: Enter endless or Resume endless run is pressed
max: 60
status: draft

Endless needs more stairs.

## end-card.endless.return
where: the only button on that screen
when: it is open; goes back to the end card
max: 12
status: draft

Return

## end-card.endless.best
where: under Share result on an Endless end card
when: an Endless run has ended and an earlier run went deeper (or as deep)
max: 60
vars: {frames}
status: draft

Your best: {frames}

## end-card.endless.new-best
where: under Share result on an Endless end card
when: an Endless run has ended deeper than any before
max: 60
vars: {frames}
status: draft

New best: {frames}

## end-card.endless.back
where: the button under the best line on an Endless end card
when: an Endless run has ended
max: 30
status: draft

Back to today’s stack ▴

## end-card.endless.reenter
where: the button under the best line on an Endless end card
when: an Endless run has ended; pressing it lights up and starts a new run
max: 30
status: draft

Re-enter endless ▾

## end-card.backtrace.daily
where: the heading over the end card's backtrace
when: the day is over
max: 30
status: draft

Today’s backtrace

## end-card.backtrace.endless
where: the heading over the end card's backtrace
when: an Endless run has ended
max: 30
status: draft

This run’s backtrace

## end-card.headline.bottom
where: the share text’s headline when an Endless run reaches the Landauer Limit bottom
when: the player reaches the bottom of Endless
max: 60
vars: {frames}, {layer}
status: draft

YOU’VE REACHED THE BOTTOM {sq} {frames} {sq} {layer}

## end-card.summary.bottom
where: the summary line under the pixel title on the Endless bottom victory card
when: the player reaches the bottom of Endless
max: 40
vars: {frames}
status: draft

{frames}

## end-card.true-endless.enter
where: the grayed-out button on the Endless bottom victory card
when: the player reaches the bottom of Endless before True Endless ships
max: 30
status: draft

Enter true endless ▾

## end-card.true-endless.unavailable
where: the notice shown when clicking the grayed-out Enter true endless button
when: True Endless is not yet available
max: 60
status: draft

Not available today.

## end-card.share.copy
where: the share button, where the device can't share natively
when: the end card is up
max: 20
status: draft

Copy result

## end-card.share.share
where: the share button, where the device can share natively
when: the end card is up
max: 20
status: draft

Share result

## end-card.share.copied
where: the share button, briefly
when: the result was copied
max: 20
status: draft

Copied ✓

## end-card.share.shared
where: the share button, briefly
when: the result was shared
max: 20
status: draft

Shared ✓

## end-card.share.failed
where: the share button, briefly
when: copying the result failed
max: 20
status: draft

Copy failed

## end-card.row.womm-tooltip
where: the tooltip on Works on my machine in a backtrace row (it has no article to link)
when: the player hovers that tier's name
max: 70
vars: {tier}, {frames}
status: draft

{tier}: +{frames} (the cliché “clever” pick)

## end-card.row.whats-this
where: the tooltip on a backtrace row's ↗ link (a search for the prompt)
when: the player hovers the link
max: 30
status: draft

What’s this?

## end-card.stats.heading
where: the heading over the all-time stats
when: the end card shows stats
max: 30
status: draft

Your all-time stats

## end-card.stats.played
where: the label under the number of days played
when: the end card shows stats
max: 14
status: draft

played

## end-card.stats.streak
where: the label under the current streak
when: the end card shows stats
max: 14
status: draft

streak

## end-card.stats.best-streak
where: the label under the best streak
when: the end card shows stats
max: 14
status: draft

best streak

## end-card.stats.avg-frames
where: the label under the average frames per day
when: the end card shows stats
max: 14
status: draft

avg frames

## end-card.stats.best-frames
where: the label under the best day's frames
when: the end card shows stats
max: 14
status: draft

best frames

