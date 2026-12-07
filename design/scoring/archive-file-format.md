# Scoring: archive-file-format (Name an archive file format)

64 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (8%) | 4 | 0 |
| npe | 7 (11%) | 13 | 0 |
| leak | 8 (12%) | 6 | 0 |
| race | 7 (11%) | 15 | 0 |
| heisenbug | 37 (58%) | 26 | 0 |

Same tier as today: 35/64 (55%).

## Off-by-one (5)

ZIP 6.4 [1057c 167q 1f 0s 0p], JAR 5.0* [2590c 0q 28f 0s 0p], tar 4.9 [0c 31q 1f 0s 0p], RAR 4.5 [13821c 653q 3f 0s 0p], tar.gz 4.5 [0c 31q 0f 0s 0p]

## Null pointer exception (7)

7z 4.3 [3206c 2386q 41f 966s 0p], tar.bz2 3.5 [0c 0q 0f 0s 0p], CAB 2.9 [917c 0q 0f 0s 0p], tar.xz 2.8 [0c 0q 0f 0s 0p], RPM 2.5 [3547c 4527q 0f 0s 0p], ustar 2.4 [0c 0q 0f 0s 0p], deb 2.2 [1467c 0q 0f 0s 0p]

## Memory leak (8)

cpio 2.0 [1146c 133q 47f 0s 0p], SFX 1.7 [0c 131q 0f 0s 0p], ar 1.6 [0c 180q 0f 0s 0p], PHAR 1.1 [194c 322q 1f 0s 0p], asar 0.9 [0c 60q 0f 0s 0p], LZX 0.8 [0c 67q 5f 0s 0p], WARC 0.8 [2048c 88q 1f 0s 0p], RPA 0.3 [0c 725q 5f 773s 0p]

## Race condition (7)

WIM 1.5 [654c 0q 29f 0s 0p], comic book archive 1.3 [1628c 6q 0f 0s 0p], makeself 1.1 [0c 0q 27f 2636s 0p], Compact Pro 1.1 [37c 0q 3f 1391s 0p], shar 0.9 [173c 0q 34f 0s 0p], xar 0.8 [0c 11q 0f 0s 0p], ZPAQ 0.8 [702c 2q 22f 517s 0p]

## Heisenbug (37)

StuffIt 1.7 [306c 0q 3f 128s 0p], WAR 1.6 [873c 0q 0f 0s 0p], LHA 1.6 [506c 6q 17f 0s 0p], ARC 1.4 [582c 0q 13f 0s 0p], DAR 1.4 [0c 0q 0f 208s 0p], EAR 1.4 [190c 0q 0f 0s 0p], ACE 1.3 [265c 0q 13f 0s 0p], pax 1.2 [0c 0q 0f 0s 0p], PAK 1.2 [0c 7q 0f 0s 0p], ARJ 1.1 [524c 3q 13f 0s 0p], Squeeze 1.0* [0c 0q 2f 0s 0p], FreeArc 0.9 [783c 0q 2f 0s 0p], ZOO 0.8 [0c 0q 8f 5s 0p], DiskDoubler 0.8 [44c 0q 0f 0s 0p], PackIt 0.8 [17c 0q 0f 0s 0p], StuffIt X 0.8 [0c 0q 0f 0s 0p], MPQ 0.7 [0c 0q 13f 0s 0p], UltraCompressor 0.7 [0c 0q 0f 0s 0p], KGB 0.7 [154c 0q 0f 12s 0p], qpress 0.6 [0c 0q 6f 36s 0p], PEA 0.6 [1006c 0q 0f 0s 0p], ShrinkIt 0.5 [13c 0q 0f 0s 0p], MAFF 0.5 [106c 0q 0f 0s 0p], MAR 0.4 [0c 0q 0f 0s 0p], DGCA 0.4 [0c 0q 0f 0s 0p], UHA 0.4 [0c 0q 0f 0s 0p], WinMount 0.4 [0c 0q 0f 0s 0p], XP3 0.4 [0c 0q 0f 0s 0p], ALZ 0.4 [157c 0q 8f 0s 0p], HA 0.4 [0c 0q 0f 0s 0p], B1 0.3 [75c 0q 0f 0s 0p], SQX 0.3 [0c 0q 0f 0s 0p], RK 0.3 [0c 0q 0f 0s 0p], LBR 0.2 [71c 0q 0f 0s 0p], AppleLink Package 0.2 [0c 0q 0f 0s 0p], Spark 0.2 [0c 0q 0f 0s 0p], ZArchive 0.0* [0c 0q 6f 204s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
