# Field Manual Binder

The Field Manual binder’s framing copy: intro page, pencil notes, sealed-chapter messages, captions, and empty states.

## binder.intro.name
where: Field Manual intro page, under NAME
when: reading the intro page of the Field Manual
status: draft

intro — how to read this manual

## binder.intro.description
where: Field Manual intro page, first paragraph under DESCRIPTION
when: reading the intro page of the Field Manual
status: draft

Each chapter is one layer of the stack. A chapter stays sealed until your cursor has reached its layer.

## binder.intro.logging
where: Field Manual intro page, second paragraph under DESCRIPTION
when: reading the intro page of the Field Manual
status: draft

Log what you see by clicking it while you dive. Each page is stamped with the day you first saw it.

## binder.intro.rarity
where: Field Manual intro page, under RARITY
when: reading the intro page of the Field Manual
status: draft

The word under a figure says how often a thing turns up: common, uncommon, rare, epic, legendary, mythic. Error is for what should not be there at all. Everyone’s stack holds the same things on a given day.

## binder.intro.see-also
where: Field Manual intro page, under SEE ALSO
when: reading the intro page of the Field Manual
status: draft

The index, at the back.

## binder.notes.pencilled
where: Field Manual notes page opposite Contents, in pencil handwriting
when: reading the front-matter spread of the Field Manual
status: draft

the deeper it goes, the stranger the wildlife.

## binder.sealed.heading
where: Field Manual sealed chapter spread, main line
when: opening a chapter whose layer the player has not reached yet
status: draft

The pages of this chapter are sealed.

## binder.sealed.reach
where: Field Manual sealed chapter spread, sub-line under the heading
when: opening a chapter whose layer the player has not reached yet
vars: {layer}
status: draft

Reach {layer} to open them.

## binder.title.logged-count
where: Field Manual title page, pencilled count under the title
when: the player has logged at least one entry
vars: {count}
status: draft

{count} logged so far

## binder.contents.gloss
where: Field Manual Contents page, footnote under the chapter list
when: viewing the table of contents
status: draft

Boxes are the entries filed in each chapter; filled ones are logged.

## binder.divider.sealed
where: Field Manual chapter divider page, subtitle under the chapter name
when: the chapter’s layer has not been reached yet
status: draft

Sealed until you reach this layer.

## binder.chapter.empty
where: Field Manual chapter listing page
when: a chapter has no entries or cross-reference stubs yet
status: draft

Nothing is filed here yet.

## binder.plate.caption
where: Field Manual entry plate page, caption text after "Figure 1-3a."
when: viewing a logged entry’s illustration plate
vars: {name}, {layer}
status: draft

{name} as observed in {layer}.

## binder.plate.rate-days
where: Field Manual entry plate page, pencilled rarity line after the rarity highlight
when: viewing a logged entry with a daily sighting rate
vars: {rate}
status: draft

{rate} of days

## binder.plate.rate-questions
where: Field Manual entry plate page, pencilled rarity line after the rarity highlight
when: viewing a logged topic-bound prop that appears with its questions
status: draft

comes with its questions

## binder.text.blank
where: Field Manual entry text page
when: viewing an entry that has not been logged yet
status: draft

This page intentionally left blank.

## binder.text.found-during
where: Field Manual entry text page, pencilled note beside the date stamp
when: the entry was logged during a specific prompt
vars: {prompt}
status: draft

found during “{prompt}” ✓

## binder.index.no-match
where: Field Manual Index page
when: the search query matches no logged entries
status: draft

No entry matches.

## binder.index.empty
where: Field Manual Index page
when: the player has not logged any entries yet
status: draft

Nothing logged yet. Click what you see while you dive.

## binder.tabs.title
where: the tab back to the title page (a ↩ precedes it)
when: the binder is open
max: 12
status: draft

Title

## binder.tabs.new-stamp
where: under the Title tab
when: exactly one stamp is unread
max: 20
vars: {count}
status: draft

{count} new stamp

## binder.tabs.new-stamps
where: under the Title tab
when: more than one stamp is unread
max: 20
vars: {count}
status: draft

{count} new stamps

## binder.tabs.contents
where: under the Title tab
when: no stamps are unread
max: 20
status: draft

and contents

## binder.tabs.index
where: the tab to the index (a → follows it)
when: the binder is open
max: 12
status: draft

Index

## binder.tabs.index-sub
where: under the Index tab
when: the binder is open
max: 20
status: draft

A–Z index

## binder.contents.sealed
where: a chapter's name on the Contents page
when: the player hasn't reached that chapter's layer
max: 50
vars: {name}
status: draft

{name} — sealed

## binder.contents.index
where: the last row of the Contents page
when: viewing the table of contents
max: 12
status: draft

Index

## binder.contents.stub-found
where: a cross-reference row in a chapter's contents
when: the entry it points to is logged
max: 60
vars: {name}, {tag}
status: draft

{name}, see {tag}

## binder.contents.stub-unfound
where: a cross-reference row in a chapter's contents
when: the entry it points to isn't logged yet
max: 40
vars: {chapter}
status: draft

???, see chapter {chapter}

## binder.index.search
where: the index's search box placeholder
when: the index page is open
max: 16
status: draft

search

## binder.volume.daily
where: a volume's spine on the shelf, its title page and spine-mark labels
when: the binder is open
max: 14
status: draft

Daily

## binder.volume.endless
where: a volume's spine on the shelf, its title page and spine-mark labels
when: the binder is open
max: 14
status: draft

Endless

## binder.volume.void
where: spine-mark labels for Volume III (its spine on the shelf stays blank until the Void exists)
when: the binder is open
max: 20
status: draft

The Nulland Void

## binder.title.volume
where: a volume's title page, under "Field Manual"
when: reading a volume's title page
max: 30
vars: {numeral}, {title}
status: draft

Volume {numeral} · {title}

## binder.shelf.spine-label
where: screen-reader label of a volume's spine on the shelf
when: the shelf is showing
vars: {numeral}, {title}
status: draft

Open Volume {numeral}, {title}

## binder.shelf.blank-label
where: screen-reader label of a blank spine on the shelf (Volume III)
when: the shelf is showing
vars: {numeral}
status: draft

Volume {numeral}, not yet written

## binder.shelf.note
where: a pencilled line under the shelf of Field Manual volumes
when: the shelf is showing
max: 60
status: draft

pick a volume.

## binder.tabs.shelf
where: the tab out to the shelf (a ↥ precedes it)
when: a volume is open
max: 12
status: draft

Shelf

## binder.tabs.shelf-sub
where: under the Shelf tab
when: a volume is open
max: 20
vars: {numeral}
status: draft

in Volume {numeral}

## binder.contents.see-volume
where: after a chapter's name on Volume II's contents, when all its pages are in Volume I
when: viewing Volume II's contents
max: 20
vars: {numeral}
status: draft

see Vol. {numeral}

## binder.plate.rate-runs
where: Field Manual entry plate page in Volume II, pencilled rarity line after the rarity highlight
when: viewing a logged Endless entry with a sighting rate
vars: {rate}
status: draft

{rate} of runs

## binder.spinemark.here
where: screen-reader label of the inked numeral in an entry's spine mark
when: viewing a logged entry's text page
vars: {numeral}, {title}
status: draft

In Volume {numeral}, {title}

## binder.spinemark.also
where: screen-reader label of a lit numeral in an entry's spine mark
when: the entry also appears in that volume
vars: {numeral}, {title}
status: draft

Also in Volume {numeral}, {title}: go there

## binder.spinemark.not
where: screen-reader label of a dark numeral in an entry's spine mark
when: the entry doesn't appear in that volume, or the volume isn't written yet
vars: {numeral}, {title}
status: draft

Not in Volume {numeral}, {title}

## binder.drawer.unfound
where: the last drawer when the manual is filed A to Z or by rarity
when: something visible has not been found
max: 20
status: draft

Not found
