# Deli Counter

id: ke-fdtable · tag: FD-TICKET · kind: prop · rarity: common · status: preliminary

also: FD Ticket Dispenser · term: file descriptor

<!-- preliminary: an agent wrote these words (from the naming desk's draft); rewrite them, then set status: approved -->
A red ticket dispenser under a sign that says three.

> When a Linux program opens a file it gets a number, the lowest that is not already in use.
[open(2), Linux manual](https://man7.org/linux/man-pages/man2/open.2.html)

## Sightings
- kernel-vfs · cast:ke-fdtable

## Bugs
Numbers 0, 1 and 2 were taken before it opened.

## Rumour
take a number; the first one is rarely a 1
