# Scope: Name a built-in Mac or Windows alert sound
id: system-sound · by: claude (draft: the owner may veto any line)

A named alert, startup or event sound that shipped with macOS (including Mac OS X), classic Mac OS or Windows, answered by its file name or by the name shown in the system's sound settings. Any version of those systems counts, current or historical. The answer must be a name, not a description of a noise.

## Sub-kinds
- macOS alert sounds: Basso, Blow, Bottle, Frog, Funk, Glass, Hero, Morse, Ping, Pop, Purr, Sosumi, Submarine, Tink, and their newer menu names (Boop, Breeze, Bubble, Crystal, Funky, Heroine, Jump, Mezzo, Pebble, Pluck, Pong, Sonar, Sonumi, Submerge)
- classic Mac OS alert sounds: Simple Beep, Sosumi, Quack, Wild Eep, Droplet, Indigo, Clink-Klank, Monkey, ChuToy, Logjam
- Mac startup sounds: the Mac startup chime, the Chimes of Death
- Windows sound files: tada, ding, chord, chimes, notify, recycle, ringin, ringout, Windows Error, Windows XP Ding
- Windows startup and shutdown sounds: The Microsoft Sound, Windows XP Startup, Windows XP Shutdown
- Windows event names from the sound settings: Critical Stop, Exclamation, Asterisk, Default Beep

## In
- Every sound in macOS /System/Library/Sounds, including Blow, Morse, Pop, Hero and Glass, under either the file name or the menu name.
- Named alert sounds of any classic Mac OS version, including Sosumi, Quack and Wild Eep.
- Windows Media sound names from any Windows version, including The Microsoft Sound, tada, Ding and Chord.
- Critical Stop, Exclamation, Asterisk and Default Beep: these are the names Windows shows in its sound settings.
- "Windows error sound": counts as Windows Error, a shipped file name.
- "Mac startup chime" and "Windows startup sound": each names a specific built-in sound.
- Names match regardless of case, with or without the file extension or a leading "the", and in singular or plural ("chime" counts as Chimes).

## Out
- Generic descriptors (beep, bell, buzz, notification, alert, error): they name no particular sound. "Simple Beep", "Default Beep" and "Chimes" are official names and count.
- BEL, \a, the terminal bell and "system bell": a control character or mechanism, not a named Mac or Windows sound file or menu entry.
- POST beep, BIOS or PC-speaker beep codes: firmware signals, not sounds shipped with the operating system.
- Console startup sounds: not Mac or Windows.
- Tri-tone and other iOS or Android sounds: phone sounds.
- Pixie Dust: a phone notification sound, not a Mac or Windows one.
- dialog-error and other freedesktop or Linux sound names: other platforms.
- Sounds from apps or games (AOL's "You've Got Mail", ICQ's "uh-oh", Minesweeper's sounds).
- Sound schemes, folders and settings (Windows Default, NoSounds, the Sound control panel): not individual sounds.

## Examples
- off-by-one: tada, Mac startup chime, ding, Sosumi, Basso
- npe: The Microsoft Sound, Funk, Glass, Ping, chimes
- leak: Submarine, Critical Stop, chord, Hero, Bottle
- race: Quack, Wild Eep, Blow, Tink, Asterisk
- heisenbug: Clink-Klank, ChuToy, Logjam, ringout, Chimes of Death
