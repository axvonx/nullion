# Scoring: media-player (Name a media player)

144 answers (Bit Flip and Works on my machine left out); 24 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (2%) | 3 | 0 |
| npe | 20 (14%) | 20 | 0 |
| leak | 6 (4%) | 6 | 0 |
| race | 28 (19%) | 28 | 0 |
| heisenbug | 87 (60%) | 87 | 0 |

Same tier as today: 144/144 (100%).

## Off-by-one (3)

VLC 5.5 [31531c 1655q 0f 20661s], Windows Media Player 4.9 [3634c 972q 0f 0s], iTunes 4.8 [18816c 3399q 2f 0s]

## Null pointer exception (20)

Winamp 4.0* [10111c 134q 2f 0s], QuickTime Player 3.6 [3264c 862q 2f 0s], mpv 3.4 [2318c 0q 0f 38376s], MPlayer 3.3 [1240c 502q 37f 0s], PotPlayer 2.5 [2756c 28q 2f 0s], foobar2000 2.5 [2950c 114q 7f 0s], Kodi 2.5 [5195c 411q 30f 21579s], cmus 2.4 [0c 20q 36f 6307s], PowerDVD 2.3 [598c 11q 0f 0s], macOS Music 2.3 [0c 0q 0f 0s], Rhythmbox 2.3 [830c 60q 29f 0s], RealPlayer 2.3 [2037c 23q 2f 0s], KMPlayer 2.2 [407c 29q 12f 0s], SMPlayer 2.1 [482c 0q 34f 1092s], mpg123 2.1 [139c 5q 54f 0s], Amarok 2.0 [684c 30q 27f 0s], ffplay 2.0 [0c 31q 0f 0s], Totem 2.0 [330c 0q 28f 0s], Media Player Classic 2.0* [2574c 97q 4f 5288s], lxmusic 0.7 [0c 0q 10f 55854s]^

## Memory leak (6)

Stremio 1.8 [5955c 0q 11f 0s], MythTV 1.4 [665c 31q 13f 0s], Zune software 1.3 [765c 44q 1f 0s], Windows Media Center 1.0* [1749c 299q 0f 0s], Nuclear 1.0* [0c 0q 8f 19033s], Gramophone 0.0* [22610c 0q 0f 0s]

## Race condition (28)

MediaMonkey 1.9 [472c 17q 3f 0s], Clementine 1.9 [761c 4q 24f 4288s], GOM Player 1.9 [719c 10q 1f 0s], Dragon Player 1.6 [134c 0q 30f 0s], DeaDBeeF 1.6 [298c 8q 33f 2000s], GNOME Music 1.6 [0c 0q 23f 0s], Audacious 1.6 [839c 0q 41f 1316s], Strawberry 1.6 [0c 0q 32f 4107s], MPC-Qt 1.5 [0c 0q 18f 1165s], Exaile 1.5 [98c 0q 21f 398s], Groove Music 1.5 [1438c 29q 0f 0s], MusikCube 1.5 [178c 0q 20f 4867s], Timidity++ 1.4 [0c 0q 32f 0s], Kaffeine 1.4 [133c 0q 25f 0s], Quod Libet 1.3 [234c 3q 28f 1768s], Boxee 1.2 [310c 28q 0f 0s], QMPlay2 1.2 [0c 0q 18f 1209s], madplay 1.2 [0c 0q 22f 0s], Parole 1.1 [0c 0q 30f 0s], Qmmp 1.1 [368c 4q 27f 0s], Tauon 1.1 [0c 0q 6f 3009s], Celluloid 1.0 [0c 0q 24f 1494s], mikmod 1.0 [0c 0q 22f 90s], Fooyin 0.9 [0c 0q 17f 2749s], Haruna 0.8 [0c 0q 27f 227s], Elisa 0.0* [0c 0q 30f 371s], kew 0.0* [0c 0q 0f 3229s], Showtime 0.0* [0c 0q 20f 0s]

## Heisenbug (87)

MusicBee 1.9 [964c 0q 3f 0s], mp3blaster 1.9 [0c 0q 17f 0s], mpg321 1.9 [0c 0q 17f 0s], alsaplayer 1.8 [0c 0q 11f 57s], ogg123 1.8 [0c 0q 0f 0s], JetAudio 1.8 [229c 0q 1f 0s], XMMS 1.8 [854c 0q 10f 0s], Noatun 1.7 [0c 0q 0f 0s], AIMP 1.7 [1155c 8q 5f 0s], Banshee 1.6 [0c 0q 5f 0s], Xine 1.6 [189c 2q 19f 0s], Miro 1.6 [214c 0q 7f 0s], IINA 1.5 [454c 0q 2f 0s], XMPlay 1.5 [165c 1q 2f 0s], goobox 1.4 [0c 0q 10f 0s], Musicmatch Jukebox 1.4 [636c 0q 0f 0s], WinPlay3 1.4 [266c 0q 0f 0s], RealJukebox 1.4 [48c 0q 0f 0s], JuK 1.4 [96c 0q 0f 0s], BS.Player 1.4 [0c 0q 1f 0s], XBMC4Xbox 1.3 [281c 0q 0f 0s], moc 1.3 [165c 0q 0f 0s], Bomi 1.3 [0c 0q 3f 0s], gmusicbrowser 1.2 [0c 0q 11f 0s], Zoom Player 1.2 [0c 0q 0f 0s], JRiver Media Center 1.2 [376c 0q 1f 0s], ALLPlayer 1.2 [59c 0q 1f 0s], goodvibes 1.2 [0c 0q 8f 0s], xmp 1.2 [205c 0q 0f 84s], xmms2 1.2 [0c 4q 14f 0s], Vanilla Music 1.1 [0c 0q 0f 0s], Retro Music 1.1 [0c 0q 0f 0s], Elmedia Player 1.1 [162c 0q 1f 0s], Symphony 1.1 [120c 0q 2f 0s], Amberol 1.1 [0c 0q 17f 0s], sayonara 1.1 [0c 0q 17f 0s], g4music 1.1 [0c 0q 0f 0s], Yarock 1.1 [0c 0q 8f 3s], Yahoo Music Jukebox 1.1 [83c 0q 0f 0s], MacAmp 1.1 [235c 0q 0f 0s], LinDVD 1.1 [0c 0q 1f 0s], Beep Media Player 1.1 [0c 0q 0f 0s], lollypop 1.1 [0c 0q 19f 0s], Audion 1.0 [232c 0q 2f 0s], Movist 1.0 [0c 0q 0f 0s], Helix Player 1.0 [261c 0q 0f 0s], deepin-movie 0.9 [0c 0q 3f 90s], SoundJam MP 0.9 [571c 0q 0f 0s], Auxio 0.9 [0c 0q 0f 0s], Quintessential Player 0.9 [74c 0q 0f 0s], FreeAmp 0.9 [0c 0q 0f 0s], Front Row 0.9 [863c 9q 0f 0s], Sonique 0.9 [323c 0q 0f 0s], openmpt123 0.8 [0c 0q 0f 0s], Songbird 0.8 [335c 0q 2f 0s], Nightingale 0.8 [106c 0q 4f 0s], Phonograph Plus 0.8 [0c 0q 0f 0s], Silverjuke 0.8 [0c 0q 2f 0s], Cog 0.8 [89c 0q 0f 0s], Freevo 0.7 [0c 0q 4f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
