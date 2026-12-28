# Swap Interlock

id: ka-cas · tag: SWAP-INTERLOCK · kind: prop · rarity: common · status: preliminary

<!-- preliminary: an agent wrote these words (from the naming desk's draft); rewrite them, then set status: approved -->
Takes two keys at once, one from each side, and turns only if the first still fits.

> Compare-and-swap writes a new value only if a location still holds the expected one, as a single atomic step.

## Sightings
- kernel-arch · cast:ka-cas

## Bugs
Cannot tell that the lock was changed and then changed back.

## Rumour
check and change, with no gap between

## See also
- ka-spinlock
