# Scope: Name a keyboard key
id: keyboard-key · by: claude (draft: the owner may veto any line)

A single named key on a computer keyboard, current or historical, as it is named in keyboard standards, operating-system key tables, hardware documentation or keyboard-layout sources: the physical or logical key itself, not what it types in one layout and not a chord. It covers keys from any platform (PC, Mac, Unix workstation, terminal, mainframe, home computer) and any script or locale, so long as the key has a name people use.

## Sub-kinds
- editing and whitespace keys: Enter, Return, Backspace, Delete, Insert, Tab, Space bar
- modifier keys: Shift, Ctrl, Alt, AltGr, Meta, Super, Hyper, Option, Command, Fn
- lock keys: Caps Lock, Num Lock, Scroll Lock, Shift Lock
- navigation keys: Home, End, Page Up, Page Down, arrow keys
- system and control keys: Escape, Print Screen, SysRq, Pause/Break, Break, Menu, Compose, Help, Clear
- function keys: F1-F12, F13-F24, and historical extras such as Again, Props, Undo, Front, Stop on Sun keyboards
- keypad keys: keypad Enter, keypad Plus, keypad Decimal, keypad Clear
- media and hotkey keys: Volume Up, Mute, Play/Pause, Eject, Calculator, Browser Back, Sleep
- IME and international keys: Henkan, Muhenkan, Hangul, Hanja, Kana, Eisu, Zenkaku/Hankaku
- punctuation and symbol keys when they have a key name of their own: Backtick, Grave, Tilde key, Backslash, Semicolon

## In
- Any key with a name in a real keyboard source, current or historical: Sun Props, Symbolics Hyper, Apple Command, ZX Spectrum Symbol Shift.
- Logical key names from standards and OS tables (USB HID usage names, X11 keysyms, DOM `KeyboardEvent.key` values) when they name a key players would recognise.
- A key by the name people use for it (Windows key, Super) even if vendors label it differently.
- Keys of terminals and mainframes, such as 3270 PF keys, PA keys, and ATTN.
- Letter, digit and punctuation keys, named as keys.

## Out
- Key combinations and chords (Ctrl+Alt+Delete, Alt+Tab, Cmd+C, SysRq magic combinations).
- Keyboard layouts (QWERTY, Dvorak, Colemak, AZERTY) and keyboard form factors (ISO, ANSI, TKL, 60%).
- Switches and keycap profiles (Cherry MX, Alps, buckling spring, topre).
- Individual keycodes, scancodes, and constants as such (KEY_ENTER, VK_RETURN, 0x28): name the key, not the symbol.
- Key actions and states (key repeat, dead key behaviour, key rollover).
- Other input devices and parts of them: mouse buttons, touch bar, game controller buttons, on-screen keyboards as a whole.
- Per-layout characters (the key that types "é" on one layout) and one-off custom remaps.
- Keyboard models and brands (Model M, Happy Hacking Keyboard).

## Examples
- off-by-one: Enter, Escape, Shift, Space bar, Tab
- npe: Backspace, Caps Lock, Ctrl, Delete, F5
- leak: Print Screen, Num Lock, AltGr, Home, Page Down
- race: Scroll Lock, Pause/Break, Menu, Insert, Compose
- heisenbug: SysRq, Henkan, Hyper, Muhenkan, F24
