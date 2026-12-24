# Scoring: instant-messenger (Name an instant messenger)

286 answers (Bit Flip and Works on my machine left out); 46 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 9 (3%) | 10 | 0 |
| npe | 42 (15%) | 27 | 0 |
| leak | 13 (5%) | 30 | 0 |
| race | 33 (12%) | 100 | 0 |
| heisenbug | 189 (66%) | 119 | 0 |

Same tier as today: 169/286 (59%).

## Off-by-one (9)

Facebook Messenger 7.0* [48980c 1308q 2f 100s 225p], iMessage 6.0* [10333c 4544q 0f 0s 1504p], WhatsApp 5.2 [708581c 3270q 2f 0s 5246p], Discord 5.1 [99687c 0q 0f 0s 0p], Slack 5.1 [20198c 0q 14f 0s 0p], Microsoft Teams 5.0* [44991c 5774q 3f 0s 454p], WeChat 5.0* [14820c 314q 5f 0s 431p], AIM 5.0* [6326c 0q 0f 0s 41p], Telegram 4.5 [135541c 57q 0f 0s 0p]

## Null pointer exception (42)

Skype 4.3 [26448c 2691q 10f 0s 809p], IRC 4.2 [15905c 0q 0f 0s 19p], Signal 4.1 [34065c 19q 0f 0s 0p], MSN Messenger 4.0* [9412c 203q 0f 0s 128p], ICQ 4.0* [9229c 0q 0f 0s 0p], Messenger 4.0* [0c 0q 1f 0s 225p], Yahoo! Messenger 4.0* [0c 108q 0f 0s 0p], Hangouts 3.0* [0c 685q 0f 0s 183p], Google Talk 2.9 [1727c 394q 1f 0s 71p], mIRC 2.9 [2977c 170q 2f 0s 124p], Viber 2.9 [14510c 251q 9f 0s 110p], XMPP 2.8 [5055c 6026q 3f 0s 630p], Google Chat 2.6 [5761c 632q 1f 0s 131p], Google Messages 2.6 [2878c 0q 2f 0s 132p], Windows Messenger 2.6 [0c 0q 0f 0s 7p], Mattermost 2.5 [2045c 156q 8f 0s 326p], Skype for Business 2.5 [2009c 675q 1f 0s 46p], Gitter 2.5 [352c 0q 3f 0s 3p], Jabber.org 2.5 [0c 0q 0f 0s 5p], Steam Chat 2.4 [0c 0q 0f 0s 0p], GroupMe 2.4 [0c 28q 1f 0s 22p], LINE 2.4 [0c 5q 1f 0s 0p], Jitsi 2.4 [2683c 356q 12f 4360s 176p], Element 2.3 [2759c 0q 0f 0s 0p], Rocket.Chat 2.3 [0c 298q 0f 0s 0p], HipChat 2.3 [0c 83q 0f 0s 34p], BlackBerry Messenger 2.2 [3283c 0q 0f 0s 0p], Cisco Jabber 2.2 [0c 10q 1f 0s 0p], QQ 2.2 [0c 0q 1f 0s 0p], Guilded 2.1 [0c 0q 1f 0s 31p], Instagram Direct 2.1 [0c 0q 0f 0s 8p], WeeChat 2.1 [660c 45q 40f 0s 47p], iChat 2.1 [1232c 56q 0f 0s 20p], Kik 2.1 [0c 0q 0f 0s 2p], MSN Chat 2.1 [0c 0q 0f 0s 6p], Zulip 2.1 [0c 9q 0f 0s 448p], imo 2.0 [5673c 0q 0f 0s 2p], Microsoft Lync 2.0 [0c 804q 0f 0s 6p], TextSecure 2.0 [0c 0q 0f 0s 16p], Pidgin 2.0* [1790c 0q 42f 0s 28p], Marco Polo 2.0* [0c 0q 0f 0s 0p], Bitchat 0.0* [0c 0q 0f 0s 206p]

## Memory leak (13)

IBM Sametime 1.8 [0c 67q 0f 0s 22p], Adium 1.7 [555c 51q 1f 0s 27p], Matrix 1.7 [5676c 0q 0f 0s 0p], Keybase 1.6 [0c 22q 15f 0s 122p], Zalo 1.5 [78934c 0q 1f 0s 13p], MTProto 1.2 [0c 64q 0f 0s 33p], Linphone 1.0 [498c 423q 14f 0s 7p], Irssi 1.0* [492c 167q 43f 0s 55p], Converse.js 0.9 [0c 117q 1f 0s 9p], Stoat 0.8 [2720c 0q 3f 0s 0p], Fluxer 0.7 [4648c 0q 4f 11859s 0p], Proteus 0.6 [0c 71q 3f 0s 0p], Fractal 0.2 [163c 549q 14f 0s 1p]

## Race condition (33)

Trillian 2.0 [913c 16q 0f 0s 0p], KakaoTalk 1.8 [4129c 3q 3f 0s 22p], Microsoft Comic Chat 1.7 [0c 0q 0f 0s 39p], HexChat 1.6 [817c 15q 35f 0s 23p], Quassel IRC 1.6 [201c 0q 31f 0s 1p], KVIrc 1.6 [109c 0q 22f 0s 4p], Lark 1.6 [2092c 0q 3f 0s 17p], Profanity 1.5 [113c 0q 21f 1559s 0p], Threema 1.5 [2574c 0q 2f 0s 65p], Paltalk 1.4 [4414c 0q 0f 0s 2p], Kopete 1.4 [153c 13q 12f 0s 3p], Gajim 1.3 [420c 6q 28f 0s 29p], FireChat 1.2 [0c 0q 0f 0s 23p], Messenger Kids 1.2 [3129c 0q 0f 0s 8p], EncroChat 1.1 [0c 0q 0f 0s 44p], Miranda NG 1.1 [215c 26q 4f 0s 5p], RingCentral Glip 1.1 [0c 18q 1f 0s 0p], Konversation 1.1 [159c 0q 39f 0s 1p], qTox 1.1 [0c 0q 21f 0s 2p], mcabber 1.0 [0c 0q 25f 0s 1p], Session 1.0* [2646c 0q 4f 1561s 0p], Beeper 1.0* [2085c 0q 6f 0s 0p], XChat 1.0* [0c 27q 7f 0s 29p], SimpleX Chat 1.0 [0c 0q 2f 0s 35p], Microsoft Kaizala 1.0 [0c 26q 0f 0s 1p], Franz 1.0 [0c 0q 9f 4731s 0p], Ricochet 0.8 [369c 0q 7f 3920s 0p], TorChat 0.8 [0c 0q 3f 1003s 2p], Briar 0.7 [1600c 0q 0f 0s 0p], NeoChat 0.6 [0c 0q 32f 0s 6p], Quaternion 0.2 [0c 0q 21f 0s 0p], Bale Messenger 0.0* [0c 20q 0f 0s 0p], net send 0.0* [0c 7q 2f 0s 20p]

## Heisenbug (189)

DingTalk 2.0 [0c 0q 3f 0s 7p], ircII 2.0 [272c 0q 14f 0s 6p], Wire 1.9 [1008c 0q 15f 0s 0p], VK Messenger 1.8 [0c 0q 3f 0s 0p], ERC 1.8 [92c 0q 0f 0s 0p], Tango 1.8 [0c 0q 4f 0s 0p], aMSN 1.8 [0c 0q 6f 0s 2p], Google Allo 1.7 [0c 1q 1f 0s 2p], Xfire 1.7 [0c 0q 0f 0s 8p], AIM+ 1.7 [0c 0q 0f 0s 0p], IRCCloud 1.7 [108c 0q 2f 0s 14p], StICQ 1.7 [0c 0q 0f 0s 0p], Gadu-Gadu 1.6 [668c 0q 2f 0s 3p], Wickr 1.6 [0c 0q 1f 0s 11p], talk 1.6 [252c 0q 6f 0s 9p], Mibbit 1.6 [217c 0q 0f 0s 0p], BeeBEEP 1.6 [0c 0q 10f 0s 1p], Ruqola 1.6 [0c 0q 10f 0s 0p], Microsoft Messaging 1.6 [0c 6q 0f 0s 0p], Centericq 1.5 [75c 0q 13f 4s 2p], WinPopup 1.5 [0c 0q 0f 0s 1p], naim 1.5 [30c 0q 5f 2s 0p], NateOn 1.5 [0c 0q 1f 0s 0p], SIP/SIMPLE 1.5 [0c 0q 0f 0s 0p], Tox 1.5 [1423c 0q 0f 0s 0p], Tawkers 1.5 [0c 0q 0f 0s 1p], Meebo 1.4 [0c 6q 0f 0s 5p], Xabber 1.4 [75c 0q 0f 0s 1p], Cryptocat 1.4 [0c 0q 1f 0s 4p], LAN Messenger 1.4 [207c 0q 3f 397s 0p], OSCAR 1.4 [0c 0q 9f 0s 0p], Stride 1.3 [231c 0q 3f 0s 0p], Flock 1.3 [0c 0q 0f 0s 0p], Climm 1.3 [0c 0q 0f 0s 0p], Mail.Ru Agent 1.3 [0c 0q 0f 0s 0p], Instantbird 1.3 [0c 0q 1f 0s 1p], QIP 1.3 [179c 0q 0f 0s 0p], Flowdock 1.3 [0c 9q 1f 0s 1p], Psi 1.3 [144c 0q 0f 0s 0p], CGI:IRC 1.3 [0c 0q 5f 0s 1p], Licq 1.3 [0c 0q 6f 17s 0p], PowWow 1.3 [0c 0q 8f 0s 0p], Windows Chat 1.3 [88c 0q 0f 0s 0p], Libon 1.3 [0c 0q 0f 0s 0p], MAX 1.3 [0c 0q 0f 0s 0p], eBuddy 1.3 [0c 0q 0f 0s 1p], 2go 1.3 [0c 0q 0f 0s 0p], SIMPLE 1.3 [0c 0q 2f 0s 0p], Gizmo5 1.2 [83c 0q 0f 0s 0p], Spark 1.2 [0c 0q 0f 0s 0p], dm3 1.2 [0c 0q 0f 0s 0p], The Palace 1.2 [0c 0q 0f 0s 0p], Jongla 1.2 [0c 0q 0f 0s 0p], Nettalk 1.2 [44c 0q 0f 0s 0p], IP Messenger 1.2 [0c 7q 0f 0s 2p], BBM Enterprise 1.2 [358c 0q 0f 0s 0p], IRCX 1.2 [63c 0q 0f 0s 2p], TextFree 1.2 [0c 0q 0f 0s 0p], Snow 1.2 [0c 0q 9f 0s 0p], Zephyr 1.1 [220c 0q 5f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Stoat: Race condition -> Memory leak — hn "stoat + chat": 0 in the two years to 2024-12, 31 since (29 of them in the last 12 months), by 0 people before and 30 since in 18 threads; wiki Stoat_(software): no recorded readers in 2024-11 under this or a former title, 2,720 a month now
- Bitchat: Memory leak -> Null pointer exception — hn "bitchat": 0 in the two years to 2024-12, 270 since (177 of them in the last 12 months), by 0 people before and 206 since in 139 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
