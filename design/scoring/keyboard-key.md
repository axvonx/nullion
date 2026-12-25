# Scoring: keyboard-key (Name a keyboard key)

364 answers (Bit Flip and Works on my machine left out); 85 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 21 (6%) | 21 | 0 |
| npe | 67 (18%) | 68 | 0 |
| leak | 33 (9%) | 45 | 0 |
| race | 8 (2%) | 29 | 0 |
| heisenbug | 235 (65%) | 201 | 0 |

Same tier as today: 321/364 (88%).

## Off-by-one (21)

Escape 7.0* [1154c 16q 1f 0s 0p], Caps Lock 6.0* [6712c 293q 9f 0s 0p], Alt 6.0* [1409c 41q 1f 0s 0p], Backspace 6.0* [1300c 0q 0f 0s 0p], Delete 6.0* [1075c 0q 0f 0s 0p], Space bar 5.3 [1624c 0q 14f 0s 0p], Enter 5.1 [4622c 935q 1f 0s 0p], Ctrl 5.0 [2128c 309q 2f 0s 0p], Home 5.0* [1627c 0q 1f 0s 0p], Print Screen 5.0* [1196c 172q 1f 0s 0p], End 5.0* [713c 0q 0f 0s 0p], Arrow keys 5.0* [0c 376q 0f 0s 0p], Page Up 5.0* [0c 0q 0f 0s 0p], Page Down 5.0* [0c 159q 1f 0s 0p], Up arrow 5.0* [0c 0q 0f 0s 0p], Down arrow 5.0* [0c 0q 0f 0s 0p], Left arrow 5.0* [0c 0q 0f 0s 0p], F12 5.0* [0c 0q 0f 0s 0p], F1 5.0* [0c 0q 0f 0s 0p], Shift 4.7 [4300c 0q 2f 0s 0p], Tab 4.6 [2311c 11q 0f 0s 0p]

## Null pointer exception (67)

Windows key 4.3 [3674c 73q 0f 0s 0p], A 4.0* [210554c 0q 0f 0s 0p], Tilde 4.0* [17343c 0q 8f 0s 0p], C 4.0* [15417c 0q 0f 0s 0p], Semicolon 4.0* [11288c 0q 0f 0s 0p], Function key 4.0* [1022c 0q 0f 0s 0p], F5 4.0* [0c 0q 0f 0s 0p], Command 3.5 [2641c 0q 0f 0s 0p], Right arrow 3.0 [0c 0q 0f 0s 0p], L 3.0* [93587c 0q 0f 0s 0p], H 3.0* [82754c 0q 0f 0s 0p], 1 3.0* [73986c 0q 0f 0s 0p], 0 3.0* [64873c 0q 0f 0s 0p], I 3.0* [53188c 0q 0f 0s 0p], B 3.0* [46764c 0q 0f 0s 0p], E 3.0* [31851c 0q 0f 0s 0p], 8 3.0* [31601c 0q 0f 0s 0p], D 3.0* [27395c 0q 0f 0s 0p], Comma 3.0* [10163c 0q 1f 0s 0p], Break 3.0* [1327c 0q 2f 0s 0p], Slash 3.0* [0c 0q 1f 0s 0p], F 3.0* [0c 0q 0f 0s 0p], G 3.0* [0c 0q 0f 0s 0p], M 3.0* [0c 0q 0f 0s 0p], P 3.0* [0c 0q 0f 0s 0p], Q 3.0* [0c 0q 0f 0s 0p], R 3.0* [0c 0q 0f 0s 0p], T 3.0* [0c 0q 0f 0s 0p], V 3.0* [0c 0q 0f 0s 0p], X 3.0* [0c 0q 0f 0s 0p], 9 3.0* [0c 0q 0f 0s 0p], S 3.0* [0c 0q 0f 0s 0p], W 3.0* [0c 0q 0f 0s 0p], Insert 2.9 [1968c 0q 0f 0s 0p], Num Lock 2.9 [1911c 127q 5f 0s 0p], Period 2.8 [0c 0q 0f 0s 0p], Backslash 2.8 [25114c 1000q 1f 0s 0p], Backtick 2.7 [6113c 34q 0f 0s 0p], F4 2.6 [0c 0q 0f 0s 0p], Option 2.6 [1171c 0q 0f 0s 0p], F3 2.6 [0c 0q 0f 0s 0p], N 2.5 [0c 0q 0f 0s 0p], F8 2.5 [0c 0q 0f 0s 0p], Z 2.5 [0c 0q 0f 0s 0p], Apostrophe 2.5 [23149c 0q 10f 0s 0p], Fn 2.5 [2699c 115q 0f 0s 0p], Menu 2.5 [1254c 5379q 3f 0s 0p], 5 2.5 [0c 0q 0f 0s 0p], Minus 2.4 [0c 0q 40f 0s 0p], F11 2.4 [0c 0q 0f 0s 0p], F2 2.4 [0c 0q 0f 0s 0p], F10 2.3 [0c 0q 0f 0s 0p], Equal 2.2 [0c 2181q 0f 0s 0p], 2 2.2 [0c 0q 0f 0s 0p], K 2.0* [0c 0q 0f 0s 0p], O 2.0* [0c 0q 0f 0s 0p], U 2.0* [0c 0q 0f 0s 0p], F6 2.0* [0c 0q 0f 0s 0p], F9 2.0* [0c 0q 0f 0s 0p], 3 2.0* [0c 0q 0f 0s 0p] ...

## Memory leak (33)

Meta 1.9 [1105c 2228q 4f 0s 0p], Compose 1.4 [2265c 156q 0f 0s 0p], Refresh 1.4 [0c 86q 0f 0s 0p], Launchpad 1.3 [0c 137q 1f 0s 0p], Home Page 1.2 [0c 54q 2f 0s 0p], Mission Control 1.0* [0c 60q 0f 0s 0p], Screen Lock 1.0* [0c 620q 0f 0s 0p], Mail 1.0 [0c 73597q 7f 0s 0p], Task Manager 0.9 [0c 1390q 1f 0s 0p], Full Screen 0.8 [0c 3867q 0f 0s 0p], F-Lock 0.8 [227c 331q 0f 0s 0p], Calculator 0.8 [0c 458q 1f 0s 0p], Power Off 0.8 [0c 79q 1f 0s 0p], Sun Props 0.8 [0c 18283q 0f 0s 0p], Media Player 0.7 [0c 4235q 0f 0s 0p], Favorites 0.7 [0c 1968q 0f 0s 0p], Fast Forward 0.7 [0c 115q 4f 0s 0p], WLAN 0.7 [0c 21361q 0f 0s 0p], Standby 0.6 [0c 299q 0f 0s 0p], RF Kill 0.6 [0c 115q 6f 0s 0p], Ident 0.6 [0c 30q 0f 0s 0p], On-Screen Keyboard 0.6 [1823c 357q 1f 0s 0p], Log Off 0.5 [0c 275q 0f 0s 0p], Bluetooth 0.5 [0c 20206q 0f 0s 0p], Wake Up 0.5 [0c 438q 6f 0s 0p], Tools 0.5 [0c 320q 2f 0s 0p], Webcam 0.4 [0c 3931q 0f 0s 0p], Pictures 0.4 [0c 114528q 0f 0s 0p], Audio Record 0.4 [0c 396q 0f 0s 0p], Screensaver 0.4 [0c 994q 0f 0s 0p], Notification Center 0.4 [0c 244q 0f 0s 0p], Aspect Ratio 0.2 [0c 1288q 0f 0s 0p], Roll Up 0.0* [0c 1460q 5f 0s 0p]

## Race condition (8)

Scroll Lock 1.8 [2689c 29q 0f 0s 0p], AltGr 1.7 [4747c 8q 0f 0s 0p], SysRq 1.4 [1021c 10q 0f 0s 0p], Greek 1.2 [0c 14q 0f 0s 0p], Globe key 1.1 [2964c 0q 0f 0s 0p], Kanji 0.9 [0c 22q 0f 0s 0p], Do Not Disturb 0.3 [0c 19q 1f 0s 0p], Voice Command 0.2 [0c 24q 0f 0s 0p]

## Heisenbug (235)

Right bracket 1.9 [0c 0q 0f 0s 0p], Super 1.9 [0c 0q 0f 0s 0p], Left bracket 1.9 [0c 0q 0f 0s 0p], F7 1.9 [0c 0q 0f 0s 0p], Help 1.7 [50c 0q 0f 0s 0p], CLR/HOME 1.7 [0c 0q 0f 0s 0p], Rubout 1.6 [0c 0q 0f 0s 0p], Mute 1.6 [0c 0q 0f 0s 0p], Redo 1.6 [0c 0q 0f 0s 0p], Hankaku/Zenkaku 1.6 [551c 0q 0f 0s 0p], Keypad Multiply 1.6 [0c 0q 19f 0s 0p], PF1 1.5 [0c 0q 0f 0s 0p], Keypad Decimal 1.5 [0c 0q 0f 0s 0p], Keypad Plus 1.5 [0c 0q 0f 0s 0p], Han/Yeong 1.4 [0c 0q 0f 0s 0p], Copilot key 1.4 [0c 0q 0f 0s 0p], PF4 1.4 [0c 0q 0f 0s 0p], Keypad Divide 1.3 [0c 0q 0f 0s 0p], Shift Lock 1.3 [0c 0q 0f 0s 0p], Power 1.3 [169c 0q 1f 0s 0p], PF2 1.2 [0c 0q 0f 0s 0p], Browser Back 1.2 [0c 0q 0f 0s 0p], Select 1.2 [0c 0q 0f 0s 0p], Keypad Equal 1.2 [0c 0q 0f 0s 0p], Keypad Minus 1.2 [0c 0q 0f 0s 0p], F32 1.2 [0c 0q 0f 0s 0p], Stop Output 1.2 [0c 0q 0f 0s 0p], Yen 1.2 [0c 0q 0f 0s 0p], Volume Up 1.2 [0c 0q 0f 0s 0p], Keypad Clear 1.2 [0c 0q 0f 0s 0p], Program function key 1.1 [0c 0q 0f 0s 0p], Field Plus 1.1 [0c 0q 0f 0s 0p], Office key 1.1 [0c 0q 0f 0s 0p], FCTN 1.1 [0c 0q 0f 0s 0p], Henkan 1.1 [0c 0q 1f 0s 0p], PF3 1.1 [0c 0q 0f 0s 0p], Search 1.1 [0c 0q 1f 0s 0p], Katakana/Hiragana/Romaji 1.1 [0c 0q 4f 0s 0p], F35 1.1 [0c 0q 0f 0s 0p], Keypad Enter 1.1 [0c 0q 0f 0s 0p], Mic Mute 1.1 [0c 0q 1f 0s 0p], 102nd key 1.1 [0c 0q 0f 0s 0p], Eject 1.1 [0c 0q 0f 0s 0p], MULT PCH 1.1 [0c 0q 0f 0s 0p], REL 1.0 [0c 0q 0f 0s 0p], Erase to End of Line 1.0 [0c 0q 0f 0s 0p], Undo 1.0 [0c 0q 1f 0s 0p], Execute 1.0 [0c 0q 0f 0s 0p], Massyo 1.0 [0c 0q 0f 0s 0p], Volume Down 1.0 [0c 0q 0f 0s 0p], F15 1.0 [0c 0q 0f 0s 0p], Erase to End of Screen 1.0 [0c 0q 0f 0s 0p], Next Track 1.0 [0c 0q 0f 0s 0p], Field Minus 1.0 [0c 0q 0f 0s 0p], Sun Front 1.0 [0c 0q 2f 0s 0p], Next Screen 1.0* [0c 0q 0f 0s 0p], Remove 1.0* [0c 0q 0f 0s 0p], RUS 1.0* [0c 0q 0f 0s 0p], Symbol Shift 1.0* [0c 0q 0f 0s 0p], Abort 1.0* [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
