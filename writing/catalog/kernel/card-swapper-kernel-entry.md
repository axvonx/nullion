# Officer Overlook

id: card-swapper-kernel-entry · tag: DOUBLE-FETCH · kind: critter · rarity: rare · status: preliminary

also: inspector · term: double fetch

<!-- preliminary: an agent wrote these words (scripts/manual-from-cast.mjs); rewrite them, then set status: approved -->
Ticks a card as sound, then stamps whatever a quick hand has put in its place.

> A double fetch is a kernel bug: user memory is read twice, and somebody changes it between the two reads.
[A study of double fetches, USENIX](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/wang-pengfei)

## Sightings
- kernel · cast:card-swapper-kernel-entry
- kernel-entry · cast:card-swapper-kernel-entry

## Bugs
Has never thought to look twice at the thing it looks at twice.

## Rumour
keep an eye on the card between the tick and the stamp
