# Source audit: keyboard-key (Name a keyboard key)

Status draft, 278 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## modifier keys · ~12 in bank · 2 verified missing

Missing: Symbol Shift, Caps Shift

- ✓ wiki `Category:Computer keys`: 52 entries, 35 already in the bank, 17 new, 67% of it already in the tiers. New: Access key, Any key, Bucky bit, Control Alt Delete, Control C, Control K, Control V, Control X, Control Y, Dead key
- ✓ local `src/libxkbcommon/include/xkbcommon/xkbcommon-keysyms.h`: a file (264502 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values`: HTTP 200, 293532 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## editing and whitespace keys · ~8 in bank · 1 verified missing

Missing: Rubout

- ✓ wiki `Category:Computer keys`: 52 entries, 35 already in the bank, 17 new, 67% of it already in the tiers. New: Access key, Any key, Bucky bit, Control Alt Delete, Control C, Control K, Control V, Control X, Control Y, Dead key
- ✓ local `src/linux/include/uapi/linux/input-event-codes.h`: a file (31945 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values`: HTTP 200, 293532 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## function keys · ~12 in bank · 1 verified missing

Missing: PF1

- ✓ wiki `Category:Computer keys`: 52 entries, 35 already in the bank, 17 new, 67% of it already in the tiers. New: Access key, Any key, Bucky bit, Control Alt Delete, Control C, Control K, Control V, Control X, Control Y, Dead key
- ✓ local `src/linux/include/uapi/linux/input-event-codes.h`: a file (31945 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `src/libxkbcommon/include/xkbcommon/xkbcommon-keysyms.h`: a file (264502 bytes) naming 1 of the missing (PF1): needs an extract regex to harvest

## keypad keys · ~6 in bank · 1 verified missing

Missing: Keypad Clear

- ✓ local `src/linux/include/uapi/linux/input-event-codes.h`: a file (31945 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `src/libxkbcommon/include/xkbcommon/xkbcommon-keysyms.h`: a file (264502 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values`: HTTP 200, 293532 bytes, naming 1 of the missing (Keypad Clear): needs fetching (fetch-references.py) and an extract

## punctuation and symbol keys · ~11 in bank · 1 verified missing

Missing: Section

- ✓ wiki `Category:Typographical symbols`: 366 entries, 38 already in the bank, 326 new, 7% of it already in the tiers. New: AM Franc, AM Lira, AM Mark, African D, Air quotes, Ampersand, Ancient Roman symbols of monetary and weight units, Apple Symbols, Arabic star, Aristarchian symbols
- ✓ local `src/linux/include/uapi/linux/input-event-codes.h`: a file (31945 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `src/libxkbcommon/include/xkbcommon/xkbcommon-keysyms.h`: a file (264502 bytes) naming 1 of the missing (Section): needs an extract regex to harvest

## lock keys · ~6 in bank · 0 verified missing

- ✓ wiki `Category:Computer keys`: 52 entries, 35 already in the bank, 17 new, 67% of it already in the tiers. New: Access key, Any key, Bucky bit, Control Alt Delete, Control C, Control K, Control V, Control X, Control Y, Dead key
- ✓ local `src/linux/include/uapi/linux/input-event-codes.h`: a file (31945 bytes) naming 0 of the missing: needs an extract regex to harvest

## navigation keys · ~11 in bank · 0 verified missing

- ✓ wiki `Category:Computer keys`: 52 entries, 35 already in the bank, 17 new, 67% of it already in the tiers. New: Access key, Any key, Bucky bit, Control Alt Delete, Control C, Control K, Control V, Control X, Control Y, Dead key
- ✓ local `src/libxkbcommon/include/xkbcommon/xkbcommon-keysyms.h`: a file (264502 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values`: HTTP 200, 293532 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## system and control keys · ~15 in bank · 0 verified missing

- ✓ wiki `Category:Computer keys`: 52 entries, 35 already in the bank, 17 new, 67% of it already in the tiers. New: Access key, Any key, Bucky bit, Control Alt Delete, Control C, Control K, Control V, Control X, Control Y, Dead key
- ✓ local `src/libxkbcommon/include/xkbcommon/xkbcommon-keysyms.h`: a file (264502 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `src/linux/include/uapi/linux/input-event-codes.h`: a file (31945 bytes) naming 0 of the missing: needs an extract regex to harvest

## media and hotkey keys · ~14 in bank · 0 verified missing

- ✓ local `src/linux/include/uapi/linux/input-event-codes.h`: a file (31945 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `src/libxkbcommon/include/xkbcommon/xkbcommon-keysyms.h`: a file (264502 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values`: HTTP 200, 293532 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## IME and international keys · ~10 in bank · 0 verified missing

- ✗ wiki `Language input keys`: no such category in the local index
- ✓ local `src/linux/include/uapi/linux/input-event-codes.h`: a file (31945 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_key_values`: HTTP 200, 293532 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
