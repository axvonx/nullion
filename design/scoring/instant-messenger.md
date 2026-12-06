# Scoring: instant-messenger (Name an instant messenger)

85 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 9 (11%) | 9 | 0 |
| npe | 22 (26%) | 22 | 0 |
| leak | 3 (4%) | 3 | 0 |
| race | 15 (18%) | 15 | 0 |
| heisenbug | 36 (42%) | 36 | 0 |

Same tier as today: 85/85 (100%).

## Off-by-one (9)

Facebook Messenger 7.0* [48980c 1286q 2f 100s 225p], iMessage 6.0* [10333c 470q 0f 0s 1504p], WhatsApp 5.2 [708581c 3270q 2f 0s 5246p], Discord 5.1 [99687c 0q 0f 0s 0p], Slack 5.1 [20198c 0q 14f 0s 0p], Microsoft Teams 5.0* [44991c 5774q 2f 0s 454p], WeChat 5.0* [14820c 314q 5f 0s 431p], AIM 5.0* [6326c 0q 0f 0s 41p], Telegram 4.5 [135541c 57q 0f 0s 0p]

## Null pointer exception (22)

Skype 4.3 [26448c 2691q 10f 0s 809p], IRC 4.2 [15905c 0q 0f 0s 19p], Signal 4.1 [34065c 19q 0f 0s 0p], MSN Messenger 4.0* [9412c 203q 0f 0s 128p], ICQ 4.0* [9229c 0q 0f 0s 0p], Yahoo! Messenger 4.0* [0c 108q 0f 0s 0p], Hangouts 3.0* [0c 685q 0f 0s 183p], Google Talk 2.9 [1727c 394q 0f 0s 71p], mIRC 2.9 [0c 170q 2f 0s 124p], Viber 2.9 [14510c 251q 9f 0s 110p], XMPP 2.8 [5055c 6026q 3f 0s 630p], Windows Messenger 2.6 [0c 0q 0f 0s 7p], Mattermost 2.5 [2045c 156q 8f 0s 326p], LINE 2.4 [0c 5q 1f 0s 0p], Element 2.3 [2759c 0q 0f 0s 0p], BlackBerry Messenger 2.2 [3283c 0q 0f 0s 0p], QQ 2.2 [0c 0q 1f 0s 0p], iChat 2.1 [1232c 56q 0f 0s 20p], Kik 2.1 [0c 0q 0f 0s 2p], Zulip 2.1 [0c 9q 0f 0s 448p], Microsoft Lync 2.0 [0c 0q 0f 0s 6p], Pidgin 2.0* [1790c 0q 42f 0s 28p]

## Memory leak (3)

IBM Sametime 1.8 [0c 67q 0f 0s 22p], Adium 1.7 [555c 51q 1f 0s 27p], Matrix 1.7 [5676c 0q 0f 0s 0p]

## Race condition (15)

Trillian 2.0 [913c 16q 0f 0s 0p], KakaoTalk 1.8 [4129c 3q 3f 0s 22p], Profanity 1.5 [113c 0q 21f 1559s 0p], Threema 1.5 [2574c 0q 2f 0s 65p], Paltalk 1.4 [4414c 0q 0f 0s 2p], Kopete 1.4 [153c 13q 12f 0s 3p], Gajim 1.3 [420c 6q 28f 0s 29p], qTox 1.1 [0c 0q 21f 0s 2p], mcabber 1.0 [0c 0q 25f 0s 1p], Session 1.0* [2646c 0q 4f 1561s 0p], Beeper 1.0* [2085c 0q 6f 0s 0p], Ricochet 0.8 [369c 0q 7f 3920s 0p], Briar 0.7 [1600c 0q 0f 0s 0p], NeoChat 0.6 [0c 0q 32f 0s 6p], Quaternion 0.2 [0c 0q 21f 0s 0p]

## Heisenbug (36)

Wire 1.9 [1008c 0q 15f 0s 0p], Tango 1.8 [0c 0q 4f 0s 0p], Xfire 1.7 [0c 0q 0f 0s 8p], Gadu-Gadu 1.6 [668c 0q 2f 0s 3p], Wickr 1.6 [0c 0q 1f 0s 11p], Ruqola 1.6 [0c 0q 10f 0s 0p], Centericq 1.5 [75c 0q 13f 4s 2p], Tox 1.5 [1423c 0q 0f 0s 0p], Meebo 1.4 [0c 6q 0f 0s 5p], Xabber 1.4 [75c 0q 0f 0s 1p], OSCAR 1.4 [0c 0q 9f 0s 0p], Instantbird 1.3 [0c 0q 1f 0s 1p], QIP 1.3 [0c 0q 0f 0s 0p], Psi 1.3 [144c 0q 0f 0s 0p], Licq 1.3 [0c 0q 6f 17s 0p], eBuddy 1.3 [0c 0q 0f 0s 1p], SIMPLE 1.3 [0c 0q 2f 0s 0p], Spark 1.2 [0c 0q 0f 0s 0p], Zephyr 1.1 [220c 0q 5f 0s 0p], Olvid 1.1 [0c 0q 2f 0s 5p], Digsby 1.1 [0c 3q 1f 0s 1p], Kadu 1.1 [0c 0q 6f 0s 0p], Nimbuzz 1.1 [0c 4q 0f 0s 1p], Miranda NG 1.1 [215c 5q 4f 0s 5p], Empathy 1.1 [117c 0q 7f 0s 0p], Conversations 1.1 [458c 0q 0f 0s 0p], Colloquy 1.0 [145c 0q 0f 0s 0p], Tkabber 1.0 [0c 0q 9f 0s 1p], MXit 1.0 [0c 3q 0f 0s 0p], Hike Messenger 0.9 [0c 0q 0f 0s 0p], Ayttm 0.7 [26c 0q 2f 0s 0p], SILC 0.7 [57c 0q 1f 0s 0p], Message Session Relay Protocol 0.5 [120c 0q 1f 0s 0p], Vacuum-IM 0.5 [0c 0q 9f 0s 15p], OMA Instant Messaging and Presence Service 0.5 [34c 0q 0f 0s 0p], Finch 0.5 [80c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
