# Scoring: video-calling (Name an app or service used to make voice or video calls over the internet)

127 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (4%) | 3 | 0 |
| npe | 15 (12%) | 8 | 0 |
| leak | 8 (6%) | 11 | 0 |
| race | 9 (7%) | 31 | 0 |
| heisenbug | 90 (71%) | 74 | 0 |

Same tier as today: 81/127 (64%).

## Off-by-one (5)

Zoom 6.2 [8771c 0q 0f 0s 0p], Skype 5.6 [26448c 6797q 10f 0s 0p], Discord 5.3 [99687c 20816q 0f 0s 0p], Google Meet 5.3 [12479c 132q 1f 0s 0p], FaceTime 5.3 [6743c 79q 0f 0s 0p]

## Null pointer exception (15)

Google Hangouts 4.3 [4651c 685q 0f 0s 0p], Webex 4.0* [3315c 151q 7f 0s 0p], TeamSpeak 4.0* [2840c 124q 0f 0s 0p], Jitsi Meet 3.6 [2683c 363q 12f 30364s 0p], Google Voice 3.0* [4199c 206q 0f 0s 0p], Mumble 2.5 [1264c 0q 32f 8453s 0p], RingCentral 2.5 [0c 252q 3f 0s 0p], Whereby 2.4 [0c 0q 0f 0s 0p], Ventrilo 2.3 [1708c 11q 1f 2s 0p], Dialpad Meetings 2.2 [216c 0q 1f 0s 0p], Houseparty 2.1 [1630c 0q 0f 0s 0p], Google Duo 2.0* [2076c 9q 0f 0s 0p], GoTo Meeting 2.0* [534c 15q 2f 0s 0p], JioMeet 1.6 [49144c 0q 0f 0s 0p]^, Omegle 1.0* [120190c 0q 0f 0s 0p]^

## Memory leak (8)

Vonage 1.8 [1720c 336q 1f 0s 0p], BigBlueButton 1.8 [967c 200q 0f 0s 0p], Linphone 1.5 [498c 423q 14f 0s 0p], Vidyo 1.3 [198c 63q 0f 0s 0p], HCL Sametime 1.3 [247c 67q 0f 0s 0p], Adobe Connect 1.2 [233c 47q 2f 0s 0p], TokBox 1.2 [213c 817q 0f 0s 0p], Apache OpenMeetings 0.8 [79c 67q 1f 0s 0p]

## Race condition (9)

BlueJeans 1.9 [751c 26q 2f 0s 0p], Microsoft Office Live Meeting 1.6 [75c 23q 0f 0s 0p], Paltalk 1.2 [4414c 0q 0f 0s 0p], Jami 1.1 [1618c 2q 6f 0s 0p], ooVoo 1.1 [910c 13q 0f 0s 0p], Blink 0.7 [1589c 0q 5f 0s 0p], Galene 0.7 [136c 0q 6f 1459s 0p], Nautilus 0.6 [0c 0q 32f 0s 0p], Fluxer 0.4 [4648c 0q 4f 0s 0p]

## Heisenbug (90)

FreeConferenceCall.com 2.0 [56c 0q 0f 0s 0p], Xbox Party Chat 1.9 [0c 0q 0f 0s 0p], X-Lite 1.8 [0c 6q 0f 0s 0p], GoTo Connect 1.7 [0c 0q 0f 0s 0p], Hopin 1.7 [643c 0q 0f 0s 0p], Livestorm 1.6 [113c 0q 0f 0s 0p], Zoiper 1.6 [0c 0q 2f 0s 0p], AnyMeeting 1.6 [17c 0q 0f 0s 0p], Zello 1.6 [0c 0q 0f 0s 0p], Ooma 1.5 [0c 0q 0f 0s 0p], magicJack 1.4 [0c 7q 0f 0s 0p], Fuze 1.4 [221c 0q 0f 0s 0p], Lifesize 1.4 [159c 0q 1f 0s 0p], iMeet 1.4 [28c 0q 0f 0s 0p], Sipgate 1.4 [0c 0q 2f 0s 0p], Azar 1.3 [0c 0q 0f 0s 0p], ConferenceXP 1.3 [48c 0q 0f 0s 0p], NetMeeting 1.3 [507c 8q 0f 0s 0p], Nymgo 1.2 [27c 0q 0f 0s 0p], Libon 1.2 [0c 0q 0f 0s 0p], Genesys Meeting Center 1.2 [0c 0q 0f 0s 0p], MicroSIP 1.2 [0c 0q 4f 0s 0p], VSee 1.1 [300c 0q 1f 0s 0p], InterCall Unified Meeting 1.1 [0c 0q 0f 0s 0p], StarLeaf 1.1 [127c 0q 1f 0s 0p], Rounds 1.1 [0c 0q 0f 0s 0p], Doxy.me 1.1 [0c 0q 0f 0s 0p], Net2Phone 1.1 [174c 0q 0f 0s 0p], BBM Meetings 1.1 [0c 0q 0f 0s 0p], TrueConf 1.1 [0c 0q 0f 0s 0p], Mikogo 1.1 [46c 0q 0f 0s 0p], AT&T Connect 1.1 [0c 0q 0f 0s 0p], Gizmo5 1.1 [83c 0q 0f 0s 0p], LoopUp 1.1 [0c 0q 0f 0s 0p], Camfrog 1.1 [302c 0q 0f 0s 0p], Phoner 1.1 [89c 0q 1f 0s 0p], TeamTalk 1.0 [45c 0q 1f 0s 0p], RealPresence Desktop 1.0 [0c 0q 0f 0s 0p], Twinkle 1.0 [145c 0q 15f 0s 0p], PlaceWare 1.0 [24c 0q 0f 0s 0p], Keku 1.0 [19c 0q 0f 0s 0p], Placetel 1.0 [54c 0q 0f 0s 0p], Voxeet 1.0 [11c 0q 0f 0s 0p], TringMe 1.0 [0c 0q 0f 0s 0p], VideoMost 1.0 [0c 0q 0f 0s 0p], Truphone 0.9 [884c 0q 0f 0s 0p], Elluminate Live 0.9 [22c 0q 0f 0s 0p], Tinychat 0.9 [0c 0q 0f 0s 0p], PowWow365 0.9 [0c 0q 8f 0s 0p], Roger Wilco 0.9 [602c 0q 0f 0s 0p], Scopia 0.9 [43c 0q 0f 0s 0p], CU-SeeMe 0.9 [379c 0q 0f 0s 0p], Telio 0.9 [77c 0q 0f 0s 0p], Ekiga 0.9 [122c 4q 9f 0s 0p], Yuuguu 0.9 [0c 0q 0f 0s 0p], BigMarker 0.8 [54c 0q 0f 0s 0p], Dimdim 0.8 [40c 0q 0f 0s 0p], vzRoom 0.8 [0c 0q 0f 0s 0p], Netviewer 0.8 [36c 0q 0f 0s 0p], MeBeam 0.8 [42c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
