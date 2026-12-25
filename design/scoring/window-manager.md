# Scoring: window-manager (Name a window manager)

158 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 19 (12%) | 20 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 18 (11%) | 17 | 0 |
| heisenbug | 118 (75%) | 118 | 0 |

Same tier as today: 157/158 (99%).

## Off-by-one (2)

i3 3.3 [1653c 130q 0f 10631s 79p], Compiz 2.8 [1504c 186q 20f 0s 106p]

## Null pointer exception (19)

Openbox 2.8 [1927c 369q 37f 748s 75p], dwm 2.8 [1650c 0q 1f 0s 0p], awesome 2.6 [895c 537q 30f 7007s 53p], KWin 2.6 [1647c 64q 32f 19s 137p], Sway 2.5 [2144c 12q 34f 0s 21p], Hyprland 2.5 [6898c 8q 25f 1311s 514p], Qtile 2.4 [0c 0q 15f 5317s 22p], Window Maker 2.4 [1158c 8q 27f 0s 0p], Fluxbox 2.4 [1591c 97q 35f 452s 49p], Metacity 2.4 [390c 48q 25f 0s 4p], Enlightenment 2.3 [0c 0q 23f 0s 0p], bspwm 2.3 [0c 42q 25f 8341s 26p], xmonad 2.3 [660c 344q 18f 3619s 103p], Xfwm4 2.2 [0c 18q 34f 0s 16p], subtle 2.1 [0c 0q 5f 0s 0p], Gala 2.0 [0c 0q 5f 310s 0p], river 2.0* [0c 0q 0f 0s 0p], yabai 1.9 [0c 0q 2f 29876s 94p]^, Niri 0.9 [655c 0q 26f 29738s 0p]^

## Memory leak (1)

Way Cooler 0.9 [0c 0q 0f 0s 138p]

## Race condition (18)

IceWM 2.0 [1378c 22q 33f 0s 67p], FVWM 2.0 [0c 26q 24f 658s 70p], herbstluftwm 1.9 [0c 0q 23f 1172s 5p], Mutter 1.9 [1441c 0q 31f 0s 0p], ratpoison 1.6 [643c 13q 24f 0s 0p], Weston 1.6 [0c 20q 29f 0s 94p], LeftWM 1.5 [0c 0q 11f 3056s 2p], PekWM 1.3 [124c 0q 24f 131s 2p], spectrwm 1.3 [0c 0q 19f 1419s 1p], labwc 1.2 [0c 0q 33f 2945s 29p], EXWM 1.1 [0c 0q 1f 694s 41p], Marco 1.0* [0c 0q 29f 223s 0p], Wayfire 0.9 [0c 0q 23f 3086s 7p], stumpwm 0.9 [0c 11q 9f 2032s 23p], Muffin 0.8 [0c 0q 24f 252s 0p], Wingo 0.7 [0c 0q 1f 1025s 0p], Project Looking Glass 0.7 [2159c 2q 0f 0s 0p], sxwm 0.7 [0c 0q 4f 1091s 1p]

## Heisenbug (118)

Rectangle 1.9 [0c 0q 2f 0s 0p], wmii 1.9 [0c 0q 13f 141s 7p], twm 1.8 [0c 0q 1f 0s 0p], emwm 1.7 [0c 0q 5f 0s 6p], dwl 1.6 [0c 0q 0f 0s 0p], Budgie WM 1.6 [0c 0q 0f 0s 0p], sowm 1.6 [0c 0q 5f 956s 0p], katriawm 1.6 [0c 0q 2f 0s 0p], ion3 1.5 [0c 5q 6f 0s 4p], Swm 1.5 [34c 0q 0f 0s 0p], karmen 1.5 [0c 0q 2f 0s 0p], Joe's Window Manager 1.5 [305c 0q 0f 636s 0p], AfterStep 1.4 [620c 0q 16f 75s 15p], VirtuaWin 1.4 [32c 7q 1f 0s 0p], Cage 1.4 [0c 0q 0f 0s 0p], lwm 1.4 [0c 0q 0f 0s 0p], WMX 1.4 [0c 0q 0f 0s 0p], Blackbox 1.4 [1059c 0q 4f 0s 0p], Cagebreak 1.4 [0c 0q 11f 386s 3p], matwm2 1.3 [0c 0q 2f 9s 0p], Sawfish 1.3 [280c 0q 13f 183s 0p], uwm 1.3 [0c 0q 0f 0s 0p], aewm 1.3 [0c 0q 8f 0s 0p], river-classic 1.3 [0c 0q 7f 0s 0p], FLWM 1.3 [439c 0q 9f 13s 2p], TinyWM 1.3 [0c 0q 6f 0s 4p], Ion 1.2 [238c 0q 0f 0s 0p], MIWM 1.2 [0c 0q 1f 0s 0p], Motif Window Manager 1.2 [635c 0q 0f 0s 0p], Matchbox 1.2 [276c 0q 10f 0s 0p], wm2 1.2 [165c 0q 0f 0s 0p], dtwm 1.2 [0c 0q 0f 0s 0p], Berry 1.2 [0c 0q 0f 0s 0p], Amethyst 1.1 [0c 0q 0f 0s 0p], piewm 1.1 [0c 0q 3f 0s 0p], fvwm95 1.1 [0c 0q 3f 0s 17p], w9wm 1.1 [0c 0q 4f 0s 0p], Maewm 1.1 [0c 0q 0f 0s 0p], Hackedbox 1.1 [0c 0q 1f 0s 0p], 2bwm 1.1 [0c 0q 11f 856s 0p], Notion 1.1 [0c 0q 0f 0s 0p], aewm++ 1.0 [0c 0q 5f 25s 0p], jbwm 1.0 [0c 0q 1f 31s 0p], 9wm 1.0 [0c 0q 0f 207s 0p], monsterwm 1.0 [0c 0q 0f 0s 0p], dminiwm 1.0 [0c 0q 0f 0s 0p], wlmaker 1.0 [0c 0q 8f 452s 1p], GWM 1.0* [0c 0q 0f 158s 0p], Beryl 1.0 [0c 0q 1f 0s 0p], XWEM: 1.0 [0c 0q 0f 0s 0p], evilwm 1.0 [0c 0q 17f 0s 4p], PyWM: 1.0 [0c 0q 1f 0s 0p], Miracle-WM 1.0 [0c 0q 9f 826s 2p], cwm 0.9 [1057c 0q 0f 433s 0p], dkwm 0.9 [0c 0q 0f 0s 0p], DeskSpace 0.9 [63c 0q 1f 0s 0p], Velox 0.9 [0c 6q 5f 0s 0p], CTWM 0.9 [964c 0q 13f 0s 10p], FancyWM 0.9 [0c 0q 0f 0s 2p], WindowLab 0.8 [77c 0q 9f 97s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
