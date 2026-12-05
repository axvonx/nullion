# Scoring: window-manager (Name a window manager)

80 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 17 (21%) | 17 | 0 |
| leak | 0 (0%) | 0 | 0 |
| race | 13 (16%) | 13 | 0 |
| heisenbug | 48 (60%) | 48 | 0 |

Same tier as today: 80/80 (100%).

## Off-by-one (2)

i3 3.3 [1653c 130q 0f 10631s], Compiz 2.8 [1504c 186q 20f 0s]

## Null pointer exception (17)

Openbox 2.8 [1927c 369q 37f 748s], dwm 2.8 [1650c 0q 0f 0s], awesome 2.6 [895c 537q 30f 7007s], KWin 2.6 [1647c 64q 32f 0s], Sway 2.5 [2144c 12q 34f 0s], Hyprland 2.5 [6898c 8q 25f 1311s], Qtile 2.4 [0c 0q 15f 5317s], Window Maker 2.4 [1158c 8q 27f 0s], Fluxbox 2.4 [1591c 97q 35f 452s], Metacity 2.4 [390c 48q 25f 0s], Enlightenment 2.3 [0c 0q 23f 0s], bspwm 2.3 [0c 42q 25f 8341s], xmonad 2.3 [660c 344q 18f 3619s], Xfwm4 2.2 [0c 18q 34f 0s], Gala 2.0 [0c 0q 5f 310s], river 2.0* [0c 0q 0f 0s], yabai 1.9 [0c 0q 2f 29876s]^

## Memory leak (0)



## Race condition (13)

IceWM 2.0 [1378c 22q 33f 0s], FVWM 2.0 [0c 26q 24f 658s], herbstluftwm 1.9 [0c 0q 23f 1172s], Mutter 1.9 [1441c 0q 31f 0s], PekWM 1.3 [124c 0q 24f 131s], spectrwm 1.3 [0c 0q 19f 1419s], labwc 1.2 [0c 0q 33f 2945s], Marco 1.0* [0c 0q 29f 223s], Wayfire 0.9 [0c 0q 23f 3086s], stumpwm 0.9 [0c 11q 9f 2032s], Muffin 0.8 [0c 0q 24f 252s], Wingo 0.7 [0c 0q 1f 1025s], Project Looking Glass 0.7 [2159c 0q 0f 0s]

## Heisenbug (48)

Rectangle 1.9 [0c 0q 2f 0s], wmii 1.9 [0c 0q 13f 141s], twm 1.8 [0c 0q 1f 0s], ion3 1.5 [0c 5q 6f 0s], Swm 1.5 [34c 0q 0f 0s], Joe's Window Manager 1.5 [305c 0q 0f 636s], AfterStep 1.4 [620c 0q 16f 75s], VirtuaWin 1.4 [32c 7q 1f 0s], lwm 1.4 [0c 0q 0f 0s], Blackbox 1.4 [1059c 0q 4f 0s], Sawfish 1.3 [280c 0q 13f 183s], uwm 1.3 [0c 0q 0f 0s], FLWM 1.3 [439c 0q 9f 13s], Ion 1.2 [238c 0q 0f 0s], Motif Window Manager 1.2 [635c 0q 0f 0s], Matchbox 1.2 [276c 0q 10f 0s], wm2 1.2 [165c 0q 0f 0s], dtwm 1.2 [0c 0q 0f 0s], Amethyst 1.1 [0c 0q 0f 0s], fvwm95 1.1 [0c 0q 3f 0s], Hackedbox 1.1 [0c 0q 1f 0s], Notion 1.1 [0c 0q 0f 0s], 9wm 1.0 [0c 0q 0f 207s], monsterwm 1.0 [0c 0q 0f 0s], wlmaker 1.0 [0c 0q 8f 452s], Beryl 1.0 [0c 0q 1f 0s], evilwm 1.0 [0c 0q 17f 0s], cwm 0.9 [1057c 0q 0f 433s], DeskSpace 0.9 [63c 0q 1f 0s], Velox 0.9 [0c 6q 5f 0s], CTWM 0.9 [964c 0q 13f 0s], WindowLab 0.8 [77c 0q 9f 97s], Phoc 0.8 [0c 1q 10f 0s], cosmic-comp 0.8 [0c 0q 14f 0s], Moksha 0.8 [377c 0q 3f 0s], qvwm 0.8 [353c 0q 3f 0s], tvtwm 0.8 [744c 0q 3f 0s], calmwm 0.8 [0c 0q 0f 0s], vtwm 0.8 [180c 0q 10f 0s], Visual User Environment 0.6 [327c 0q 0f 0s], larswm 0.5 [100c 0q 9f 0s], Metisse 0.5 [233c 0q 1f 0s], olwm 0.5 [191c 0q 0f 0s], 4Dwm 0.5 [0c 0q 0f 0s], amiwm 0.5 [132c 0q 9f 0s], Ardent 0.4 [83c 0q 0f 0s], Macintosh-Like Virtual Window Manager 0.3 [30c 0q 5f 349s], Ultrix Window Manager 0.2 [377c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
