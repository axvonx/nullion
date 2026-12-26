# Loading screen

While the game loads: the first room draws itself, the game's name comes down letter by letter, and the time left stands
under it in the name's own pixel font (src/ui/wordmark.ts), which has no other signs than letters, digits and # . : - ! ? /

## loading.skip
where: the button at the bottom of the loading screen
when: the game can run, but its first room is not built yet
max: 24
status: draft

Skip loading

## loading.left.some
where: under the game's name on the loading screen
when: more than a second and a half is left
max: 24
vars: {n}
status: draft

About {n} seconds

## loading.left.one
where: under the game's name on the loading screen
when: about a second is left, or less
max: 24
status: draft

About 1 second

## loading.left.long
where: under the game's name on the loading screen
when: more than 75 seconds are left
max: 24
status: draft

Over a minute
