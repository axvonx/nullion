# Settings

The Settings menu: each switch's name, stops and hints, the volume, Card Catalog, search engine and missed-guesses rows, and
the bank version's tooltip. Error messages stay in code.

## settings.sound.title
where: the Sound switch's name in Settings
when: Settings is open
max: 24
status: draft

Sound

## settings.sound.off.label
where: the Sound switch's off stop, on the switch
when: Settings is open
max: 6
status: draft

MUTE

## settings.sound.off.hint
where: under the Sound switch
when: its off stop is selected
max: 70
status: draft

All sound effects and layer ambience silenced.

## settings.sound.sfx.label
where: the Sound switch's sfx stop, on the switch
when: Settings is open
max: 6
status: draft

SFX

## settings.sound.sfx.hint
where: under the Sound switch
when: its sfx stop is selected
max: 70
status: draft

Blips, dives, and tier stings; quiet between prompts.

## settings.sound.full.label
where: the Sound switch's full stop, on the switch
when: Settings is open
max: 6
status: draft

FULL

## settings.sound.full.hint
where: under the Sound switch
when: its full stop is selected
max: 70
status: draft

Chiptune SFX plus subtle layer ambience.

## settings.autocorrect.title
where: the Typo correction switch's name in Settings
when: Settings is open
max: 24
status: draft

Typo correction

## settings.autocorrect.confirm.label
where: the Typo correction switch's confirm stop, on the switch
when: Settings is open
max: 6
status: draft

ASK

## settings.autocorrect.confirm.hint
where: under the Typo correction switch
when: its confirm stop is selected
max: 70
status: draft

Shows the corrected spelling; press Enter to submit.

## settings.autocorrect.auto.label
where: the Typo correction switch's auto stop, on the switch
when: Settings is open
max: 6
status: draft

AUTO

## settings.autocorrect.auto.hint
where: under the Typo correction switch
when: its auto stop is selected
max: 70
status: draft

Submits obvious typo fixes straight away.

## settings.motion.title
where: the Motion switch's name in Settings
when: Settings is open
max: 24
status: draft

Motion

## settings.motion.reduced.label
where: the Motion switch's reduced stop, on the switch
when: Settings is open
max: 6
status: draft

CALM

## settings.motion.reduced.hint
where: under the Motion switch
when: its reduced stop is selected
max: 70
status: draft

Static panels, calm fades, no shakes or flashes.

## settings.motion.system.label
where: the Motion switch's system stop, on the switch
when: Settings is open
max: 6
status: draft

SYS

## settings.motion.system.hint
where: under the Motion switch
when: its system stop is selected
max: 70
status: draft

Follows your OS reduced-motion setting.

## settings.motion.full.label
where: the Motion switch's full stop, on the switch
when: Settings is open
max: 6
status: draft

FULL

## settings.motion.full.hint
where: under the Motion switch
when: its full stop is selected
max: 70
status: draft

All glitches, shakes, speedlines, and floating panels.

## settings.volume.title
where: the volume row's name in Settings
when: Settings is open
max: 24
status: draft

Volume

## settings.volume.desc
where: under the volume row's name
when: Settings is open
max: 70
status: draft

Master chiptune & ambience level.

## settings.catalog.title
where: the name of the row of rarities in Settings
when: Settings is open
max: 24
status: draft

Open catalog for

## settings.catalog.some
where: under the row of rarities' name
when: at least one rarity is chosen
max: 70
status: draft

Finding one of these opens its page. The rest are just filed.

## settings.catalog.none
where: under the row of rarities' name
when: no rarity is chosen
max: 70
status: draft

Never opens by itself. Every find is still filed.

## settings.search.title
where: the search engine row's name in Settings
when: Settings is open
max: 24
status: draft

Search engine

## settings.search.desc
where: under the search engine row's name
when: Settings is open
max: 70
status: draft

Answers on the end card open a search here.

## settings.misses.title
where: the missed-guesses row's name in Settings
when: Settings is open
max: 24
status: draft

Missed guesses

## settings.misses.count
where: under the missed-guesses row's name
when: rejected or corrected guesses are stored on this device
max: 70
vars: {distinct}, {total}
status: draft

{distinct} distinct ({total} guesses) stored on this device.

## settings.misses.none
where: under the missed-guesses row's name
when: no rejected or corrected guesses are stored yet
max: 70
status: draft

None yet: rejected and corrected guesses stay on this device only.

## settings.misses.copy
where: the missed-guesses row's copy button
when: Settings is open
max: 10
status: draft

Copy

## settings.misses.copied
where: the missed-guesses row's copy button, briefly
when: the guesses were copied
max: 10
status: draft

Copied ✓

## settings.misses.failed
where: the missed-guesses row's copy button, briefly
when: copying failed (the reason shows under the name)
max: 10
status: draft

Failed

## settings.misses.failed-why
where: under the missed-guesses row's name
when: copying the guesses failed; {reason} is the browser's own
max: 70
vars: {reason}
status: draft

Could not copy ({reason}).

## settings.misses.reset
where: under the missed-guesses row's name
when: the stored guesses could not be read and were set aside
max: 90
vars: {reason}
status: draft

Log reset: {reason}.

## settings.misses.clear
where: the missed-guesses row's clear button
when: Settings is open
max: 10
status: draft

Clear

## settings.bank.tooltip
where: the tooltip on the bank version at the foot of Settings
when: the player hovers the bank version
max: 60
status: draft

The answer bank this build plays

## settings.credits.label
where: the link to the recordings' makers, after the bank version at the foot of Settings
when: Settings is open
max: 16
status: draft

sound credits
