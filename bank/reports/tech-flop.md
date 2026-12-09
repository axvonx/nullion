# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: flop, commercial failure, discontinued, failed, shut down.

## tech-flop

142 candidates; 134 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Google+ | 2 | 5 | 292 | 1.00 | off-by-one | counts | npe | — |
| Path ⚠ counts said off-by-one | 59 | 47 | 2441 | 1.00 | race | judge (override) | race | — |
| Google Lively ⚠ counts said off-by-one | 12 | 6 | 771 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| 32X ⚠ counts said heisenbug | 0 | 0 | 18 | 0.21 | leak | judge (override) | leak | — |
| Kinect ⚠ counts said heisenbug | 0 | 0 | 12 | 0.18 | npe | judge (override) | npe | — |
| CD-i | 1 | 0 | 0 | 0.13 | leak | judge | leak | — |
| Peach | 0 | 0 | 4 | 0.11 | heisenbug | judge | heisenbug | — |
| Digg | 0 | 0 | 3 | 0.10 | race | judge | race | — |
| Atari Jaguar | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Apple Pippin | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Google Daydream View | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Virtual Boy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Wii U ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Dreamcast ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sega Saturn ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 3DO ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PlayStation Vita ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| PlayStation Home ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sega CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amiga CD32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CDTV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Playdia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Casio Loopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| R-Zone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 64DD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zeebo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaserActive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Super A'Can ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PC-FX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| V.Flash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HyperScan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Video Information System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nuon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari 5200 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PlayStation Classic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Games for Windows ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Groove Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Genesis Nomad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PlayStation TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Neo Geo Pocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazon Fire Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Firefox OS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nokia N-Gage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Palm Pre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlackBerry 10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BlackBerry Priv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Surface Duo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nextbit Robin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HTC First ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IBM Simon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IGTV ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Wave ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jelly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZTE Open ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Koo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Betamax ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| HD DVD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DIVX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MiniDisc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Universal Media Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LaserDisc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Digital Audio Tape ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digital Compact Cassette ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Elcaset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DataPlay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PXL2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cartrivision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RCA SelectaVision ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Video 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electronic Video Recording ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Video High Density ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Television Electronic Disc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DVD-Audio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Super Audio CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DualDisc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flexplay | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| PlayTape ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pocket Rockers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highway Hi-Fi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SlotMusic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VideoNow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xbox 360 HD DVD Player ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MicroMV ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CD Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Glass ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Zune ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Nexus Q ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rabbit r1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Apple Interactive Television Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EnTourage eDGe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Stadia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Google Allo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Google Helpouts ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Knol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Clips ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google TV ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pixel Slate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Offers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google Spaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google PowerMeter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Sidewiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hasbro iON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XBAND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Action Max ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TurboGrafx-16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PSX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FM Towns Marty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atari Jaguar CD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Atari XEGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vectrex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TeraDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amstrad Mega PC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GX4000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Openmoko ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ogo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iPhone Air ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Kin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HP Veer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| webOS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BlackBerry Passport ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dell Streak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nokia X ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LG G5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Microsoft Lumia 950 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yahoo Go ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yik Yak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hive Social ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skype Qik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aardvark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Boy Advance Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Total Hi Def ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Game Wave Family Entertainment System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rocket eBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chumby ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xohm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orkut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Google OnHub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Video ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nest Secure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Bulletin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): 32X (counts said heisenbug, now leak), Kinect (counts said heisenbug, now npe), Path (counts said off-by-one, now race), Google Lively (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## tech-flop
_Name a tech product flop_

Works on my machine:
- [ ] Virtual Boy
- [ ] 32X
- [ ] 3DO
- [ ] Atari Jaguar
- [ ] Nokia N-Gage
- [ ] Microsoft Kin
- [ ] Firefox OS
- [ ] BlackBerry Passport
- [ ] Google Wave
- [ ] Path
- [ ] Jelly
- [ ] Digg
- [ ] Yik Yak
- [ ] Laserdisc
- [ ] Digital Audio Tape
- [ ] CD-i
- [ ] MiniDisc
- [ ] LaserDisc
- [ ] HD DVD
- [ ] Zune
- [ ] Apple Pippin
- [ ] Nexus Q
- [ ] Google Allo
- [ ] Orkut
- [ ] other: 

Bit Flip:
- [ ] Casio Loopy
- [ ] Action Max
- [ ] XBAND
- [ ] Zeebo
- [ ] Super A'Can
- [ ] Ogo
- [ ] Nextbit Robin
- [ ] IBM Simon
- [ ] HP Veer
- [ ] Nokia X
- [ ] Peach
- [ ] ZTE Open
- [ ] Yahoo Go
- [ ] Skype Qik
- [ ] Flexplay
- [ ] PXL2000
- [ ] Elcaset
- [ ] Highway Hi-Fi
- [ ] DIVX
- [ ] Apple Interactive Television Box
- [ ] Chumby
- [ ] EnTourage eDGe
- [ ] Knol
- [ ] Google Lively
- [ ] Google Helpouts
- [ ] Google Knol
- [ ] Google PowerMeter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 38 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 29 |
| aliases | done | 22 |
| recall | failed | 133 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## tech-flop
_Name a tech product flop_

Works on my machine:
- [ ] Virtual Boy
- [ ] 32X
- [ ] 3DO
- [ ] Atari Jaguar
- [ ] Nokia N-Gage
- [ ] Microsoft Kin
- [ ] Firefox OS
- [ ] BlackBerry Passport
- [ ] Google Wave
- [ ] Path
- [ ] Jelly
- [ ] Digg
- [ ] Yik Yak
- [ ] Laserdisc
- [ ] Digital Audio Tape
- [ ] CD-i
- [ ] MiniDisc
- [ ] LaserDisc
- [ ] HD DVD
- [ ] Zune
- [ ] Apple Pippin
- [ ] Nexus Q
- [ ] Google Allo
- [ ] Orkut
- [ ] other: 

Bit Flip:
- [ ] Casio Loopy
- [ ] Action Max
- [ ] XBAND
- [ ] Zeebo
- [ ] Super A'Can
- [ ] Ogo
- [ ] Nextbit Robin
- [ ] IBM Simon
- [ ] HP Veer
- [ ] Nokia X
- [ ] Peach
- [ ] ZTE Open
- [ ] Yahoo Go
- [ ] Skype Qik
- [ ] Flexplay
- [ ] PXL2000
- [ ] Elcaset
- [ ] Highway Hi-Fi
- [ ] DIVX
- [ ] Apple Interactive Television Box
- [ ] Chumby
- [ ] EnTourage eDGe
- [ ] Knol
- [ ] Google Lively
- [ ] Google Helpouts
- [ ] Google Knol
- [ ] Google PowerMeter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 38 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 29 |
| aliases | done | 22 |
| recall | failed | 10 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:51 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 153 -> 153 (0 added). Scope: existing.
- Head recall (probe of 59): 43 -> 43 playable. Still missed (no source names them; add by hand if they belong): HP TouchPad, NeXT Computer, Microsoft Surface RT, Motorola ROKR E1, Ubuntu Touch, MeeGo, Nokia N9, Google Buzz, Microsoft Mixer, Apple Ping, Facebook Home, Yahoo Pipes, Lotus Jazz, Lotus Improv, Apple Cyberdog, Ashton-Tate Framework.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none; scope Main sources written: Video storage, Home video game consoles, Audio storage.
- Cost: 1 calls, 6,098 tokens in, 14,332 out; 61 s wall (memory 57s, sources 4s).

### Added, by tier

## tech-flop
_Name a tech product flop_

Works on my machine:
- [ ] Virtual Boy
- [ ] 32X
- [ ] 3DO
- [ ] Atari Jaguar
- [ ] Nokia N-Gage
- [ ] Microsoft Kin
- [ ] Firefox OS
- [ ] BlackBerry Passport
- [ ] Google Wave
- [ ] Path
- [ ] Jelly
- [ ] Digg
- [ ] Yik Yak
- [ ] Laserdisc
- [ ] Digital Audio Tape
- [ ] CD-i
- [ ] MiniDisc
- [ ] LaserDisc
- [ ] HD DVD
- [ ] Zune
- [ ] Apple Pippin
- [ ] Nexus Q
- [ ] Google Allo
- [ ] Orkut
- [ ] other: 

Bit Flip:
- [ ] Casio Loopy
- [ ] Action Max
- [ ] XBAND
- [ ] Zeebo
- [ ] Super A'Can
- [ ] Ogo
- [ ] Nextbit Robin
- [ ] IBM Simon
- [ ] HP Veer
- [ ] Nokia X
- [ ] Peach
- [ ] ZTE Open
- [ ] Yahoo Go
- [ ] Skype Qik
- [ ] Flexplay
- [ ] PXL2000
- [ ] Elcaset
- [ ] Highway Hi-Fi
- [ ] DIVX
- [ ] Apple Interactive Television Box
- [ ] Chumby
- [ ] EnTourage eDGe
- [ ] Knol
- [ ] Google Lively
- [ ] Google Helpouts
- [ ] Google Knol
- [ ] Google PowerMeter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 38 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 29 |
| aliases | done | 22 |
| recall | failed | 133 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## tech-flop
_Name a tech product flop_

Works on my machine:
- [ ] Virtual Boy
- [ ] 32X
- [ ] 3DO
- [ ] Atari Jaguar
- [ ] Nokia N-Gage
- [ ] Microsoft Kin
- [ ] Firefox OS
- [ ] BlackBerry Passport
- [ ] Google Wave
- [ ] Path
- [ ] Jelly
- [ ] Digg
- [ ] Yik Yak
- [ ] Laserdisc
- [ ] Digital Audio Tape
- [ ] CD-i
- [ ] MiniDisc
- [ ] LaserDisc
- [ ] HD DVD
- [ ] Zune
- [ ] Apple Pippin
- [ ] Nexus Q
- [ ] Google Allo
- [ ] Orkut
- [ ] other: 

Bit Flip:
- [ ] Casio Loopy
- [ ] Action Max
- [ ] XBAND
- [ ] Zeebo
- [ ] Super A'Can
- [ ] Ogo
- [ ] Nextbit Robin
- [ ] IBM Simon
- [ ] HP Veer
- [ ] Nokia X
- [ ] Peach
- [ ] ZTE Open
- [ ] Yahoo Go
- [ ] Skype Qik
- [ ] Flexplay
- [ ] PXL2000
- [ ] Elcaset
- [ ] Highway Hi-Fi
- [ ] DIVX
- [ ] Apple Interactive Television Box
- [ ] Chumby
- [ ] EnTourage eDGe
- [ ] Knol
- [ ] Google Lively
- [ ] Google Helpouts
- [ ] Google Knol
- [ ] Google PowerMeter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 38 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 29 |
| aliases | done | 22 |
| recall | failed | 30 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (41): HP TouchPad, Microsoft Surface RT, Power Mac G4 Cube, Gizmondo, Tapwave Zodiac, Coleco Adam, Apple III, Spotify Car Thing, IBM PCjr, Motorola ROKR E1, Samsung Bada, YotaPhone, Google Buzz, Apple Ping, Microsoft Mixer, Qwikster, Google Health, IBM TopView, Xerox Star, Apple OpenDoc, Sinclair C5, Lytro Illum, BlackBerry PlayBook, MeeGo, Essential Phone, OnLive, MobileMe, eWorld, Windows RT, Polavision, SuperDisk, Iomega Clik!, Floptical, 3Com Audrey, Commodore SX-64, CueCat, JooJoo, Macintosh Portable, Macintosh XL, Mattel Aquarius, Nokia Lumia.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tech-flop.md: 4.
- Left for you in the Inbox: 36 (36 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:56 UTC (Sonnet; precision check 6/7; flagged (stayed in the Inbox): OS/2 (IBM/Microsoft OS/2 shipped and sold for years (millions of copies); lost to Windows but is not clearly documented as a commercial flop in the scope; borderline, from memory only.))

- Accepted into their suggested tiers as (auto), no source names them (6): BeOS, Lotus Jazz, Osborne Executive, Poqet PC, MSN TV, TI-99/4.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/tech-flop.md: 3.
- Left for you in the Inbox: 34 (34 unsure, 0 titles to name, 0 clash with a tiered name).

## Precision sample

20/20 sampled answers are members (100%); 14/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/tech-flop.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Flexplay; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 139, pass B kept 140 of 5572 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 57/61 well-known probe answers playable (93%, bar 80% for claude-sonnet-5-5); all depths 81/88 (92%); 7 Inbox-only, 0 added to the Inbox; misses: Lotus Jazz, OS/2 Warp, Microsoft Songsmith, Taligent, BeOS, QuickDraw GX, Apple Cyberdog (design/recall/tech-flop-probe.md) |
| link coverage | PASS | 81/196 answers have an article (0 found now) (41%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 14/20 with acceptable tier |
| answer count | PASS | 196 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | video-game-console: 39/196 (20%) already score there, e.g. virtual boy, wii u, dreamcast, ouya, sega saturn; killed-by-google: 23/196 (12%) already score there, e.g. google+, google glass, google stadia, google allo, google tv; video-game-console-1990s: 21/196 (11%) already score there, e.g. virtual boy, dreamcast, sega saturn, atari jaguar, playdia |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 50 | 50 |
| Memory leak | 8 | 8 |
| Race condition | 19 | 19 |
| Heisenbug | 113 | 113 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 36.

Source gaps (report only, adopting a source is the owner's call): 8 listed answers the bank lacks; 13 proposed sources exist (design/source-audit/tech-flop.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Flexplay**: oddity: Flexplay DVDs became unreadable about 48 hours after the package was opened, because a layer in the disc oxidised on contact with air.
- **Works on my machine: none**: The famous flops here (Virtual Boy, Zune, Google Wave, Nokia N-Gage) are answers a tech-literate player would type sincerely, and the deeper cuts are obscure rather than known as a shibboleth.

Contenders:

- Bit Flip: PXL2000: oddity: The PXL2000 recorded low-resolution black-and-white video onto ordinary audio cassettes by running the tape at high speed, and it later became a cult tool for experimental filmmakers.
- Bit Flip: XBAND: first: XBAND was a dial-up modem cartridge for the SNES and Genesis that offered online matchmaking and multiplayer over phone lines in the mid-1990s.
- Works on my machine: DIVX: Circuit City's pay-per-view DVD format that self-locked discs, an in-the-know flop pick, though many tech-literate players would type it sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## tech-flop
_Name a tech product flop_

Works on my machine:
- [ ] Virtual Boy
- [ ] 32X
- [ ] 3DO
- [ ] Atari Jaguar
- [ ] Nokia N-Gage
- [ ] Microsoft Kin
- [ ] Firefox OS
- [ ] BlackBerry Passport
- [ ] Google Wave
- [ ] Path
- [ ] Jelly
- [ ] Digg
- [ ] Yik Yak
- [ ] Laserdisc
- [ ] Digital Audio Tape
- [ ] CD-i
- [ ] MiniDisc
- [ ] LaserDisc
- [ ] HD DVD
- [ ] Zune
- [ ] Apple Pippin
- [ ] Nexus Q
- [ ] Google Allo
- [ ] Orkut
- [ ] other: 

Bit Flip:
- [ ] Casio Loopy
- [ ] Action Max
- [ ] XBAND
- [ ] Zeebo
- [ ] Super A'Can
- [ ] Ogo
- [ ] Nextbit Robin
- [ ] IBM Simon
- [ ] HP Veer
- [ ] Nokia X
- [ ] Peach
- [ ] ZTE Open
- [ ] Yahoo Go
- [ ] Skype Qik
- [ ] Flexplay
- [ ] PXL2000
- [ ] Elcaset
- [ ] Highway Hi-Fi
- [ ] DIVX
- [ ] Apple Interactive Television Box
- [ ] Chumby
- [ ] EnTourage eDGe
- [ ] Knol
- [ ] Google Lively
- [ ] Google Helpouts
- [ ] Google Knol
- [ ] Google PowerMeter
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 38 |
| harvest | done | 0 |
| filter | done | 66 |
| compare | done | 0 |
| escalate | done | 31 |
| merge | done | 29 |
| aliases | done | 24 |
| recall | done | 59 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 2 |
| report | running |  |
