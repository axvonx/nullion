# Scoring: ide (Name an IDE)

70 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (9%) | 6 | 0 |
| npe | 12 (17%) | 12 | 0 |
| leak | 32 (46%) | 32 | 0 |
| race | 3 (4%) | 3 | 0 |
| heisenbug | 17 (24%) | 17 | 0 |

Same tier as today: 70/70 (100%).

## Off-by-one (6)

Visual Studio Code 5.6 [26511c 975q 22f 0s], Visual Studio 5.5 [0c 116228q 0f 0s], Android Studio 5.0* [5915c 90807q 15f 0s], IntelliJ IDEA 4.7 [4517c 43843q 4f 0s], Eclipse 4.7 [3844c 0q 22f 0s], PyCharm 4.5 [3974c 17086q 18f 0s]

## Null pointer exception (12)

Xcode 3.9 [6606c 159991q 1f 0s], NetBeans 3.0 [1901c 24413q 18f 0s], PhpStorm 2.9 [0c 7641q 8f 0s], Arduino IDE 2.8 [0c 19581q 25f 0s], CLion 2.6 [0c 2865q 9f 0s], WebStorm 2.6 [0c 5550q 10f 0s], RStudio 2.5 [6585c 8064q 17f 0s], Spyder 2.5 [1680c 5148q 21f 0s], IDLE 2.4 [0c 1453q 3f 0s], JetBrains Rider 2.1 [0c 1122q 6f 0s], Code::Blocks 2.1 [1827c 4368q 33f 0s], Replit 2.0* [9422c 692q 1f 0s]

## Memory leak (32)

Cloud9 1.9 [272c 353q 0f 0s], GoLand 1.9 [0c 578q 7f 0s], Gitpod 1.9 [0c 91q 0f 0s], RubyMine 1.8 [0c 1282q 7f 0s], Dev-C++ 1.8 [1828c 937q 0f 0s], Delphi 1.7 [0c 51905q 0f 0s], Qt Creator 1.7 [950c 4955q 38f 0s], Geany 1.7 [826c 514q 45f 0s], Turbo Pascal 1.6 [3026c 119q 0f 0s], CodeLite 1.6 [391c 300q 19f 0s], Processing 1.6 [0c 6965q 13f 0s], Turbo C 1.6 [3368c 273q 0f 0s], QBasic 1.5 [2678c 180q 0f 0s], BlueJ 1.5 [675c 1095q 9f 0s], KDevelop 1.4 [485c 252q 32f 0s], Thonny 1.4 [1634c 171q 17f 0s], Borland C++ Builder 1.4 [0c 3508q 0f 0s], DrJava 1.4 [90c 189q 2f 0s], STM32CubeIDE 1.3 [0c 433q 2f 0s], MonoDevelop 1.3 [467c 2701q 8f 0s], GNOME Builder 1.2 [373c 52q 24f 0s], JBuilder 1.2 [206c 336q 0f 0s], Lazarus 1.2 [0c 1335q 29f 0s], Atmel Studio 1.1 [0c 346q 1f 0s], Oracle JDeveloper 1.1 [0c 1426q 0f 0s], Anjuta 1.0 [171c 45q 16f 0s], CodeWarrior 1.0 [971c 100q 0f 0s], MPLAB X 1.0 [233c 30q 1f 0s], Turbo Prolog 0.7 [0c 42q 0f 0s], GNAT Programming Studio 0.6 [0c 90q 5f 0s], Pharo 0.5 [753c 919q 4f 0s], VisualWorks 0.3 [218c 117q 0f 0s]

## Race condition (3)

Cursor 1.8 [0c 0q 9f 0s], Pyzo 1.0 [0c 25q 12f 0s], Dolphin Smalltalk 0.5 [146c 15q 0f 0s]

## Heisenbug (17)

Keil µVision 1.6 [0c 0q 0f 0s], Code Composer Studio 1.3 [320c 0q 1f 0s], Xwpe 1.2 [0c 0q 11f 0s], IAR Embedded Workbench 1.2 [0c 0q 0f 0s], Energia 1.1 [0c 1q 4f 0s], CPEditor 0.9 [0c 0q 5f 0s], juCi++ 0.9 [0c 0q 3f 0s], Ninja-IDE 0.8 [0c 1q 8f 0s], Symantec C++ 0.8 [0c 0q 0f 0s], Forte for Java 0.8 [0c 0q 0f 0s], VisualAge for Java 0.7 [372c 0q 0f 0s], Think C 0.6 [0c 0q 0f 0s], EiffelStudio 0.6 [125c 0q 4f 0s], Kylix 0.5 [0c 0q 0f 0s], Lightspeed C 0.5 [0c 0q 0f 0s], Squeak 0.4 [870c 0q 9f 0s], Symbolics Genera 0.2 [0c 0q 0f 0s]

## Recency: lifted one tier by a rise in the last two years

- Cursor: Heisenbug -> Race condition — hn "cursor ai": 47 in the two years to 2024-12, 183 since (57 of them in the last 12 months), by 40 people before and 157 since in 170 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
