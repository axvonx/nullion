# Scoring: ide (Name an IDE)

322 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 7 (2%) | 7 | 0 |
| npe | 28 (9%) | 28 | 0 |
| leak | 107 (33%) | 107 | 0 |
| race | 17 (5%) | 17 | 0 |
| heisenbug | 163 (51%) | 163 | 0 |

Same tier as today: 322/322 (100%).

## Off-by-one (7)

Visual Studio Code 5.6 [26511c 975q 22f 0s 5078p], Visual Studio 5.5 [0c 116228q 0f 0s 0p], Android Studio 5.0* [5915c 90807q 15f 0s 0p], IntelliJ IDEA 4.7 [4517c 43843q 4f 0s 1069p], Eclipse 4.7 [3844c 856q 22f 0s 0p], PyCharm 4.5 [3974c 17086q 18f 0s 320p], Visual Studio Community 4.5 [0c 115249q 1f 0s 0p]

## Null pointer exception (28)

Xcode 3.9 [6606c 159991q 1f 0s 1521p], NetBeans 3.0 [1901c 24413q 18f 0s 98p], Microsoft Visual C++ 2.9 [4884c 31768q 0f 0s 0p], PhpStorm 2.9 [0c 7641q 8f 0s 65p], LiClipse 2.9 [0c 67q 2f 0s 0p], Visual Studio Express 2.8 [0c 585q 0f 0s 0p], Arduino IDE 2.8 [0c 19581q 25f 0s 110p], CLion 2.6 [0c 2865q 9f 0s 155p], WebStorm 2.6 [0c 5550q 10f 0s 118p], CodeSandbox 2.6 [0c 274q 0f 0s 56p], RStudio 2.5 [6585c 8064q 17f 0s 107p], Spyder 2.5 [1680c 5148q 21f 0s 6p], IDLE 2.4 [0c 1453q 3f 0s 0p], Visual C++ Express 2.4 [0c 0q 0f 0s 0p], Visual Studio Express for Windows 2.3 [0c 0q 0f 0s 0p], MyEclipse 2.3 [0c 431q 0f 0s 1p], GitHub Codespaces 2.3 [0c 143q 0f 0s 130p], DataGrip 2.2 [0c 709q 6f 0s 114p], CodePen 2.2 [1309c 560q 0f 0s 217p], StackBlitz 2.1 [0c 241q 0f 0s 64p], JetBrains Rider 2.1 [0c 1122q 6f 0s 50p], Code::Blocks 2.1 [1827c 4368q 33f 0s 630p], Adobe Dreamweaver 2.1 [3653c 2481q 0f 0s 237p], Visual Basic 2.0 [1637c 103q 0f 0s 0p], Replit 2.0* [9422c 692q 1f 0s 798p], Scratch 1.9 [38309c 0q 20f 0s 0p]^, Cursor 1.8 [0c 0q 9f 0s 157p], Google Antigravity 0.6 [0c 0q 9f 0s 282p]

## Memory leak (107)

Cloud9 1.9 [272c 353q 0f 0s 2p], GoLand 1.9 [0c 578q 7f 0s 85p], Gitpod 1.9 [0c 91q 0f 0s 30p], Turbo C++ 1.9 [5340c 421q 0f 0s 0p], AppCode 1.8 [0c 228q 0f 0s 30p], RubyMine 1.8 [0c 1282q 7f 0s 71p], Dev-C++ 1.8 [1828c 937q 1f 0s 0p], Eclipse CDT 1.8 [0c 3345q 5f 0s 8p], Oracle SQL Developer 1.8 [0c 7594q 1f 0s 3p], Visual Web Developer Express 1.7 [0c 453q 0f 0s 0p], Delphi 1.7 [0c 51905q 0f 0s 29p], PL/SQL Developer 1.7 [0c 1623q 0f 0s 1p], Qt Creator 1.7 [950c 4955q 38f 0s 36p], Geany 1.7 [826c 514q 45f 0s 28p], Turbo Pascal 1.6 [3026c 119q 0f 0s 426p], LabVIEW 1.6 [2371c 1426q 0f 0s 79p], CodeLite 1.6 [391c 300q 19f 0s 3p], Processing 1.6 [0c 6965q 13f 0s 0p], Turbo C 1.6 [3368c 273q 0f 0s 23p], QBasic 1.5 [2678c 180q 0f 0s 242p], BlueJ 1.5 [675c 1095q 9f 0s 10p], Borland C++ 1.5 [1572c 235q 0f 0s 68p], Zend Studio 1.5 [0c 20429q 0f 0s 2p], DataSpell 1.5 [0c 61q 5f 0s 10p], KDevelop 1.4 [485c 252q 32f 0s 16p], Thonny 1.4 [1634c 171q 17f 0s 8p], Borland C++ Builder 1.4 [0c 3508q 0f 0s 0p], Swift Playgrounds 1.4 [457c 1340q 0f 0s 18p], LINQPad 1.4 [133c 1026q 3f 0s 30p], DrJava 1.4 [90c 189q 2f 0s 1p], DrRacket 1.4 [0c 5863q 0f 0s 22p], Codenvy 1.4 [0c 81q 0f 0s 1p], SlickEdit 1.3 [251c 34q 0f 0s 4p], Greenfoot 1.3 [199c 129q 5f 0s 1p], STM32CubeIDE 1.3 [0c 433q 2f 0s 6p], Wing IDE 1.3 [215c 109q 5f 0s 0p], JCreator 1.3 [0c 165q 0f 0s 1p], Zed 1.3 [0c 0q 23f 0s 108p], MIT App Inventor 1.3 [3741c 669q 0f 0s 3p], MonoDevelop 1.3 [467c 2701q 8f 0s 6p], jGRASP 1.3 [0c 317q 3f 0s 3p], GNOME Builder 1.2 [373c 52q 24f 0s 0p], TIA Portal 1.2 [0c 42q 0f 0s 3p], Codeanywhere 1.2 [0c 62q 0f 0s 5p], Google Cloud Shell 1.2 [0c 430q 0f 0s 5p], JBuilder 1.2 [206c 336q 0f 0s 16p], AIDE 1.2 [0c 49q 0f 0s 0p], Eclipse Theia 1.2 [705c 57q 1f 0s 22p], Lazarus 1.2 [0c 1335q 29f 0s 35p], Mule Studio 1.1 [224c 1738q 1f 0s 0p], Atmel Studio 1.1 [0c 346q 1f 0s 3p], Oracle JDeveloper 1.1 [0c 1426q 0f 0s 4p], QuickBASIC 1.1 [0c 40q 0f 0s 83p], GeneXus 1.1 [0c 470q 0f 0s 2p], Snap! 1.1 [1073c 339q 0f 0s 0p], Aptana Studio 1.1 [277c 1800q 2f 0s 5p], Quartus Prime 1.1 [0c 559q 0f 0s 31p], Light Table 1.1 [195c 138q 4f 0s 15p], PowerBuilder 1.1 [0c 1314q 0f 0s 21p], PyScripter 1.1 [0c 191q 0f 0s 5p] ...

## Race condition (17)

Lapce 2.0 [0c 0q 14f 0s 20p], PHPEclipse 1.6 [0c 29q 1f 0s 0p], RustRover 1.3 [0c 5q 5f 0s 69p], Komodo IDE 1.2 [0c 15q 3f 0s 1p], JDoodle 1.1 [0c 18q 0f 0s 6p], Pyzo 1.0 [0c 25q 12f 0s 1p], Codea 0.9 [0c 13q 0f 0s 0p], VisualAge 0.9 [0c 11q 0f 0s 19p], Koding 0.8 [0c 20q 0f 0s 0p], Alice 0.8 [988c 26q 0f 0s 0p], ScratchJr 0.8 [1731c 0q 0f 0s 5p], TeXnicCenter 0.7 [0c 13q 2f 0s 0p], Open Watcom 0.6 [0c 0q 1f 0s 20p], Gambas 0.6 [0c 25q 16f 0s 32p], Etoys 0.6 [227c 0q 6f 0s 19p], DataFlex 0.5 [0c 20q 0f 0s 3p], Dolphin Smalltalk 0.5 [146c 15q 0f 0s 4p]

## Heisenbug (163)

Visual Basic Express 1.9 [0c 0q 0f 0s 0p], Visual Studio Express for Desktop 1.8 [0c 0q 0f 0s 0p], Visual C# Express 1.8 [0c 0q 0f 0s 0p], Eric 1.6 [276c 0q 14f 0s 0p], Visual Studio Express for Web 1.6 [0c 0q 0f 0s 0p], Keil µVision 1.6 [0c 0q 0f 0s 1p], Glitch 1.5 [0c 0q 2f 0s 16p], MCUXpresso IDE 1.3 [0c 0q 1f 0s 3p], Architect 1.3 [0c 0q 2f 0s 0p], Toad for Oracle 1.3 [644c 0q 3f 0s 0p], Code Composer Studio 1.3 [320c 0q 2f 0s 0p], Xwpe 1.2 [0c 0q 11f 0s 3p], WeChat DevTools 1.2 [0c 0q 1f 0s 0p], IAR Embedded Workbench 1.2 [0c 0q 0f 0s 2p], Turbo Delphi 1.2 [179c 0q 0f 0s 2p], Energia 1.1 [0c 1q 4f 0s 0p], MSEide 1.1 [0c 0q 0f 0s 0p], VisualFBEditor 1.1 [0c 0q 1f 0s 0p], GPHPEdit 1.1 [0c 0q 4f 0s 0p], Studio 5000 1.1 [0c 0q 0f 0s 0p], e² studio 1.1 [0c 0q 1f 0s 0p], Free Pascal IDE 1.1 [0c 0q 0f 0s 3p], PHPEdit 1.1 [0c 0q 0f 0s 0p], Turbo Basic 1.1 [0c 5q 0f 0s 0p], QDevelop 1.1 [0c 0q 6f 0s 0p], QuickPascal 1.0 [0c 0q 0f 0s 2p], IBM Rational Application Developer 1.0 [0c 0q 0f 0s 0p], Revolution 1.0 [0c 0q 2f 0s 0p], CodeCharge Studio 1.0 [0c 0q 0f 0s 0p], CodeLobster 1.0 [0c 0q 1f 0s 1p], AppleScript Editor 1.0 [0c 0q 0f 0s 0p], Turbo C Sharp 1.0 [85c 0q 0f 0s 0p], Visual Logic 1.0 [92c 0q 0f 0s 0p], Mu 0.9 [0c 0q 5f 0s 0p], Clarion 0.9 [507c 0q 1f 0s 0p], PSeInt 0.9 [0c 0q 1f 0s 0p], EasyEclipse 0.9 [0c 0q 0f 0s 0p], Raptor 0.9 [194c 0q 0f 0s 0p], CPEditor 0.9 [0c 0q 5f 0s 0p], juCi++ 0.9 [0c 0q 3f 0s 0p], Simplicity Studio 0.9 [0c 9q 0f 0s 0p], Visual InterDev 0.9 [0c 0q 0f 0s 4p], Microsoft Small Basic 0.9 [0c 0q 0f 0s 0p], Visual Studio Express for Windows Phone 0.9 [0c 0q 0f 0s 0p], LANSA 0.9 [0c 6q 0f 0s 1p], Dev-Pascal 0.9 [140c 0q 0f 0s 1p], IBM Rational Software Architect 0.9 [0c 0q 0f 0s 0p], MonoD 0.9 [0c 0q 0f 0s 0p], CoCalc 0.9 [0c 0q 0f 0s 3p], HiAsm 0.9 [0c 0q 0f 0s 0p], Microsoft WebMatrix 0.9 [0c 0q 0f 0s 0p], Flowcode 0.9 [233c 0q 0f 0s 10p], SEGGER Embedded Studio 0.9 [0c 0q 1f 0s 2p], Ninja-IDE 0.8 [0c 1q 8f 0s 0p], LabWindows/CVI 0.8 [0c 0q 0f 0s 2p], Smile 0.8 [33c 0q 7f 0s 0p], Symantec C++ 0.8 [0c 0q 0f 0s 2p], Trae 0.8 [0c 0q 3f 0s 0p], Windsurf 0.8 [0c 0q 3f 0s 11p], QuickC 0.8 [0c 0q 0f 0s 9p] ...

## Recency: lifted one tier by a rise in the last two years

- Cursor: Memory leak -> Null pointer exception — hn "cursor ai": 47 in the two years to 2024-12, 183 since (57 of them in the last 12 months), by 40 people before and 157 since in 170 threads
- Google Antigravity: Memory leak -> Null pointer exception — hn "google antigravity": 0 in the two years to 2024-12, 340 since (280 of them in the last 12 months), by 0 people before and 282 since in 264 threads
- Firebase Studio: Race condition -> Memory leak — hn "firebase studio": 0 in the two years to 2024-12, 62 since (11 of them in the last 12 months), by 0 people before and 56 since in 42 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
