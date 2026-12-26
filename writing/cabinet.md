# Field Manual Cabinet

The Field Manual as a cabinet of drawers: the wheel that chooses one, and a page.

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
