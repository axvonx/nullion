# Spinlock

id: ka-spinlock · tag: BUSY-WHEEL · kind: prop · rarity: common · status: preliminary

also: Busy Wheel

<!-- preliminary: an agent wrote these words (from the naming desk's draft); rewrite them, then set status: approved -->
A wheel round a red padlock, always turning while somebody waits for it to open.

> Waiting in a loop for a lock pays off when the wait is short, and becomes wasteful when the lock is held for long.
[Spinlock, Wikipedia](https://en.wikipedia.org/wiki/Spinlock)

## Sightings
- kernel-arch · cast:ka-spinlock

## Bugs
Free yet, it asks, several million times a second.

## Rumour
free yet. free yet. free yet.

## See also
- ka-cas
