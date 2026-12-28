# Notices

The dismissible notice bar at the top of the page.

## notices.daily.invalid
where: the dismissible notice bar at the top of the page (an error)
when: the page loads and today’s saved game is unreadable
max: 140
vars: {reason}
status: draft

Your stack for today could not be restored ({reason}). Restarting the unwind.

## notices.daily.resumed
where: the dismissible notice bar at the top of the page
when: the page loads and today’s unfinished game is restored
max: 100
status: draft

Resuming today's stack. The clock was ticking while you were away.

## notices.loading.skipped
where: the dismissible notice bar, under the game's name on the title, at the top of the page in Endless
when: the player pressed Skip loading; the room goes on being drawn in sight
max: 60
status: owner

Skipping loading. Expect brief instability.

## notices.endless.waiting
where: the dismissible notice bar at the top of the page (an error)
when: in Endless, the player has moved on but the next prompt's answers can't be fetched (no connection); it is tried again every few seconds
max: 120
status: draft

The next prompt can't be reached. Trying again; your run is saved.

## notices.stats.reset
where: the notice bar, and under the stats on the end card (an error)
when: the day is over and the saved stats were unreadable
max: 120
vars: {reason}
status: draft

Your saved stats could not be read ({reason}) and were reset.

## notices.storage.reset
where: the dismissible notice bar at the top of the page (an error)
when: saved data without a notice of its own (settings, the Endless run log or best, the Card Catalog's place) was unreadable and is reset
max: 160
vars: {reason}
status: draft

Some saved data could not be read ({reason}) and was reset.

## notices.tutorial.unavailable
where: the dismissible notice bar at the top of the page (an error)
when: the player opens How to play and its answers fail to load (usually the network)
max: 140
vars: {reason}
status: draft

How to play could not load its answers ({reason}). Try again in a moment.

## notices.manual.unreadable
where: the dismissible notice bar at the top of the page (an error)
when: the page loads and the saved Card Catalog is unreadable
max: 140
vars: {reason}
status: draft

Your Card Catalog could not be read ({reason}) and was reset.

## notices.manual.dropped
where: the dismissible notice bar at the top of the page (an error)
when: the page loads and the saved Card Catalog names pages that no longer exist
max: 200
vars: {pages}
status: draft

Some Card Catalog pages no longer exist and were removed: {pages}.

## notices.manual.dropped-many
where: the dismissible notice bar at the top of the page (an error)
when: as notices.manual.dropped, when there are more than three; three of them are named
max: 200
vars: {count}, {pages}
status: draft

{count} Card Catalog pages no longer exist and were removed, among them {pages}.

## notices.endless.invalid
where: the dismissible notice bar at the top of the page (an error)
when: Endless starts and the saved run (or the stored best) is unreadable
max: 140
vars: {reason}
status: draft

Your saved Endless run could not be restored ({reason}). Unwinding a new stack. 

## notices.endless.resumed
where: the dismissible notice bar at the top of the page
when: Endless starts and an unfinished run is restored
max: 100
status: draft

Resuming your endless run. The clock was ticking while you were away.
