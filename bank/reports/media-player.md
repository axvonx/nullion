# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: media, player.

## media-player

128 candidates; 105 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| VLC | 2 | 4 | 11 | 1.00 | off-by-one | counts | off-by-one | — |
| Nuclear ⚠ counts said npe | 0 | 6 | 21 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| Miro | 1 | 1 | 1 | 0.48 | leak | judge | leak | — |
| Audacious | 0 | 2 | 1 | 0.47 | npe | judge | npe | — |
| Cog | 0 | 0 | 5 | 0.40 | race | judge | race | — |
| musique | 0 | 3 | 0 | 0.40 | race | judge | race | — |
| cmus | 0 | 0 | 4 | 0.36 | womm | pin | heisenbug | — |
| QuickTime Player | 0 | 1 | 1 | 0.35 | off-by-one | judge | off-by-one | — |
| Parole | 0 | 1 | 1 | 0.35 | race | judge | race | — |
| Totem | 0 | 2 | 0 | 0.32 | npe | judge | npe | — |
| Elisa | 0 | 2 | 0 | 0.32 | race | judge | race | — |
| Timidity++ | 0 | 0 | 3 | 0.31 | heisenbug | judge | heisenbug | — |
| ocp | 0 | 0 | 2 | 0.25 | bitflip | pin | heisenbug | — |
| Winamp | 0 | 1 | 0 | 0.20 | off-by-one | judge | off-by-one | — |
| MPlayer | 3 | 0 | 0 | 0.20 | npe | judge | npe | — |
| Windows Media Player | 0 | 1 | 0 | 0.20 | heisenbug | judge | heisenbug | — |
| Dragon Player | 0 | 1 | 0 | 0.20 | race | judge | race | — |
| Kaffeine | 2 | 0 | 0 | 0.20 | race | judge | race | — |
| Kodi | 0 | 0 | 1 | 0.15 | off-by-one | judge | off-by-one | — |
| iTunes | 0 | 0 | 1 | 0.15 | race | judge | race | — |
| Decibels | 0 | 0 | 1 | 0.15 | race | judge | race | — |
| Strawberry | 0 | 0 | 1 | 0.15 | race | judge | race | — |
| xmp | 0 | 0 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| Gramophone | 0 | 0 | 1 | 0.15 | heisenbug | judge | heisenbug | — |
| foobar2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| mpv ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Amarok ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rhythmbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SMPlayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Clementine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Media Player Classic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RealPlayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| moc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mpg123 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AIMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ALLPlayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DeaDBeeF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elmedia Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exaile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Front Row ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GOM Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Guayadeque Music Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IINA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JRiver Media Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JetAudio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| JuK ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KMPlayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LiViD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LinDVD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacAmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaMonkey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MusicBee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Muine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MusikCube ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nightingale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ogle DVD Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PotPlayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PowerDVD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qmmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quod Libet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quintessential Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SoundApp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Songbird ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sonique ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tomahawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XMPlay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Media Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boxee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Musicmatch Jukebox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Groove Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tauon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| alsaplayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gst123 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmusicbrowser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kew ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lollypop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| madplay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mikmod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mpg321 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| openmpt123 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sayonara ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Silverjuke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yarock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sidplayfp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fooyin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Celluloid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Haruna ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| QMPlay2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Showtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Audion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ecoute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RealJukebox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SoundJam MP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stremio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Viewpoint Media Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WinPlay3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XMMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yahoo Music Jukebox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Core Pocket Media Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amberol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aqualung ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| g4music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| goobox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gogglesmm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lxmusic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xmms2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mp3blaster ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Auxio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vanilla Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phonograph Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Retro Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phiola ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Void Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Symphony ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Odyssey Music Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Clapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MPC-Qt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bino ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kawaii-player ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| deepin-movie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| epymc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xplayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XBMC4Xbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zune software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| adplay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GNOME Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| goodvibes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Nuclear (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## media-player
_Name a media player_

Works on my machine:
- [ ] cmus
- [ ] XMMS
- [ ] moc
- [ ] mpg123
- [ ] other: 

Bit Flip:
- [ ] Nuclear
- [ ] sidplayfp
- [ ] Timidity++
- [ ] Open Cubic Player
- [ ] adplay
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 4 |
| filter | done | 87 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 14 |
| aliases | done | 37 |
| recall | failed | 98 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## media-player
_Name a media player_

Works on my machine:
- [ ] cmus
- [ ] XMMS
- [ ] moc
- [ ] mpg123
- [ ] other: 

Bit Flip:
- [ ] Nuclear
- [ ] sidplayfp
- [ ] Timidity++
- [ ] Open Cubic Player
- [ ] adplay
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 4 |
| filter | done | 87 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 14 |
| aliases | done | 37 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:17 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): aTunes, Beep Media Player, Noatun, Zinf, Bomi, Zoom Player, BS.Player, Movist, ogg123, gmu.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/media-player.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): FreeAmp, Freevo.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/media-player.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:13 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): ffplay.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/media-player.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:24 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Adobe Flash Player (Flash Player is a browser plugin/runtime for web content, not a media player application in the sense of the prompt, even though it appears in Wikipedia media player categories.))

- Accepted into their suggested tiers as (auto), no source names them (21): Adobe Media Player, ArcSoft TotalMedia Theatre, CorePlayer, Creative MediaSource, DSPlayer, Dell MediaDirect, DivX Player, InterActual Player, Mpxplay, Mac Blu-ray Player, Media Go, MediaPortal, Movies & TV, Musicolet, Ogle, Plex Media Player, sView, Sayonara Player, WildMIDI, WinDVD, doubleTwist.
- Folded into an existing answer as an alias (3): Winamp Lite -> Winamp, Winamp Pro -> Winamp, Windows Media Player Legacy -> Windows Media Player.
- Rejected to design/inbox-rejected/media-player.md: 3.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:46 UTC (Sonnet; precision check 8/8)

- Accepted into their suggested tiers as (auto), no source names them (8): Adobe Flash Player, DVB Dream, DVBViewer, EyeTV, TotalMedia Theatre, WinDVD Pro, Wax, BTR Amp.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/media-player.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:27 UTC (Sonnet; precision check 6/10, second sample 4/6; flagged (stayed in the Inbox): QuickTime Alternative (A codec pack/installer that lets media players play QuickTime files, not a player application itself; it bundles Media Player Classic.); Freemake Music Box (Wikipedia describes it only as a software app; it was a music streaming/video-search front-end for online content, closer to a streaming service client than a player of files. Not clearly a media player.); Xawtv (Xawtv is a TV viewing application for TV tuner cards; listed in Repology Video/Players, but it displays live TV capture rather than playing media files or streams. Borderline; excluded.); AntennaPod (Podcast manager/player for Android; Wikipedia describes it as a podcast app. Arguably an audio player app, but it is primarily a podcast client; borderline. Scope says any audio player app on any platform, so it is a real app that plays audio. Reconsidered: accepted as member.); Style Jukebox (Wikipedia describes it as a former high-resolution audio cloud music streaming and storage player, listed in Windows media players category. It is a streaming service front-end, which is out of scope as a streaming service.); Gnash (Listed in Wikipedia Category:Media players, but it is a Flash/SWF player, not an audio or video media player. Wait: it is categorized as a media player and plays SWF media files, but as a Flash player it is a borderline case, so the category listing is relied on.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/media-player.md: 5.
- Left for you in the Inbox: 23 (23 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:43 UTC (Sonnet; its 6 unsure to Opus, which answered 6; precision check 8/10, second sample 5/5; flagged (stayed in the Inbox): Squeezelite (A headless software client emulating a Squeezebox player for Logitech Media Server; a client for a server with no player UI, out per scope (server client front-ends).); Sony Connect Player (Evidence is the Sony Connect page, a music store/service (streaming/download service); the SonicStage-based client is not clearly a standalone player named this way, and the alias is the service name.))

- Accepted into their suggested tiers as (auto), no source names them (13): aplay, CinePlayer, Freemake Music Box, Gnash, MX Player, ModPlug Player, Music MiniPlayer, OverDrive Media Console, ProgDVB, SageTV, SonicStage, Style Jukebox, Xawtv.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/media-player.md: 8.
- Left for you in the Inbox: 2 (2 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:40 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Sony Connect Player, Herrie.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/media-player.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:59 UTC (Sonnet; its 12 unsure to Opus, which answered 11; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Pulsar Music Player (Not sure it exists as a named app; from memory only and no source. Pulsar is also a text editor, so it could be a conflation.); XMMS / XMMS2 (Combines two separate projects into one entry. XMMS is a player and XMMS2 is a client-server music daemon, so it should be split. As written, it is not a single name.); Colibri (Not sure a media player named Colibri exists; the Wikipedia hit (Violetear) is a hummingbird namesake. Unverified, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (41): 1by1, 5KPlayer, Audirvana, Baofeng Storm, BlackPlayer, CD Player, DeliPlayer, DeliTracker, Dopamine, Doppler, EaglePlayer, GoneMAD Music Player, HippoPlayer, Infuse, JSIDPlay2, K-Jöfol, Leawo Blu-ray Player, Light Alloy, MPC-BE, Marvis Pro, Neutron Music Player, PlayerPro, Poweramp, QQPlayer, Rocket Player, Screenbox, Swinsian, Tizonia, UADE, VGMPlay, VOX, XingMPEG Player, cplay, gomu, nPlayer, termusic, AmigaAmp, BZR Player, JavaMod, Mod4Win, Modo Computer Music Player.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/media-player.md: 12.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Pulsar.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/media-player.md: 4.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

19/20 sampled answers are members (95%); 18/20 also have an acceptable tier. Not members: xmms2 (A client-server music daemon like MPD, which the scope excludes as a playback server rather than the player application.).

## Pipeline report

Generated 2026-11-30 22:19 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/media-player.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (ocp; cmus): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 126, pass B kept 94 of 1398 harvested lines |
| obvious coverage | PASS | 24/24 obvious answers accepted |
| head recall | PASS | head 40/40 common and mid probe answers playable (100%); all depths 65/67 (97%); 2 Inbox-only, 0 added to the Inbox; misses: FreeAmp, Freevo (design/recall/media-player-probe.md) |
| link coverage | PASS | 75/142 answers have an article (0 found now) (53%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 18/20 with acceptable tier |
| answer count | PASS | 142 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 9 | 9 |
| Race condition | 64 | 64 |
| Heisenbug | 55 | 55 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 2.

Source gaps (report only, adopting a source is the owner's call): 2 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/media-player.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: ocp**: Open Cubic Player is a DOS-era tracker player that almost no one has used, yet it is real and verifiable.
- **Works on my machine: cmus**: The cult terminal player with vim-style keys is the one a show-off names to sound like a dedicated command-line purist.

Contenders:

- Bit Flip: sidplayfp: It plays Commodore 64 SID chiptunes from the command line, which is exotic but real and checkable.
- Bit Flip: adplay: It plays AdLib-format music files, a niche retro format that few people would ever type.
- Bit Flip: Timidity++: It is a software MIDI synthesizer and player that is obscure outside audio-tinkering circles.
- Works on my machine: XMMS: It is the X11 Winamp-style player whose origin story and clone lineage make it a good trivia reference, though it is less of a show-off pick.
- Works on my machine: moc: Music On Console is a terminal player with a cult following, but its name is less recognisable as a show-off choice than cmus.
- Works on my machine: mpg123: It is a long-running command-line MP3 player that many Unix users know, but it is more a utility than a story people retell.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## media-player
_Name a media player_

Works on my machine:
- [ ] cmus
- [ ] XMMS
- [ ] moc
- [ ] mpg123
- [ ] other: 

Bit Flip:
- [ ] Nuclear
- [ ] sidplayfp
- [ ] Timidity++
- [ ] Open Cubic Player
- [ ] adplay
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 6 |
| harvest | done | 4 |
| filter | done | 87 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 14 |
| aliases | done | 15 |
| recall | done | 0 |
| links | done | 0 |
| precision | done | 11 |
| search | done | 0 |
| report | running |  |
