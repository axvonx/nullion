# Swaplock

id: ka-cas · tag: SWAP-INTERLOCK · kind: prop · rarity: common · status: preliminary

also: Swap Interlock · term: compare-and-swap

<!-- preliminary: an agent wrote these words (from the naming desk's draft); rewrite them, then set status: approved -->
A padlock with a key on either side, which turns only if the first one still fits.

> Compare-and-swap writes a new value only if the place still holds the expected old one, all in one step.
[Compare-and-swap, Wikipedia](https://en.wikipedia.org/wiki/Compare-and-swap)

## Sightings
- kernel-arch · cast:ka-cas

## Bugs
Cannot tell if the lock was changed and then changed back.

## Rumour
check and change, with no gap between

## See also
- ka-spinlock
