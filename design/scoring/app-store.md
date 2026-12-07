# Scoring: app-store (Name an app store or game store)

58 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (14%) | 3 | 0 |
| npe | 13 (22%) | 11 | 0 |
| leak | 2 (3%) | 7 | 0 |
| race | 5 (9%) | 17 | 0 |
| heisenbug | 30 (52%) | 20 | 0 |

Same tier as today: 32/58 (55%).

## Off-by-one (8)

App Store 6.2 [7552c 8143q 0f 0s 0p], Mac App Store 6.0* [42672c 533q 0f 0s 0p], Google Play 6.0 [64299c 11734q 1f 31s 0p], Steam 5.8 [61217c 0q 27f 0s 0p], Nintendo eShop 5.0* [3135c 0q 0f 0s 0p], PlayStation Store 5.0* [2712c 0q 0f 0s 0p], Epic Games Store 4.6 [4341c 0q 1f 0s 0p], Microsoft Store 4.4 [5661c 1093q 0f 0s 0p]

## Null pointer exception (13)

itch.io 4.2 [12453c 0q 7f 2936s 0p], Xbox Games Store 4.0* [1427c 0q 0f 0s 0p], Humble Store 3.0* [0c 0q 0f 0s 0p], GOG 3.0 [13624c 0q 0f 0s 0p], Amazon Appstore 2.8 [1470c 187q 0f 0s 0p], Battle.net 2.8 [2803c 0q 2f 0s 0p], Origin 2.7 [1805c 0q 2f 0s 0p], Ubuntu Software Center 2.6 [412c 0q 0f 0s 0p], F-Droid 2.5 [9974c 19q 1f 0s 0p], Ubisoft Connect 2.4 [1047c 1q 3f 0s 0p], Huawei AppGallery 2.1 [1148c 124q 0f 0s 0p], Galaxy Store 2.1 [2229c 5q 0f 0s 0p], Meta Horizon Store 2.1 [144c 0q 0f 0s 0p]

## Memory leak (2)

Windows Phone Store 1.6 [552c 75q 0f 0s 0p], BlackBerry World 1.4 [465c 56q 0f 0s 0p]

## Race condition (5)

Flathub 2.0 [4907c 0q 0f 0s 0p], Aptoide 1.8 [2613c 0q 0f 0s 0p], TapTap 1.6 [1669c 0q 1f 0s 0p], Snap Store 1.6 [3647c 0q 0f 0s 0p], Nutaku 0.9 [3608c 0q 0f 0s 0p]

## Heisenbug (30)

IndieGala 1.9 [159c 0q 0f 0s 0p], GamersGate 1.6 [376c 0q 0f 0s 0p], Green Man Gaming 1.6 [766c 0q 0f 0s 0p], AltStore 1.6 [1150c 2q 0f 0s 0p], Setapp 1.6 [157c 0q 1f 0s 0p], Wii Shop Channel 1.5 [1253c 0q 0f 0s 0p], Cafe Bazaar 1.4 [1371c 0q 0f 0s 0p], GetJar 1.3 [296c 0q 0f 0s 0p], Windows Marketplace 1.3 [349c 0q 0f 0s 0p], Ovi Store 1.1 [899c 4q 0f 0s 0p], GameHouse 1.1 [800c 0q 0f 0s 0p], RealArcade 1.1 [345c 0q 0f 0s 0p], Impulse 1.1 [175c 0q 1f 0s 0p], Direct2Drive 1.1 [341c 0q 0f 0s 0p], Desura 1.0 [1049c 0q 1f 0s 0p], RuStore 1.0 [794c 0q 1f 0s 0p], Playism 1.0 [1221c 0q 0f 0s 0p], Mobile9 0.9 [0c 0q 0f 0s 0p], N-Gage 0.9 [1424c 0q 0f 0s 0p], Intel AppUp 0.8 [68c 0q 0f 0s 0p], Allmyapps 0.8 [13c 0q 0f 0s 0p], GameTap 0.8 [0c 0q 0f 0s 0p], Handango 0.8 [164c 0q 0f 0s 0p], Opera Mobile Store 0.7 [184c 0q 0f 0s 0p], Palm App Catalog 0.7 [0c 0q 0f 0s 0p], Metaboli 0.7 [175c 0q 0f 0s 0p], Windows Marketplace for Mobile 0.7 [96c 0q 0f 0s 0p], PlayNow Arena 0.6 [41c 0q 0f 0s 0p], Robot Cache 0.4 [182c 0q 0f 0s 0p], Manifesto Games 0.4 [44c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
