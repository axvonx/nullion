# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## instant-messenger

43 candidates; 25 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Conversations ⚠ counts said off-by-one | 363 | 29057 | 22117 | 1.00 | race | judge (override) | race | — |
| Matrix | 206 | 41205 | 40921 | 1.00 | off-by-one | counts | npe | — |
| Wire ⚠ counts said off-by-one | 297 | 5422 | 1994 | 1.00 | race | judge (override) | race | — |
| Spark ⚠ counts said npe | 3 | 2626 | 2175 | 0.82 | heisenbug | judge (override) | heisenbug | — |
| Quaternion ⚠ counts said npe | 10 | 3165 | 773 | 0.81 | heisenbug | judge (override) | heisenbug | — |
| Slack | 18 | 773 | 746 | 0.76 | npe | counts | npe | — |
| Psi | 43 | 585 | 252 | 0.73 | npe | counts | npe | — |
| Empathy ⚠ counts said npe | 1 | 1694 | 742 | 0.72 | race | judge (override) | race | — |
| Telegram | 2 | 333 | 198 | 0.59 | npe | counts | off-by-one | — |
| Discord | 0 | 390 | 284 | 0.57 | npe | counts | npe | — |
| Finch | 13 | 79 | 49 | 0.51 | leak | counts | race | — |
| Skype ⚠ counts said leak | 0 | 178 | 48 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| Profanity ⚠ counts said leak | 0 | 52 | 75 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| Pidgin | 1 | 42 | 44 | 0.40 | leak | counts | npe | — |
| Tox | 0 | 37 | 9 | 0.29 | race | counts | heisenbug | — |
| Facebook Messenger ⚠ counts said race | 0 | 16 | 14 | 0.27 | off-by-one | judge (override) | off-by-one | — |
| ICQ ⚠ counts said race | 0 | 17 | 9 | 0.25 | off-by-one | judge (override) | off-by-one | — |
| Viber ⚠ counts said race | 0 | 10 | 10 | 0.24 | npe | judge (override) | npe | — |
| Hangouts | 0 | 13 | 7 | 0.23 | race | counts | leak | — |
| Licq | 0 | 3 | 8 | 0.18 | race | judge | race | — |
| Google Talk | 0 | 6 | 2 | 0.15 | leak | judge | leak | — |
| Mattermost | 0 | 2 | 3 | 0.12 | race | judge | race | — |
| Message Session Relay Protocol | 0 | 7 | 0 | 0.10 | race | judge | race | — |
| Olvid | 2 | 2 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Trillian | 0 | 1 | 2 | 0.09 | npe | judge | npe | — |
| IChat | 0 | 3 | 0 | 0.06 | leak | judge | leak | — |
| Xabber | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Gajim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kopete ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Adium ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Miranda NG ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Instantbird ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tkabber ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ayttm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BitlBee | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Centericq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mcabber ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vacuum-IM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qTox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NeoChat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruqola ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gadu-Gadu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OMA Instant Messaging and Presence Service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Empathy (counts said npe, now race), Conversations (counts said off-by-one, now race), Facebook Messenger (counts said race, now off-by-one), Skype (counts said leak, now off-by-one), Viber (counts said race, now npe), Wire (counts said off-by-one, now race), Spark (counts said npe, now heisenbug), Profanity (counts said leak, now heisenbug), Quaternion (counts said npe, now heisenbug), ICQ (counts said race, now off-by-one)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## instant-messenger
_Name an instant messenger_

Works on my machine:
- [ ] Tox
- [ ] Gadu-Gadu
- [ ] Ayttm
- [ ] Miranda NG
- [ ] Centericq
- [ ] other: 

Bit Flip:
- [ ] Centericq
- [ ] Finch
- [ ] BitlBee
- [ ] Movim
- [ ] Fama IM
- [ ] Libervia
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 2 |
| filter | done | 38 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 13 |
| aliases | done | 15 |
| recall | failed | 78 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## instant-messenger
_Name an instant messenger_

Works on my machine:
- [ ] Tox
- [ ] Gadu-Gadu
- [ ] Ayttm
- [ ] Miranda NG
- [ ] Centericq
- [ ] other: 

Bit Flip:
- [ ] Centericq
- [ ] Finch
- [ ] BitlBee
- [ ] Movim
- [ ] Fama IM
- [ ] Libervia
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 2 |
| filter | done | 38 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 13 |
| aliases | done | 15 |
| recall | failed | 6 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (28): iMessage, BlackBerry Messenger, WeChat, LINE, Kik, Microsoft Teams, QQ, KakaoTalk, Microsoft Lync, Windows Messenger, IBM Sametime, Threema, Briar, Hike Messenger, Nimbuzz, Paltalk, eBuddy, Tango, MXit, Digsby, Meebo, Element, Ricochet, Kadu, QIP, OSCAR, SILC, Zephyr.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/instant-messenger.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Beeper.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/instant-messenger.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:11 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Wickr, Zulip, Xfire.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/instant-messenger.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:25 UTC (Sonnet; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): BitchX (BitchX is an IRC client (Wikipedia Category:IRC clients, comparison page). IRC clients count as messenger clients, so it is in scope; but tier race is too deep? Reconsidered: real chat client, member true.); Salut à Toi (Former name of Libervia, an alias of another entry, so not a new answer.); Ferdium (Ferdium is a multi-service app aggregator (Franz/Rambox fork) that wraps other messengers, not a messenger or protocol itself; no source evidence.))

- Accepted into their suggested tiers as (auto), no source names them (66): Franz, AQQ, Azoth, BBM Enterprise, Baidu Hi, BeagleIM, BiP, Bitchat, Bitmessage, Bombus, CGI:IRC, ChatSecure, ChatZilla, Circuit, Cisco Jabber, Coccinella, Converse.js, DingTalk, Dino, ERC, Flock, Fractal, Gitter, Google Chat, GroupMe, HexChat, imo, JAJC, JSXC, Jackline, Jami, Jappix, JioChat, Jitsi, Kaidan, Kontalk, Libervia, Libon, MSNP, MTProto, MAX, Messenger, Messenger Kids, Monal IM, Movim, Palringo, Pinger, Psi+, RetroShare, RingCentral Glip, Rocket.Chat, SiskinIM, Stoat, Surespot, TOC, TOC2, TextFree, VK Messenger, Yaxim, Zalo, iGap, qutIM, Hall.com, Jongla, Shmoose, Squawk.
- Folded into an existing answer as an alias (3): Facebook Chat -> Facebook Messenger, HCL Sametime -> IBM Sametime, YMSG -> Yahoo! Messenger.
- Rejected to design/inbox-rejected/instant-messenger.md: 15.
- Left for you in the Inbox: 44 (44 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:05 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): OSCAR TOC (TOC is a simplified AIM wire protocol, an alternative to OSCAR; it is listed on the IM protocol comparison, so it counts as a protocol, but the name 'OSCAR TOC' blends two protocols. Treat as a variant of OSCAR/TOC, not a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (9): BombusMod, Keet, Lark, Salut à Toi, AstraChat, GNU Freetalk, Instagram Direct, SIP/SIMPLE, naim.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/instant-messenger.md: 22.
- Left for you in the Inbox: 53 (53 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:22 UTC (Sonnet; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Zumbl (Zumbl was a web browser/search toolbar service rather than a messenger, though Wikipedia's one-line description says online chat service; unsure it is an IM. Rejected.); BitchX (IRC client listed in Wikipedia's IRC clients category and the messaging comparison. IRC clients run on a chat protocol, but the scope covers messengers people chatted through; BitchX is a real IRC client, so it counts as a client. Marked true below.); OSCAR TOC (TOC is the simplified AIM protocol layered over the OSCAR network. It is listed on the protocol comparison, so it is real, but it is a variant of the OSCAR protocol, which is the kept entry. Treat it as an alias, not a new entry.))

- Accepted into their suggested tiers as (auto), no source names them (81): IRCCloud, IRCX, Ircle, Irssi, KVIrc, Konversation, Linkinus, Mibbit, Microsoft Comic Chat, PIRCH, PJIRC, Quassel IRC, Visual IRC, WeeChat, XChat, ircII, Nettalk, Snak, 2go, AIM+, aMSN, Arattai, Ayoba, Bale Messenger, Boljoo, Bridgefy, Camfrog, ChatON, Chikka, ChitChat, Climm, Confide, Couple, CryptoGraf, Cryptocat, Direct End to End Secure Chat Protocol, Eitaa, Exclu, Facebook Slingshot, Fetion, FireChat, Gizmo5, Google Allo, Grove.io, Guilded, HipChat, Jimm, KDE Telepathy, Keybase, MailTime, MessageMe, Microsoft Kaizala, Microsoft Messaging, Microsoft V-Chat, Momo, MySpace IM, Odigo Messenger, PictoChat, PowWow, SOMA Messenger, Sandes, SimpleX Chat, Skype for Business, Soroush Plus, StICQ, Stride, TOC protocol, TalkBox Voice Messenger, Talkomatic, Tawkers, Teamwire, TextSecure, Thomson Reuters Messenger, TigerConnect, Tlen.pl, ToTok, TorChat, WASTE, Windows Chat, Wireless Village, Xx messenger.
- Folded into an existing answer as an alias (1): Messages -> iMessage.
- Rejected to design/inbox-rejected/instant-messenger.md: 13.
- Left for you in the Inbox: 51 (51 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:42 UTC (Sonnet; its 19 unsure to Opus, which answered 18; precision check 7/10, second sample 8/10; below 90%: every accepted line reviewed (9 more, 0 more flagged); flagged (stayed in the Inbox): Yo (Yo app only sent the word 'Yo' as a ping; not a general text messenger, and 'Yo' is a short common word/too generic (under 3 chars).); Ferdium (Ferdium is a multi-service app aggregator (Franz/Rambox fork) that wraps other messengers; not itself a messenger or protocol, and no source evidence.); OSCAR TOC (TOC is AIM's simplified text-based protocol variant of OSCAR; listed on comparison pages, but it is a protocol in scope. Nevertheless it is a variant/alias of the OSCAR protocol entry rather than a separate kind.); Snapchat (Social/multimedia sharing app whose main purpose is not primarily messaging per scope; though listed in comparisons, it is a social network. Tier moot.); KakaoGroup (Wikipedia describes a Korean communication app, but it is a group/community app by Kakao, not the KakaoTalk messenger itself; weak evidence of being an IM, so not accepted.))

- Accepted into their suggested tiers as (auto), no source names them (24): Google Messages, IMPP, Linphone, MSN Chat, Marco Polo, Serval Project, GreenJab, JabberCat, Snow, Boogie Chat, Siemens OpenScape, V&V Messenger, another.im, dm3, EncroChat, Fluxer, Google Spaces, Jabber.org, Liaotianbao, Migme, MySMS, Rubika, Skype protocol, Symphony.
- Folded into an existing answer as an alias (1): comic -> Microsoft Comic Chat.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/instant-messenger.md: 20.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:33 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/2; flagged (stayed in the Inbox): OSCAR TOC (TOC is AOL's Talk to OSCAR text protocol, a distinct real IM protocol listed on Wikipedia's protocol comparisons. Scope allows protocols, so it is a member. Tier: race is plausible but heisenbug fits better for deep internals; judged not ok.))

- Accepted into their suggested tiers as (auto), no source names them (1): talk.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/instant-messenger.md: 1.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:54 UTC (Sonnet; its 19 unsure to Opus, which answered 16; precision check 9/10; flagged (stayed in the Inbox): Snapchat (Social/multimedia app whose main purpose is not messaging per scope; listed on messaging comparison pages but treated like social networks. Tier also off-by-one-ish, not npe.))

- Accepted into their suggested tiers as (auto), no source names them (26): OSCAR TOC, BITNET Relay, BeeBEEP, Campfire, Fire, Flowdock, IP Messenger, LAN Messenger, Mail.Ru Agent, NateOn, Proteus, Steam Chat, TERM-talk, WinPopup, net send, write, ytalk, Bloomberg Messaging, CB Simulator, Escribitionist, Reuters Messaging, Tango Live, Teamnote, The Palace, WOLF, Zephyr Notification Service.
- Folded into an existing answer as an alias (2): ntalk -> talk, IBM Lotus Sametime -> IBM Sametime.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/instant-messenger.md: 17.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 0/1; flagged (rejected): Microsoft Live Communications Server 2005 (Listed as LCS 2005 on Wikipedia's Instant messaging page, but it is IM server software, which the scope excludes.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/instant-messenger.md: 4.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## instant-messenger
_Name an instant messenger_

Works on my machine:
- [ ] Tox
- [ ] Gadu-Gadu
- [ ] Ayttm
- [ ] Miranda NG
- [ ] Centericq
- [ ] other: 

Bit Flip:
- [ ] Centericq
- [ ] Finch
- [ ] BitlBee
- [ ] Movim
- [ ] Fama IM
- [ ] Libervia
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 2 |
| filter | done | 38 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 13 |
| aliases | done | 17 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 17/20 also have an acceptable tier. Not members: Session (Bare generic word. The only evidence is a disambiguation page and unrelated protocols (Session Description Protocol, Message Session Relay Protocol). Not a named messenger.).

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/instant-messenger.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (BitlBee; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 44, pass B kept 1 of 281 harvested lines |
| obvious coverage | PASS | 13/13 obvious answers accepted |
| head recall | PASS | head 38/38 common and mid probe answers playable (100%); all depths 64/68 (94%); 3 Inbox-only, 1 added to the Inbox; misses: Beeper, Franz, Ferdium, IRCv3 (design/recall/instant-messenger-probe.md) |
| link coverage | WARN | 18/82 answers have an article (0 found now) (22%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 17/20 with acceptable tier |
| answer count | PASS | 82 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 12 | 12 |
| Race condition | 20 | 20 |
| Heisenbug | 30 | 30 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

Source gaps (report only, adopting a source is the owner's call): 8 listed answers the bank lacks; 7 proposed sources exist (design/source-audit/instant-messenger.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: BitlBee**: An IRC server that bridges IM networks such as XMPP, ICQ and MSN into IRC channels, so almost nobody would name it as an instant messenger.
- **Works on my machine: none**: No accepted messenger has the iconic, retold status of the owner's picks; the obscure ones (Tox, Gadu-Gadu, Centericq) are niche but not clever oddities or in-jokes.

Contenders:

- Bit Flip: Finch: A text-mode ncurses front end to libpurple that runs multi-network chat in a terminal, but it is mostly a niche Pidgin sibling.
- Bit Flip: Mcabber: A small console XMPP client that is real and exotic, though it is barely known outside Unix terminal users.
- Bit Flip: Tkabber: A Tcl/Tk XMPP client from the Jabber era, real and verifiable, but rarely typed by anyone.
- Works on my machine: Tox: A serverless, encrypted messenger protocol with a cult following and a history of ambitious, abandoned forks, but no famous joke or anecdote.
- Works on my machine: Gadu-Gadu: Poland's long-running messenger, known for its well-known bugs and the national nostalgia around it, though it is regional rather than a show-off pick.
- Works on my machine: Centericq: A cult console ICQ client from the Unix world that nerds remember fondly, but it is not a famous oddity.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## instant-messenger
_Name an instant messenger_

Works on my machine:
- [ ] Tox
- [ ] Gadu-Gadu
- [ ] Ayttm
- [ ] Miranda NG
- [ ] Centericq
- [ ] other: 

Bit Flip:
- [ ] Centericq
- [ ] Finch
- [ ] BitlBee
- [ ] Movim
- [ ] Fama IM
- [ ] Libervia
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 2 |
| filter | done | 38 |
| compare | done | 0 |
| escalate | done | 37 |
| merge | done | 13 |
| aliases | done | 17 |
| recall | done | 8 |
| links | done | 0 |
| precision | done | 18 |
| search | done | 0 |
| report | running |  |
