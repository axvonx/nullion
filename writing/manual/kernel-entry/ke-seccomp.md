# Strainer Danger

id: ke-seccomp · tag: SYSCALL-SIEVE · kind: prop · rarity: common · status: preliminary

also: Syscall Sieve · term: strict mode

<!-- preliminary: an agent wrote these words (from the naming desk's draft); rewrite them, then set status: approved -->
A yellow hopper over three sieves that lets very little fall through.

> In its strict mode, seccomp leaves a thread four calls: read, write, exit and return from a signal.
[seccomp(2), Linux manual](https://man7.org/linux/man-pages/man2/seccomp.2.html)

## Sightings
- kernel-entry · cast:ke-seccomp

## Bugs
What is caught in it is not given back.

## Rumour
the square coin never makes it to the bottom
