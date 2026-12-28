# Card Catalog

The Card Catalog as a cabinet of drawers: the wheel that chooses one, the drawer, a card lifted from it, and a page.

## cabinet.wheel.label
where: the wheel of drawer names in the Card Catalog, read out by a screen reader
when: the wheel gets the keyboard focus
status: draft

Drawers

## cabinet.wheel.sealed
where: the wheel of drawer names in the Card Catalog, read out by a screen reader
when: the wheel is turned to a drawer whose layer the player has not reached yet
vars: {name}
status: draft

{name}, sealed

## cabinet.page.back
where: the button at the top of a page in the Card Catalog
when: a page is open
status: draft

Back to the drawer

## cabinet.page.head
where: the running head of both leaves of a page in the Card Catalog, beside the man tag
when: a page is open
status: draft

Card Catalog

## cabinet.page.caption
where: a page in the Card Catalog, under the picture
when: viewing the page of something logged
vars: {name}, {layer}
status: draft

{name} as observed in {layer}.

## cabinet.page.rate-days
where: a page in the Card Catalog, pencilled after the rarity
when: viewing the page of something logged that is also seen in the Daily, with a measured rate
vars: {rate}
status: draft

{rate} of days

## cabinet.page.rate-runs
where: a page in the Card Catalog, pencilled after the rarity
when: viewing the page of something logged that is seen only in Endless, with a measured rate
vars: {rate}
status: draft

{rate} of runs

## cabinet.page.rate-questions
where: a page in the Card Catalog, pencilled after the rarity
when: viewing a logged topic-bound prop that appears with its questions
status: draft

comes with its questions

## cabinet.page.sealed
where: a page in the Card Catalog: a figure, a cell of the habitat strip under the mouse, or the picture's place
when: it stands for a layer the player has not reached yet
status: draft

Sealed

## cabinet.page.name
where: a page in the Card Catalog, section heading
when: viewing the page of something logged
status: draft

Name

## cabinet.page.habitat
where: a page in the Card Catalog, section heading over the strip of layers
when: viewing the page of something logged
status: draft

Habitat

## cabinet.page.behavior
where: a page in the Card Catalog, section heading
when: viewing the page of a layer's own species
status: draft

Behavior

## cabinet.page.description
where: a page in the Card Catalog, section heading
when: viewing the page of something logged
status: draft

Description

## cabinet.page.bugs
where: a page in the Card Catalog, section heading
when: viewing the page of something logged that has a bugs line
status: draft

Bugs

## cabinet.page.see-also
where: a page in the Card Catalog, section heading over links to other pages
when: viewing the page of something logged that refers to others the player has found or could find
status: draft

See also

## cabinet.page.not-found
where: a page in the Card Catalog, a link under See also, in place of a name
when: the page refers to something not logged yet that lives in a layer the player has reached
status: draft

Not found yet

## cabinet.page.lives-in
where: the strip of layers on a page in the Card Catalog, read out by a screen reader
when: viewing the page of something logged; {layers} is a list such as "Kernel, Drivers, and 3 sealed layers"
vars: {layers}
status: draft

Lives in {layers}

## cabinet.page.sealed-layer
where: the end of the list in cabinet.page.lives-in
when: it also lives in one layer the player has not reached yet
status: draft

1 sealed layer

## cabinet.page.sealed-layers
where: the end of the list in cabinet.page.lives-in
when: it also lives in several layers the player has not reached yet
vars: {count}
status: draft

{count} sealed layers

## cabinet.page.blank
where: a page in the Card Catalog, in place of its words
when: viewing the page of something not logged yet
status: draft

This page intentionally left blank.

## cabinet.page.logged
where: the rubber stamp on a page in the Card Catalog, in place of the date
when: it was logged before the manual noted dates
status: draft

Logged

## cabinet.page.found-during
where: a page in the Card Catalog, pencilled under the date stamp
when: it was logged during a prompt
vars: {prompt}
status: draft

found during “{prompt}” ✓

## cabinet.loading
where: the Card Catalog, in place of its drawers
when: it was opened and its files are still on their way
status: draft

Opening the drawers…

## cabinet.missing
where: the Card Catalog, in place of its drawers
when: its files did not arrive
status: draft

The catalog did not arrive. Close it and open it again; if that does not help, reload the page.

## cabinet.search.label
where: the search line of the Card Catalog, at its head and over the game (/ or Ctrl/⌘ + K), read out by a screen reader
when: it gets the keyboard focus
status: draft

Search the Card Catalog

## cabinet.search.placeholder
where: the search line of the Card Catalog, at its head and over the game
when: nothing is typed in it
max: 26
status: draft

Name, layer or rarity

## cabinet.search.clear
where: the button at the end of the search line at the head of the Card Catalog
when: something is typed in the line
max: 6
status: draft

Clear

## cabinet.search.new
where: the button beside the search line at the head of the Card Catalog, which lists the pages with something new
when: something was logged whose page has not been looked at since
max: 11
vars: {count}
status: draft

New {count}

## cabinet.search.results
where: the results of a search in the Card Catalog, read out by a screen reader
when: they get the keyboard focus
status: draft

Results

## cabinet.search.one
where: over the results of a search in the Card Catalog
when: there is one
status: draft

1 page

## cabinet.search.count
where: over the results of a search in the Card Catalog
when: there are several, and all are shown
vars: {count}
status: draft

{count} pages

## cabinet.search.first
where: over the results of a search in the Card Catalog
when: there are more than it shows
vars: {count}, {shown}
status: draft

{count} pages, the first {shown} shown

## cabinet.search.none
where: over the place of the results of a search in the Card Catalog
when: there are none
status: draft

Nothing matches.

## cabinet.search.sealed-one
where: beside the number of results of a search in the Card Catalog
when: one layer has not been reached yet; what lives only there is not searched
status: draft

1 layer still sealed

## cabinet.search.sealed
where: beside the number of results of a search in the Card Catalog
when: several layers have not been reached yet; what lives only there is not searched
vars: {count}
status: draft

{count} layers still sealed

## cabinet.close
where: the × at the top of the Card Catalog, read out by a screen reader
when: the manual is open
status: draft

Close the Card Catalog

## cabinet.filing.label
where: the switch at the head of the Card Catalog, read out by a screen reader
when: a drawer is open
status: draft

File by

## cabinet.filing.layer
where: the switch at the head of the Card Catalog: one drawer for each layer
when: a drawer is open
max: 8
status: draft

Layer

## cabinet.filing.name
where: the switch at the head of the Card Catalog: one drawer for each letter
when: a drawer is open
max: 8
status: draft

A to Z

## cabinet.filing.rarity
where: the switch at the head of the Card Catalog: one drawer for each rarity
when: a drawer is open
max: 8
status: draft

Rarity

## cabinet.sort.label
where: the switch beside a drawer's name in the Card Catalog, read out by a screen reader
when: a drawer is open
status: draft

Order

## cabinet.sort.name
where: the switch beside a drawer's name in the Card Catalog: its cards by name
when: a drawer is open
max: 8
status: draft

Name

## cabinet.sort.rarity
where: the switch beside a drawer's name in the Card Catalog: its rarest cards first
when: a drawer is open
max: 8
status: draft

Rarest

## cabinet.drawer.unfound
where: the last drawer when the manual is filed A to Z or by rarity
when: something visible has not been found
max: 20
status: draft

Not found

## cabinet.drawer.empty
where: a drawer of the Card Catalog, in place of cards
when: nothing lies in it, such as a rarity nothing found has
status: draft

Nothing is filed here yet.

## cabinet.strip.label
where: the letters down the side of a drawer in the Card Catalog, read out by a screen reader
when: they get the keyboard focus
status: draft

Letters

## cabinet.sealed.heading
where: a drawer of the Card Catalog, in place of cards
when: its layer has not been reached yet
status: draft

This drawer is sealed.

## cabinet.sealed.daily
where: a sealed drawer of the Card Catalog, under the heading
when: its layer is only in the Daily
vars: {daily}
status: draft

Reach {daily} stack frames in the Daily to open it.

## cabinet.sealed.endless
where: a sealed drawer of the Card Catalog, under the heading
when: its layer is only in Endless
vars: {endless}
status: draft

Reach {endless} stack frames in Endless to open it.

## cabinet.sealed.both
where: a sealed drawer of the Card Catalog, under the heading
when: its layer is in the Daily and in Endless
vars: {daily}, {endless}
status: draft

Reach {daily} stack frames in the Daily, or {endless} in Endless, to open it.

## cabinet.card.new
where: a card in a drawer of the Card Catalog, read out by a screen reader
when: its page has not been looked at since something was logged
vars: {name}
status: draft

{name}, new

## cabinet.card.open
where: the button on a card lifted from a drawer of the Card Catalog
when: a card is lifted
status: draft

Open its page

## cabinet.card.back
where: the button under a card lifted from a drawer of the Card Catalog
when: a card is lifted
status: draft

Put it back

## cabinet.card.previous
where: the ‹ under a card lifted from a drawer of the Card Catalog, read out by a screen reader
when: a card is lifted
status: draft

The one before

## cabinet.card.next
where: the › under a card lifted from a drawer of the Card Catalog, read out by a screen reader
when: a card is lifted
status: draft

The next one

## cabinet.intro.tag
where: the first card of the first drawer of the Card Catalog
when: the manual is filed by layer
status: draft

intro(7)

## cabinet.intro.name
where: the card intro(7), its heading
when: it is lifted
status: draft

intro — how to read this manual

## cabinet.intro.description
where: the card intro(7), first paragraph
when: it is lifted
status: draft

Each drawer is one layer of the stack. A drawer stays sealed until your cursor has reached its layer.

## cabinet.intro.logging
where: the card intro(7), second paragraph
when: it is lifted
status: draft

Log what you see by clicking it while you dive. Each page is stamped with the day you first saw it.

## cabinet.intro.rarity
where: the card intro(7), third paragraph
when: it is lifted
status: draft

The word on a card says how often a thing turns up: common, uncommon, rare, epic, legendary, mythic. Error is for what should not be there at all. Everyone’s stack holds the same things on a given day.

## cabinet.wall.label
where: the wall of drawers in the Card Catalog, read out by a screen reader
when: it gets the keyboard focus
status: draft

The drawers

## cabinet.wall.nothing
where: the wall of drawers in the Card Catalog, the only label on it
when: nothing is to be shown: no search result, or nothing new
max: 20
status: draft

Nothing here

## cabinet.wall.invite
where: written on the line over the wall of drawers in the Card Catalog
when: nothing is typed there
max: 24
status: draft

look for something

## cabinet.wall.file-by
where: written on the dial beside the wall of drawers in the Card Catalog
when: the dial is in sight
max: 12
status: draft

file by

## cabinet.wall.latch
where: the latch beside the wall of drawers in the Card Catalog, read out by a screen reader; on a phone a button under the wall, over what it shows
when: it gets the keyboard focus, or on a phone
max: 8
status: draft

Show

## cabinet.wall.order
where: the switch beside the wall of drawers in the Card Catalog, read out by a screen reader
when: it gets the keyboard focus
status: draft

Order

## cabinet.bar.go-to
where: a button under the wall of drawers in the Card Catalog, over the name of the layer it is at; it lists them all
when: on a phone
max: 10
status: draft

Go to

## cabinet.bar.sort
where: a button under the wall of drawers in the Card Catalog, over how it is filed
when: on a phone
max: 8
status: draft

Sort

## cabinet.bar.close
where: the dark part over a list at the bottom of the Card Catalog, read out by a screen reader
when: on a phone, while one of its lists is up
status: draft

Close

## cabinet.filing.date
where: the dial beside the wall of drawers in the Card Catalog: the newest finds first
when: the dial is in sight
max: 8
status: draft

Date

## cabinet.which.all
where: the latch beside the wall of drawers in the Card Catalog: every drawer
when: the latch is in sight
max: 8
status: draft

All

## cabinet.which.found
where: the latch beside the wall of drawers in the Card Catalog: only what was found
when: the latch is in sight
max: 8
status: draft

Found

## cabinet.which.new
where: the latch beside the wall of drawers in the Card Catalog: only what was logged since its page was last looked at
when: the latch is in sight
max: 11
vars: {count}
status: draft

New {count}

## cabinet.order.top
where: the switch beside the wall of drawers in the Card Catalog, on two lines
when: filed by layer
max: 14
status: draft

Top first

## cabinet.order.deep
where: the switch beside the wall of drawers in the Card Catalog, on two lines
when: filed by layer, the other way round
max: 14
status: draft

Deep first

## cabinet.order.a
where: the switch beside the wall of drawers in the Card Catalog, on two lines
when: filed A to Z
max: 14
status: draft

A first

## cabinet.order.z
where: the switch beside the wall of drawers in the Card Catalog, on two lines
when: filed A to Z, the other way round
max: 14
status: draft

Z first

## cabinet.order.common
where: the switch beside the wall of drawers in the Card Catalog, on two lines
when: filed by rarity
max: 14
status: draft

Common first

## cabinet.order.rare
where: the switch beside the wall of drawers in the Card Catalog, on two lines
when: filed by rarity, the other way round
max: 14
status: draft

Rare first

## cabinet.order.newest
where: the switch beside the wall of drawers in the Card Catalog, on two lines
when: filed by date
max: 14
status: draft

Newest first

## cabinet.order.oldest
where: the switch beside the wall of drawers in the Card Catalog, on two lines
when: filed by date, the other way round
max: 14
status: draft

Oldest first

## cabinet.date.today
where: the label before a group of drawers in the Card Catalog, filed by date
when: something was first logged today
max: 14
status: draft

Today

## cabinet.date.week
where: the label before a group of drawers in the Card Catalog, filed by date
when: something was first logged in the last seven days
max: 14
status: draft

This week

## cabinet.date.month
where: the label before a group of drawers in the Card Catalog, filed by date
when: something was first logged in the last thirty days
max: 14
status: draft

This month

## cabinet.date.earlier
where: the label before a group of drawers in the Card Catalog, filed by date
when: something was first logged before that, or before the manual noted dates
max: 14
status: draft

Earlier

## cabinet.label.found
where: written on the label of a layer in the Card Catalog
when: the layer was reached
max: 24
vars: {found}, {count}
status: draft

found {found} of {count}

## cabinet.label.sealed
where: written on the label of a layer in the Card Catalog
when: the layer has not been reached yet
max: 22
status: draft

sealed

## cabinet.label.one
where: written on the label before a group of drawers in the Card Catalog
when: there is one drawer
max: 22
status: draft

one drawer

## cabinet.label.count
where: written on the label before a group of drawers in the Card Catalog
when: there are several drawers
max: 22
vars: {count}
status: draft

{count} drawers

## cabinet.label.unfound
where: written on the label before the drawers of what was not found, in the Card Catalog
when: the manual is not filed by layer
max: 22
status: draft

still out there

## cabinet.label.none
where: written on the label that says nothing is here, in the Card Catalog
when: nothing is to be shown
max: 22
status: draft

not a thing

## cabinet.slip.elsewhere
where: a slip of paper that comes out of a locked drawer in the Card Catalog
when: what lives there was found, but in another layer
max: 80
status: draft

you know this one, but not from here

## cabinet.slip.nothing
where: a slip of paper that comes out of a locked drawer in the Card Catalog
when: what lives there was not found, and there is no rumour of it
max: 80
status: draft

nobody has seen this one

## cabinet.page.shut
where: the brass plate under an open drawer in the Card Catalog
when: a drawer is open
max: 16
status: draft

Push it back

## cabinet.page.note
where: the page in an open drawer of the Card Catalog, section heading
when: the page of something logged
max: 24
status: draft

In real life

## cabinet.page.layers
where: the page in an open drawer of the Card Catalog, section heading
when: it lives in several layers, and was not met in all of them
max: 24
status: draft

Lives in

## cabinet.page.to-meet
where: the page in an open drawer of the Card Catalog, under Lives in
when: it lives in several layers, and was not met in all of them
vars: {count}, {left}
status: draft

{count} layers, {left} still to meet it in

## cabinet.guide.tag
where: the first drawer of the wall in the Card Catalog, beside the name of its page
when: it is open
max: 20
status: draft

start here

## cabinet.guide.hand
where: written on the card of the first drawer in the Card Catalog
when: the manual is filed by layer
max: 20
status: draft

read me
