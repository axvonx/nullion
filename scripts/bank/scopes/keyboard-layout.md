# Scope: Name a keyboard layout
id: keyboard-layout · by: claude (draft: the owner may veto any line)
subtitle: Key arrangements like QWERTY or Dvorak, not sizes like 60%, shapes like ANSI, or keyboard models

A named arrangement of keys that maps physical keys to characters or symbols, whether standard, national, ergonomic, historical or script-specific. The prompt accepts the layout's name as people use it, not the software or hardware that implements it.

## Sub-kinds
- National standard layouts: QWERTY and its regional forms (UK, Canadian French), AZERTY (French), QWERTZ (German), ЙЦУКЕН (Russian).
- Alternative and ergonomic layouts: Dvorak, Colemak, Colemak-DH, Workman, Neo (German), BÉPO (French).
- Script and input layouts: Hangul 2-set and 3-set (Sebeolsik), InScript (Devanagari), Japanese kana layout.

## In
- Layouts from any era or platform, current or historical, on any OS or hardware.
- Named regional variants that people call by their own name, such as Canadian French.
- Layouts named for their designer, language or standard body, including historical typewriter layouts.

## Out
- Physical form factors and key shapes: 60%, TKL, full-size, ANSI and ISO key shape.
- Keyboard models, brands, switch types and keycap sets.
- Software input methods that convert keystrokes over a layout, such as Pinyin or Romaji conversion.
- Keymap and config identifiers: XKB symbol names such as `us(dvorak)`, Windows KLID codes.
- Keyboard shortcuts and key bindings, such as Emacs or Vim bindings, and single-key remaps.

## Examples
- off-by-one: QWERTY, AZERTY, Dvorak, QWERTZ, Colemak
- npe: BÉPO, Neo, Workman, Colemak-DH, ЙЦУКЕН
- leak: Hangul 2-set, InScript, Canadian French, Dvorak-Dealey
- race: Neo, Workman, Colemak-DH, Dvorak-Dealey
- heisenbug: Sebeolsik, Japanese kana layout, Hangul 3-set, Blickensderfer
