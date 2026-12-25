# Scoring: gui-toolkit (Name a GUI toolkit)

127 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 17 (13%) | 17 | 0 |
| leak | 21 (17%) | 21 | 0 |
| race | 11 (9%) | 11 | 0 |
| heisenbug | 76 (60%) | 76 | 0 |

Same tier as today: 127/127 (100%).

## Off-by-one (2)

Abstract Window Toolkit 4.0* [544c 0q 0f 0s 0p], Swing 4.0 [2083c 81296q 0f 0s 0p]

## Null pointer exception (17)

Flutter 4.0 [7732c 176318q 13f 0s 0p], Tkinter 4.0 [2044c 52094q 4f 334s 0p], Qt 3.9 [11274c 17141q 10f 0s 0p], GTK 3.8 [4418c 8655q 48f 0s 0p], Windows Forms 3.4 [1357c 99047q 0f 0s 0p], React Native 3.0* [3520c 136998q 0f 0s 0p], JavaFX 2.8 [1706c 38564q 15f 0s 0p], Windows Presentation Foundation 2.7 [1634c 0q 0f 0s 0p], SwiftUI 2.7 [846c 38567q 0f 0s 0p], Win32 2.6 [2977c 42921q 0f 0s 0p], AppKit 2.4 [313c 1515q 1f 0s 0p], wxWidgets 2.2 [1106c 7245q 51f 0s 0p], Microsoft Foundation Class Library 2.1 [1241c 0q 0f 0s 0p], Dear ImGui 1.9 [0c 287q 17f 77390s 0p]^, .NET MAUI 1.6 [12716c 6593q 0f 0s 0p]^, Lazarus LCL 1.1 [1591c 1335q 29f 0s 0p]^, Slint 0.9 [0c 5q 2f 24759s 0p]^

## Memory leak (21)

JUCE 1.7 [891c 245q 13f 0s 0p], Windows UI Library 1.6 [1372c 420q 0f 0s 0p], Kivy 1.5 [0c 13797q 2f 0s 0p], Avalonia 1.5 [934c 479q 1f 0s 0p], Elements 1.4 [0c 6285q 0f 0s 0p], GUIX 1.4 [0c 81q 7f 0s 0p], PySimpleGUI 1.3 [0c 1247q 0f 0s 0p], CustomTkinter 1.2 [0c 575q 0f 0s 0p], Fyne 1.2 [391c 164q 2f 0s 0p], Compose Multiplatform 1.2 [0c 141q 0f 0s 0p], egui 1.1 [0c 53q 0f 0s 0p], FLTK 1.1 [1194c 490q 51f 0s 0p], Uno Platform 1.1 [312c 392q 0f 0s 0p], FireMonkey 1.1 [345c 3878q 0f 0s 0p], Dear PyGui 1.0 [0c 38q 0f 0s 0p], Mac Catalyst 0.8 [191c 557q 0f 0s 0p], GNUstep 0.8 [1870c 204q 20f 0s 0p], Lightweight User Interface Toolkit 0.7 [41c 900q 0f 0s 0p], GEOS 0.6 [0c 239q 42f 0s 0p], XForms 0.6 [284c 606q 21f 0s 0p], Zune 0.3 [166c 44q 1f 0s 0p]

## Race condition (11)

Nana 1.7 [0c 0q 8f 2486s 0p], Motif 1.5 [1633c 0q 32f 98s 0p], LVGL 1.3 [0c 24q 3f 0s 0p], X Athena Widgets 1.2 [516c 0q 46f 0s 0p], TouchGFX 1.1 [0c 22q 0f 0s 0p], FOX toolkit 0.9 [462c 4q 26f 0s 0p], CEGUI 0.9 [288c 29q 17f 0s 0p], X Toolkit Intrinsics 0.9 [239c 0q 48f 0s 0p], Kirigami 0.8 [0c 0q 39f 0s 0p], OpenStep 0.8 [2677c 4q 0f 0s 0p], MyGUI 0.6 [0c 1q 25f 0s 0p]

## Heisenbug (76)

Standard Widget Toolkit 1.8 [302c 0q 0f 206s 0p], VCL 1.7 [0c 0q 0f 0s 0p], iced 1.6 [0c 0q 0f 0s 0p], Xmt 1.4 [0c 0q 0f 0s 0p], CLX 1.4 [0c 0q 0f 0s 0p], Nuklear 1.1 [0c 9q 8f 0s 0p], NTK 1.1 [0c 0q 0f 0s 0p], Macintosh Toolbox 1.1 [0c 0q 0f 0s 0p], emWin 1.0 [0c 0q 0f 0s 0p], Carbon 1.0 [0c 0q 2f 0s 0p], raygui 0.9 [0c 0q 7f 0s 0p], Windows Template Library 0.9 [164c 0q 0f 0s 0p], MSEgui 0.9 [0c 0q 0f 0s 0p], Morphic 0.9 [190c 0q 0f 0s 0p], libui 0.9 [0c 0q 7f 0s 0p], GEM 0.9 [0c 0q 0f 0s 0p], Flet 0.9 [0c 0q 1f 0s 0p], Eto.Forms 0.8 [0c 0q 0f 0s 0p], MacApp 0.8 [0c 0q 0f 0s 0p], MoOLIT 0.8 [75c 0q 0f 0s 0p], Turbo Vision 0.8 [0c 0q 0f 0s 0p], Embedded Wizard 0.8 [0c 0q 0f 0s 0p], MiniGUI 0.8 [0c 0q 1f 0s 0p], GUIslice 0.8 [0c 0q 0f 0s 0p], Toga 0.8 [0c 0q 0f 0s 0p], OPEN LOOK 0.7 [505c 0q 0f 0s 0p], microui 0.7 [0c 0q 0f 0s 0p], NanoGUI 0.7 [0c 0q 6f 0s 0p], Ultimate++ 0.7 [419c 0q 1f 0s 0p], druid 0.7 [0c 0q 0f 0s 0p], Gio 0.7 [0c 0q 0f 0s 0p], IUP 0.7 [409c 0q 0f 0s 0p], Magic User Interface 0.7 [187c 0q 0f 0s 0p], GWEN 0.7 [0c 0q 0f 0s 0p], Zinc Application Framework 0.7 [54c 0q 0f 0s 0p], Object Windows Library 0.7 [181c 0q 0f 0s 0p], NiGui 0.7 [0c 0q 0f 0s 0p], Prima 0.6 [0c 0q 0f 0s 0p], µGFX 0.6 [0c 0q 0f 0s 0p], GPUI 0.6 [0c 0q 3f 0s 0p], InterViews 0.6 [0c 0q 1f 0s 0p], Floem 0.6 [0c 0q 0f 0s 0p], Relm4 0.6 [0c 0q 0f 0s 0p], Intuition 0.6 [47c 0q 0f 0s 0p], Freya 0.6 [0c 1q 0f 0s 0p], Harmony 0.6 [114c 0q 4f 0s 0p], LessTif 0.6 [212c 0q 13f 0s 0p], XView 0.6 [156c 0q 7f 0s 0p], Qt for MCUs 0.6 [0c 0q 0f 0s 0p], Presentation Manager 0.6 [289c 0q 0f 0s 0p], Be API 0.6 [0c 0q 0f 0s 0p], AWTK 0.5 [0c 0q 0f 0s 0p], fpGUI 0.5 [0c 0q 2f 0s 0p], Hildon 0.5 [0c 0q 0f 0s 0p], StarView 0.5 [0c 0q 0f 0s 0p], Xwt 0.5 [0c 0q 0f 0s 0p], CopperSpice 0.5 [0c 0q 2f 0s 0p], XVT 0.5 [149c 0q 0f 0s 0p], SunView 0.5 [321c 0q 0f 0s 0p], Makepad 0.5 [0c 0q 1f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
