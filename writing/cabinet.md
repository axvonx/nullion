# Field Manual Cabinet

The Field Manual as a cabinet of drawers: the wheel that chooses one, the drawer, a card lifted from it, and a page.

## cabinet.wheel.label
where: the wheel of drawer names in the Field Manual, read out by a screen reader
when: the wheel gets the keyboard focus
status: draft

Drawers

## cabinet.wheel.sealed
where: the wheel of drawer names in the Field Manual, read out by a screen reader
when: the wheel is turned to a drawer whose layer the player has not reached yet
vars: {name}
status: draft

{name}, sealed

## cabinet.page.back
where: the button at the top of a page in the Field Manual
when: a page is open
status: draft

Back to the drawer

## cabinet.page.head
where: the running head of both leaves of a page in the Field Manual, beside the man tag
when: a page is open
status: draft

Field Manual

## cabinet.page.caption
where: a page in the Field Manual, under the picture
when: viewing the page of something logged
vars: {name}, {layer}
status: draft

{name} as observed in {layer}.

## cabinet.page.rate-days
where: a page in the Field Manual, pencilled after the rarity
when: viewing the page of something logged that is also seen in the Daily, with a measured rate
vars: {rate}
status: draft

{rate} of days

## cabinet.page.rate-runs
where: a page in the Field Manual, pencilled after the rarity
when: viewing the page of something logged that is seen only in Endless, with a measured rate
vars: {rate}
status: draft

{rate} of runs

## cabinet.page.rate-questions
where: a page in the Field Manual, pencilled after the rarity
when: viewing a logged topic-bound prop that appears with its questions
status: draft

comes with its questions

## cabinet.page.sealed
where: a page in the Field Manual: a figure, a cell of the habitat strip under the mouse, or the picture's place
when: it stands for a layer the player has not reached yet
status: draft

Sealed

## cabinet.page.name
where: a page in the Field Manual, section heading
when: viewing the page of something logged
status: draft

Name

## cabinet.page.habitat
where: a page in the Field Manual, section heading over the strip of layers
when: viewing the page of something logged
status: draft

Habitat

## cabinet.page.behavior
where: a page in the Field Manual, section heading
when: viewing the page of a layer's own species
status: draft

Behavior

## cabinet.page.description
where: a page in the Field Manual, section heading
when: viewing the page of something logged
status: draft

Description

## cabinet.page.bugs
where: a page in the Field Manual, section heading
when: viewing the page of something logged that has a bugs line
status: draft

Bugs

## cabinet.page.see-also
where: a page in the Field Manual, section heading over links to other pages
when: viewing the page of something logged that refers to others the player has found or could find
status: draft

See also

## cabinet.page.not-found
where: a page in the Field Manual, a link under See also, in place of a name
when: the page refers to something not logged yet that lives in a layer the player has reached
status: draft

Not found yet

## cabinet.page.lives-in
where: the strip of layers on a page in the Field Manual, read out by a screen reader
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
where: a page in the Field Manual, in place of its words
when: viewing the page of something not logged yet
status: draft

This page intentionally left blank.

## cabinet.page.logged
where: the rubber stamp on a page in the Field Manual, in place of the date
when: it was logged before the manual noted dates
status: draft

Logged

## cabinet.page.found-during
where: a page in the Field Manual, pencilled under the date stamp
when: it was logged during a prompt
vars: {prompt}
status: draft

found during “{prompt}” ✓

## cabinet.loading
where: the Field Manual, in place of its drawers
when: it was opened and its files are still on their way
status: draft

Opening the drawers…

## cabinet.missing
where: the Field Manual, in place of its drawers
when: its files did not arrive
status: draft

The manual did not arrive. Close it and open it again; if that does not help, reload the page.

## cabinet.search.label
where: the search line of the Field Manual, at its head and over the game (/ or Ctrl/⌘ + K), read out by a screen reader
when: it gets the keyboard focus
status: draft

Search the Field Manual

## cabinet.search.placeholder
where: the search line of the Field Manual, at its head and over the game
when: nothing is typed in it
max: 26
status: draft

Name, layer or rarity

## cabinet.search.clear
where: the button at the end of the search line at the head of the Field Manual
when: something is typed in the line
max: 6
status: draft

Clear

## cabinet.search.new
where: the button beside the search line at the head of the Field Manual, which lists the pages with something new
when: something was logged whose page has not been looked at since
max: 11
vars: {count}
status: draft

New {count}

## cabinet.search.results
where: the results of a search in the Field Manual, read out by a screen reader
when: they get the keyboard focus
status: draft

Results

## cabinet.search.one
where: over the results of a search in the Field Manual
when: there is one
status: draft

1 page

## cabinet.search.count
where: over the results of a search in the Field Manual
when: there are several, and all are shown
vars: {count}
status: draft

{count} pages

## cabinet.search.first
where: over the results of a search in the Field Manual
when: there are more than it shows
vars: {count}, {shown}
status: draft

{count} pages, the first {shown} shown

## cabinet.search.none
where: over the place of the results of a search in the Field Manual
when: there are none
status: draft

Nothing matches.

## cabinet.search.sealed-one
where: beside the number of results of a search in the Field Manual
when: one layer has not been reached yet; what lives only there is not searched
status: draft

1 layer still sealed

## cabinet.search.sealed
where: beside the number of results of a search in the Field Manual
when: several layers have not been reached yet; what lives only there is not searched
vars: {count}
status: draft

{count} layers still sealed

## cabinet.close
where: the × at the top of the Field Manual, read out by a screen reader
when: the manual is open
status: draft

Close Field Manual

## cabinet.filing.label
where: the switch at the head of the Field Manual, read out by a screen reader
when: a drawer is open
status: draft

File by

## cabinet.filing.layer
where: the switch at the head of the Field Manual: one drawer for each layer
when: a drawer is open
max: 8
status: draft

Layer

## cabinet.filing.name
where: the switch at the head of the Field Manual: one drawer for each letter
when: a drawer is open
max: 8
status: draft

A to Z

## cabinet.filing.rarity
where: the switch at the head of the Field Manual: one drawer for each rarity
when: a drawer is open
max: 8
status: draft

Rarity

## cabinet.sort.label
where: the switch beside a drawer's name in the Field Manual, read out by a screen reader
when: a drawer is open
status: draft

Order

## cabinet.sort.name
where: the switch beside a drawer's name in the Field Manual: its cards by name
when: a drawer is open
max: 8
status: draft

Name

## cabinet.sort.rarity
where: the switch beside a drawer's name in the Field Manual: its rarest cards first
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
where: a drawer of the Field Manual, in place of cards
when: nothing lies in it, such as a rarity nothing found has
status: draft

Nothing is filed here yet.

## cabinet.strip.label
where: the letters down the side of a drawer in the Field Manual, read out by a screen reader
when: they get the keyboard focus
status: draft

Letters

## cabinet.sealed.heading
where: a drawer of the Field Manual, in place of cards
when: its layer has not been reached yet
status: draft

This drawer is sealed.

## cabinet.sealed.daily
where: a sealed drawer of the Field Manual, under the heading
when: its layer is only in the Daily
vars: {daily}
status: draft

Reach {daily} stack frames in the Daily to open it.

## cabinet.sealed.endless
where: a sealed drawer of the Field Manual, under the heading
when: its layer is only in Endless
vars: {endless}
status: draft

Reach {endless} stack frames in Endless to open it.

## cabinet.sealed.both
where: a sealed drawer of the Field Manual, under the heading
when: its layer is in the Daily and in Endless
vars: {daily}, {endless}
status: draft

Reach {daily} stack frames in the Daily, or {endless} in Endless, to open it.

## cabinet.card.new
where: a card in a drawer of the Field Manual, read out by a screen reader
when: its page has not been looked at since something was logged
vars: {name}
status: draft

{name}, new

## cabinet.card.open
where: the button on a card lifted from a drawer of the Field Manual
when: a card is lifted
status: draft

Open its page

## cabinet.card.back
where: the button under a card lifted from a drawer of the Field Manual
when: a card is lifted
status: draft

Put it back

## cabinet.card.previous
where: the ‹ under a card lifted from a drawer of the Field Manual, read out by a screen reader
when: a card is lifted
status: draft

The one before

## cabinet.card.next
where: the › under a card lifted from a drawer of the Field Manual, read out by a screen reader
when: a card is lifted
status: draft

The next one

## cabinet.intro.tag
where: the first card of the first drawer of the Field Manual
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
