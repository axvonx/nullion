# Scoring: media-player (Name a media player)

230 answers (Bit Flip and Works on my machine left out); 37 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (2%) | 3 | 0 |
| npe | 27 (12%) | 25 | 0 |
| leak | 7 (3%) | 22 | 0 |
| race | 36 (16%) | 54 | 0 |
| heisenbug | 156 (68%) | 126 | 0 |

Same tier as today: 189/230 (82%).

## Off-by-one (4)

CD Player 6.0* [3433c 0q 1f 0s 0p], VLC 5.5 [31531c 1655q 0f 20661s 18p], Windows Media Player 4.9 [3634c 972q 0f 0s 61p], iTunes 4.8 [18816c 3399q 2f 0s 849p]

## Null pointer exception (27)

Winamp 4.0* [10111c 134q 2f 0s 429p], Adobe Flash Player 4.0* [5272c 35189q 0f 0s 0p], QuickTime Player 3.6 [3264c 862q 2f 0s 183p], mpv 3.4 [2318c 0q 0f 38376s 0p], MPlayer 3.3 [1240c 502q 37f 0s 52p], Plex Media Player 2.8 [0c 0q 3f 0s 0p], MX Player 2.6 [0c 0q 0f 0s 3p], PotPlayer 2.5 [2756c 28q 2f 0s 4p], foobar2000 2.5 [2950c 114q 7f 0s 115p], Kodi 2.5 [5195c 411q 30f 21579s 283p], cmus 2.4 [0c 20q 36f 6307s 36p], MPC-BE 2.4 [0c 0q 2f 0s 4p], PowerDVD 2.3 [598c 11q 0f 0s 9p], macOS Music 2.3 [0c 0q 0f 0s 50p], Rhythmbox 2.3 [830c 60q 29f 0s 11p], RealPlayer 2.3 [2037c 23q 2f 0s 48p], aplay 2.3 [0c 0q 0f 0s 0p], KMPlayer 2.2 [407c 29q 12f 0s 2p], SMPlayer 2.1 [482c 0q 34f 1092s 10p], mpg123 2.1 [139c 5q 54f 0s 12p], Amarok 2.0 [684c 30q 27f 0s 38p], ffplay 2.0 [0c 31q 0f 0s 23p], Totem 2.0 [330c 0q 28f 0s 1p], Media Player Classic 2.0* [2574c 97q 4f 5288s 21p], Movies & TV 2.0* [789c 9q 0f 0s 4p], WinDVD 2.0 [0c 0q 0f 0s 0p], lxmusic 0.7 [0c 0q 10f 55854s 0p]^

## Memory leak (7)

Stremio 1.8 [5955c 0q 11f 0s 75p], MythTV 1.4 [665c 31q 13f 0s 20p], Zune software 1.3 [765c 44q 1f 0s 2p], MacAmp 1.1 [235c 0q 3f 6990s 2p], Windows Media Center 1.0* [1749c 299q 0f 0s 10p], Nuclear 1.0* [0c 0q 8f 19033s 0p], Gramophone 0.0* [22610c 0q 1f 0s 0p]

## Race condition (36)

MediaMonkey 1.9 [472c 17q 3f 0s 5p], Clementine 1.9 [761c 4q 24f 4288s 0p], GOM Player 1.9 [719c 10q 1f 0s 1p], Poweramp 1.9 [0c 0q 0f 0s 18p], XMMS 1.8 [854c 0q 10f 0s 29p], Dragon Player 1.6 [134c 0q 30f 0s 0p], DeaDBeeF 1.6 [298c 8q 33f 2000s 0p], GNOME Music 1.6 [0c 0q 23f 0s 0p], Audacious 1.6 [839c 0q 41f 1316s 0p], Miro 1.6 [214c 0q 7f 2134s 0p], Strawberry 1.6 [0c 0q 32f 4107s 0p], IINA 1.5 [454c 0q 2f 0s 50p], MPC-Qt 1.5 [0c 0q 18f 1165s 2p], Exaile 1.5 [98c 0q 21f 398s 2p], Groove Music 1.5 [1438c 29q 1f 0s 0p], MusikCube 1.5 [178c 0q 20f 4867s 1p], TiMidity++ 1.4 [296c 0q 32f 0s 0p], Kaffeine 1.4 [133c 0q 25f 0s 4p], Quod Libet 1.3 [234c 3q 28f 1768s 12p], Boxee 1.2 [310c 28q 0f 0s 4p], QMPlay2 1.2 [0c 0q 18f 1209s 0p], madplay 1.2 [0c 0q 22f 0s 0p], Parole 1.1 [0c 0q 30f 0s 0p], Qmmp 1.1 [368c 4q 27f 0s 7p], Tauon 1.1 [0c 0q 6f 3009s 0p], Celluloid 1.0 [0c 0q 24f 1494s 0p], mikmod 1.0 [0c 0q 22f 90s 2p], Fooyin 0.9 [0c 0q 17f 2749s 13p], Dopamine 0.8 [0c 0q 4f 2472s 0p], Haruna 0.8 [0c 0q 27f 227s 0p], Doppler 0.7 [0c 10q 2f 0s 0p], WildMIDI 0.6 [62c 0q 26f 249s 1p], Elisa 0.0* [0c 0q 30f 371s 0p], kew 0.0* [0c 0q 0f 3229s 0p], Showtime 0.0* [0c 0q 20f 0s 0p], Screenbox 0.0* [0c 0q 1f 4903s 0p]

## Heisenbug (156)

MusicBee 1.9 [964c 0q 3f 0s 15p], mp3blaster 1.9 [0c 0q 17f 0s 4p], mpg321 1.9 [0c 0q 17f 0s 0p], VOX 1.9 [0c 0q 0f 0s 0p], alsaplayer 1.8 [0c 0q 11f 57s 0p], Jellyfin Media Player 1.8 [0c 0q 8f 0s 4p], ogg123 1.8 [0c 0q 0f 0s 0p], JetAudio 1.8 [229c 0q 1f 0s 0p], Noatun 1.7 [0c 0q 0f 0s 0p], AIMP 1.7 [1155c 8q 5f 0s 11p], nPlayer 1.7 [0c 0q 0f 0s 0p], WinDVD Pro 1.6 [0c 0q 0f 0s 0p], Infuse 1.6 [0c 0q 1f 0s 0p], termusic 1.6 [0c 0q 11f 31s 2p], Banshee 1.6 [0c 0q 5f 0s 0p], QQPlayer 1.6 [0c 0q 0f 0s 0p], Xine 1.6 [189c 2q 19f 0s 1p], DivX Player 1.6 [0c 0q 1f 0s 2p], DeliPlayer 1.5 [0c 0q 0f 0s 0p], XMPlay 1.5 [165c 1q 2f 0s 1p], PlayerPro 1.5 [0c 0q 0f 0s 0p], goobox 1.4 [0c 0q 10f 0s 0p], Musicmatch Jukebox 1.4 [636c 0q 0f 0s 3p], WinPlay3 1.4 [266c 0q 0f 0s 0p], RealJukebox 1.4 [48c 0q 0f 0s 0p], XingMPEG Player 1.4 [0c 0q 0f 0s 0p], JuK 1.4 [96c 0q 2f 0s 0p], BS.Player 1.4 [0c 0q 1f 0s 1p], XBMC4Xbox 1.3 [281c 0q 0f 0s 0p], moc 1.3 [165c 0q 0f 0s 0p], Bomi 1.3 [0c 0q 3f 0s 0p], Light Alloy 1.3 [0c 0q 1f 0s 0p], Baofeng Storm 1.3 [0c 0q 0f 0s 0p], Mpxplay 1.2 [0c 0q 3f 0s 0p], DSPlayer 1.2 [0c 0q 0f 0s 0p], gmusicbrowser 1.2 [0c 0q 11f 0s 0p], Zoom Player 1.2 [0c 0q 0f 0s 0p], JRiver Media Center 1.2 [376c 0q 1f 0s 3p], ALLPlayer 1.2 [59c 0q 1f 0s 0p], goodvibes 1.2 [0c 0q 8f 0s 0p], Musicolet 1.2 [0c 0q 0f 0s 6p], xmp 1.2 [205c 0q 0f 84s 0p], MediaPortal 1.2 [259c 4q 0f 0s 0p], xmms2 1.2 [0c 4q 14f 0s 3p], Vanilla Music 1.1 [0c 0q 0f 0s 0p], Retro Music 1.1 [0c 0q 0f 0s 0p], ModPlug Player 1.1 [0c 0q 0f 0s 1p], Mod4Win 1.1 [0c 0q 0f 0s 0p], Elmedia Player 1.1 [162c 0q 1f 0s 0p], Symphony 1.1 [120c 0q 2f 0s 0p], BlackPlayer 1.1 [0c 0q 0f 0s 1p], Amberol 1.1 [0c 0q 17f 0s 7p], sayonara 1.1 [0c 0q 17f 0s 0p], g4music 1.1 [0c 0q 0f 0s 3p], Yarock 1.1 [0c 0q 8f 3s 0p], Yahoo Music Jukebox 1.1 [83c 0q 0f 0s 0p], doubleTwist 1.1 [0c 0q 0f 0s 1p], LinDVD 1.1 [0c 0q 1f 0s 0p], Beep Media Player 1.1 [0c 0q 0f 0s 2p], lollypop 1.1 [0c 0q 19f 0s 8p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
