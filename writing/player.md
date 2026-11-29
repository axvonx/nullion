# Player menu

The player menu, opened from the cursor icon in the top-left dock: six tabs styled after `/proc/self`. The style is
flavour only; labels stay plain English. Debug-only for now (the Real/Sample switch and "sample data" tag are debug
UI and stay in code).

## player.title
where: the player menu's title bar
when: the menu is open
max: 20
status: draft

/proc/self

## player.tab.you
where: the first tab of the player menu
when: the menu is open
max: 14
status: draft

You

## player.tab.history
where: the second tab of the player menu
when: the menu is open
max: 14
status: draft

History

## player.tab.achievements
where: the third tab of the player menu
when: the menu is open
max: 14
status: draft

Achievements

## player.tab.cursor
where: the fourth tab of the player menu (cosmetics)
when: the menu is open
max: 14
status: draft

Cursor

## player.tab.consumables
where: the fifth tab of the player menu
when: the menu is open
max: 14
status: draft

Consumables

## player.tab.tapes
where: the sixth tab of the player menu (finished Endless runs)
when: the menu is open
max: 14
status: draft

Tapes

## player.path.you
where: the dim shell line above the You tab's content
when: the You tab is shown
max: 30
status: draft

$ cat /proc/self/status

## player.path.history
where: the dim shell line above the History tab's content
when: the History tab is shown
max: 30
status: draft

$ cat /proc/self/maps

## player.path.achievements
where: the dim shell line above the Achievements tab's content
when: the Achievements tab is shown
max: 30
status: draft

$ cat /proc/self/capabilities

## player.path.cursor
where: the dim shell line above the Cursor tab's content
when: the Cursor tab is shown
max: 30
status: draft

$ cat /proc/self/personality

## player.path.consumables
where: the dim shell line above the Consumables tab's content
when: the Consumables tab is shown
max: 30
status: draft

$ cat /proc/self/limits

## player.path.tapes
where: the dim shell line above the Tapes tab's content
when: the Tapes tab is shown
max: 30
status: draft

$ ls /proc/self/fd

## player.empty.none
where: the You and History tabs, in place of stats
when: no daily stack has been finished yet
max: 40
status: draft

No finished days yet.

## player.empty.invalid
where: the You and History tabs, in place of stats
when: the stored stats record can't be parsed
max: 120
vars: {reason}
status: draft

Your stats record can't be read: {reason}

## player.you.kicker
where: the You tab's headline, small, above the deepest layer's name
when: the You tab is shown
max: 24
status: draft

Deepest you've gone

## player.you.rarest
where: the You tab's headline, under the deepest layer's name
when: the player has at least one accepted answer
max: 40
vars: {tier}
status: draft

Rarest answer: {tier}

## player.you.played
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Days played

## player.you.streak
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Current streak

## player.you.best-streak
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Best streak

## player.you.in-a-row
where: the value of the streak rows on the You tab
when: the You tab is shown
max: 20
vars: {n}
status: draft

{n} in a row

## player.you.deepest
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Deepest daily

## player.you.average
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Average depth

## player.you.frames
where: the value of the depth rows on the You tab
when: the You tab is shown
max: 20
vars: {n}
status: draft

{n} frames

## player.you.bitflips
where: a stat row on the You tab: how many Bit Flip answers
when: the You tab is shown
max: 24
status: draft

Bit Flips

## player.you.womm
where: a stat row on the You tab: how many Works on my machine answers
when: the You tab is shown
max: 24
status: draft

Works on my machine

## player.you.endless
where: a stat row on the You tab
when: the You tab is shown
max: 24
status: draft

Best Endless run

## player.you.endless-none
where: the value of the Best Endless run row
when: no Endless run has finished yet
max: 20
status: draft

none yet

## player.you.endless-invalid
where: under the stat rows on the You tab
when: the stored Endless best couldn't be read and was removed
max: 140
vars: {reason}
status: draft

Your Endless best couldn't be read and was removed: {reason}

## player.history.depth
where: the History tab's heading over the bar chart
when: the History tab is shown
max: 30
status: draft

Depth per day

## player.history.calendar
where: the History tab's heading over the streak calendar
when: the History tab is shown
max: 30
vars: {n}
status: draft

Last {n} days

## player.achievements.count
where: the Achievements tab, right of the hex counter
when: the Achievements tab is shown
max: 30
vars: {earned}, {total}
status: draft

{earned} of {total} earned

## player.achievements.new
where: a tag beside an achievement's name
when: it was earned since the player last opened the tab
max: 6
status: draft

NEW

## player.achievements.hidden
where: an achievement's name
when: it is a hidden achievement the player hasn't earned
max: 6
status: draft

???

## player.cursor.hat
where: the Cursor tab's heading over the hat choices
when: the Cursor tab is shown
max: 16
status: draft

Hat

## player.cursor.brackets
where: the Cursor tab's heading over the bracket colour choices
when: the Cursor tab is shown
max: 16
status: draft

Brackets

## player.cursor.limited
where: a tag on a cosmetic
when: it is free for everyone for a limited time
max: 8
status: draft

limited

## player.cursor.kept
where: a tag on a cosmetic
when: the player made it permanent by finding its easter egg
max: 8
status: draft

kept

## player.cursor.note
where: under the cosmetic choices on the Cursor tab
when: the Cursor tab is shown
max: 120
status: draft

Limited items are free for everyone for a while. Kept ones were made yours by an easter egg.

## player.consumables.scope
where: the top of the Consumables tab
when: the Consumables tab is shown
max: 60
status: draft

Used in Endless and True Endless.

## player.consumables.ready
where: a consumable card's count
when: it is an unlock rather than a count (Fast-dive)
max: 8
status: draft

ready

## player.tapes.empty
where: the Tapes tab
when: no Endless run has finished yet
max: 60
status: draft

Every finished Endless run becomes a tape here.

## player.tapes.name
where: a tape's label on the Tapes tab
when: the Tapes tab is shown
max: 16
vars: {n}
status: draft

Tape #{n}

## player.tapes.landauer
where: under a tape's label
when: the run reached the Landauer limit
max: 50
vars: {date}
status: draft

Landauer limit {sq} {date}

## player.tapes.panic
where: under a tape's label
when: the run ended in a kernel panic
max: 70
vars: {layer}, {date}
status: draft

Kernel panic in {layer} {sq} {date}

## player.tapes.play
where: the button beside a tape
when: its backtrace is folded
max: 12
status: draft

Play back

## player.tapes.eject
where: the button beside a tape
when: its backtrace is open
max: 12
status: draft

Eject

## player.tapes.more
where: the end of an open tape's backtrace
when: the run had more rounds than are shown
max: 24
vars: {n}
status: draft

+{n} more

## player.tapes.timeout
where: a backtrace row on a tape
when: that round timed out
max: 16
status: draft

timed out

## player.tapes.heart
where: the right of a timed-out backtrace row
when: that round timed out
max: 12
status: draft

−1 heart
