# Scoring: instant-messenger (Name an instant messenger)

85 answers (Bit Flip and Works on my machine left out); 12 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 9 (11%) | 9 | 0 |
| npe | 22 (26%) | 22 | 0 |
| leak | 3 (4%) | 3 | 0 |
| race | 15 (18%) | 15 | 0 |
| heisenbug | 36 (42%) | 36 | 0 |

Same tier as today: 85/85 (100%).

## Off-by-one (9)

Facebook Messenger 7.0* [48980c 1286q 2f 100s], iMessage 6.0* [10333c 470q 0f 0s], WhatsApp 5.2 [708581c 3270q 2f 0s], Discord 5.1 [99687c 0q 0f 0s], Slack 5.1 [20198c 0q 14f 0s], Microsoft Teams 5.0* [44991c 5774q 2f 0s], WeChat 5.0* [14820c 314q 5f 0s], AIM 5.0* [6326c 0q 0f 0s], Telegram 4.5 [135541c 57q 0f 0s]

## Null pointer exception (22)

Skype 4.3 [26448c 2691q 10f 0s], IRC 4.2 [15905c 0q 0f 0s], Signal 4.1 [34065c 19q 0f 0s], MSN Messenger 4.0* [9412c 203q 0f 0s], ICQ 4.0* [9229c 0q 0f 0s], Yahoo! Messenger 4.0* [0c 108q 0f 0s], Hangouts 3.0* [0c 685q 0f 0s], Google Talk 2.9 [1727c 394q 0f 0s], mIRC 2.9 [0c 170q 2f 0s], Viber 2.9 [14510c 251q 9f 0s], XMPP 2.8 [5055c 6026q 3f 0s], Windows Messenger 2.6 [0c 0q 0f 0s], Mattermost 2.5 [2045c 156q 8f 0s], LINE 2.4 [0c 5q 1f 0s], Element 2.3 [2759c 0q 0f 0s], BlackBerry Messenger 2.2 [3283c 0q 0f 0s], QQ 2.2 [0c 0q 1f 0s], iChat 2.1 [1232c 56q 0f 0s], Kik 2.1 [0c 0q 0f 0s], Zulip 2.1 [0c 9q 0f 0s], Microsoft Lync 2.0 [0c 0q 0f 0s], Pidgin 2.0* [1790c 0q 42f 0s]

## Memory leak (3)

IBM Sametime 1.8 [0c 67q 0f 0s], Adium 1.7 [555c 51q 1f 0s], Matrix 1.7 [5676c 0q 0f 0s]

## Race condition (15)

Trillian 2.0 [913c 16q 0f 0s], KakaoTalk 1.8 [4129c 3q 3f 0s], Profanity 1.5 [113c 0q 21f 1559s], Threema 1.5 [2574c 0q 2f 0s], Paltalk 1.4 [4414c 0q 0f 0s], Kopete 1.4 [153c 13q 12f 0s], Gajim 1.3 [420c 6q 28f 0s], qTox 1.1 [0c 0q 21f 0s], mcabber 1.0 [0c 0q 25f 0s], Session 1.0* [2646c 0q 4f 1561s], Beeper 1.0* [2085c 0q 6f 0s], Ricochet 0.8 [369c 0q 7f 3920s], Briar 0.7 [1600c 0q 0f 0s], NeoChat 0.6 [0c 0q 32f 0s], Quaternion 0.2 [0c 0q 21f 0s]

## Heisenbug (36)

Wire 1.9 [1008c 0q 15f 0s], Tango 1.8 [0c 0q 4f 0s], Xfire 1.7 [0c 0q 0f 0s], Gadu-Gadu 1.6 [668c 0q 2f 0s], Wickr 1.6 [0c 0q 1f 0s], Ruqola 1.6 [0c 0q 10f 0s], Centericq 1.5 [75c 0q 13f 4s], Tox 1.5 [1423c 0q 0f 0s], Meebo 1.4 [0c 6q 0f 0s], Xabber 1.4 [75c 0q 0f 0s], OSCAR 1.4 [0c 0q 9f 0s], Instantbird 1.3 [0c 0q 1f 0s], QIP 1.3 [0c 0q 0f 0s], Psi 1.3 [144c 0q 0f 0s], Licq 1.3 [0c 0q 6f 17s], eBuddy 1.3 [0c 0q 0f 0s], SIMPLE 1.3 [0c 0q 2f 0s], Spark 1.2 [0c 0q 0f 0s], Zephyr 1.1 [220c 0q 5f 0s], Olvid 1.1 [0c 0q 2f 0s], Digsby 1.1 [0c 3q 1f 0s], Kadu 1.1 [0c 0q 6f 0s], Nimbuzz 1.1 [0c 4q 0f 0s], Miranda NG 1.1 [215c 5q 4f 0s], Empathy 1.1 [117c 0q 7f 0s], Conversations 1.1 [458c 0q 0f 0s], Colloquy 1.0 [145c 0q 0f 0s], Tkabber 1.0 [0c 0q 9f 0s], MXit 1.0 [0c 3q 0f 0s], Hike Messenger 0.9 [0c 0q 0f 0s], Ayttm 0.7 [26c 0q 2f 0s], SILC 0.7 [57c 0q 1f 0s], Message Session Relay Protocol 0.5 [120c 0q 1f 0s], Vacuum-IM 0.5 [0c 0q 9f 0s], OMA Instant Messaging and Presence Service 0.5 [34c 0q 0f 0s], Finch 0.5 [80c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
