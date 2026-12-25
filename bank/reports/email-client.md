# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: email, e-mail, mail client, webmail, mail reader.

## email-client

116 candidates; 92 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Gmail | 24 | 5 | 24 | 1.00 | off-by-one | counts | off-by-one | — |
| Insight ⚠ counts said off-by-one | 1 | 9 | 109 | 0.93 | heisenbug | judge (override) | heisenbug | — |
| Evolution | 0 | 18 | 38 | 0.80 | npe | counts | npe | — |
| Mailbox | 0 | 4 | 9 | 0.65 | race | judge | race | — |
| Outlook ⚠ counts said leak | 0 | 1 | 10 | 0.45 | off-by-one | judge (override) | off-by-one | — |
| Spike | 0 | 1 | 6 | 0.40 | race | judge | race | — |
| Yahoo Mail | 0 | 1 | 5 | 0.38 | off-by-one | judge | off-by-one | — |
| Alpine | 4 | 1 | 0 | 0.35 | leak | judge | leak | — |
| Thunderbird | 1 | 0 | 2 | 0.26 | off-by-one | judge | off-by-one | — |
| MH | 0 | 2 | 0 | 0.25 | race | judge | race | — |
| GroupWise | 0 | 1 | 1 | 0.24 | race | judge | race | — |
| Mail.com | 1 | 0 | 1 | 0.21 | leak | judge | leak | — |
| Modest | 0 | 0 | 4 | 0.20 | heisenbug | judge | heisenbug | — |
| Pine | 2 | 0 | 0 | 0.20 | npe | judge | npe | — |
| Pegasus Mail | 0 | 1 | 0 | 0.15 | leak | judge | leak | — |
| Courier | 0 | 0 | 2 | 0.14 | heisenbug | judge | heisenbug | — |
| Inbox by Gmail | 0 | 0 | 2 | 0.14 | race | judge | race | — |
| Gnus | 1 | 0 | 0 | 0.13 | race | judge | race | — |
| Proton Mail | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Tuta Mail | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| AOL Mail | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| Eudora | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| Hey | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Zimbra | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Hotmail | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| aerc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Claws Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Geary ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mutt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| NeoMutt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| exmh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roundcube ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Grommunio Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mailx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| alot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Balsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Betterbird ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bower ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mailspring ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BlitzMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FairEmail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| K-9 Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Guerrilla Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Infomaniak Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ltt.rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimpleMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sylpheed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| YAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Acompli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Airmail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Apple Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Becky! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bloomba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Canary Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Claris Emailer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Columbia MM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eM Client ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EPrompter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| elm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fastmail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Forté Agent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Foxmail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GMX Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GNUMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GyazMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lotus Notes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hiri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hushmail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IMP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kontact ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lavabit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mail2web ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mailfence ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mailo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Posteo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yandex Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mahogany ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mailbird ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MailTime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mailpile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mailplane ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Entourage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mozilla Mail & Newsgroups ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netscape Messenger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mulberry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MyMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mynigma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nylas Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Oddpost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Outlook Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Outlook.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PocketMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pocomail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Polymail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PostPet | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Postbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Simeon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sparrow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SquirrelMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Superhuman ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Trojitá ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turnpike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Bat! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tor Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TouchMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Windows Messaging ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RocketMail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| meli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alto Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Outlook on the web ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SIGAINT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kolab Now ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Titan Mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Outlook (counts said leak, now off-by-one), Insight (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: Forté Agent (Agent is primarily a Usenet newsreader and email client; Wikipedia lists it among email clients, so it counts. (Corrected below)).

## Pipeline report

Generated 2026-12-06 19:31 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/email-client.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (PostPet; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/email-client.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 115, pass B kept 111 of 843 harvested lines |
| obvious coverage | PASS | 29/29 obvious answers accepted; skipped: Outlook.com (its names match 2 different answers) |
| head recall | PASS | head 21/26 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 77/115 (67%); 0 Inbox-only, 38 added to the Inbox; misses: Opera Mail, Mimestream, IncrediMail, Icedove, DreamMail, notmuch, Sup, Z-Mail, MUSH, Cone, Himalaya, Heirloom mailx ... (design/recall/email-client-probe.md) |
| link coverage | PASS | 96/120 answers have an article (96 found now) (80%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 120 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 21 | 21 |
| Race condition | 30 | 30 |
| Heisenbug | 50 | 50 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 39.

Source gaps (report only, adopting a source is the owner's call): 41 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/email-client.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: PostPet**: oddity: In PostPet (1997), an animated pet such as Momo the pink teddy bear walked off-screen to deliver each email you sent.
- **Works on my machine: none**: Candidates such as elm, mutt, Pine and Claws Mail are well known to tech-literate players who type them sincerely, and none has a distinct in-joke reputation as the clever answer.

Contenders:

- Bit Flip: Oddpost: first: Oddpost (launched 2002) was a pioneering Ajax-style webmail with a desktop-like interface; Yahoo bought it in 2004 and it became the basis of the new Yahoo Mail.
- Bit Flip: Lavabit: cautionary: Lavabit, Edward Snowden's email provider, was shut down by founder Ladar Levison in August 2013 rather than surrender its SSL keys to the US government.
- Works on my machine: Gnus: Emacs users bring up this mail and news reader, whose name was a joke on 'Gnus Not Usenet', but plenty of tech-literate players know it, so it may be too sincere an answer.
- Works on my machine: mutt: Known for its slogan 'All mail clients suck. This one just sucks less.', but many tech-literate players type it sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## email-client
_Name an email client or service_

Works on my machine:
- [ ] Pegasus Mail
- [ ] elm
- [ ] Claws Mail
- [ ] other: 

Bit Flip:
- [ ] BlitzMail
- [ ] Claris Emailer
- [ ] Oddpost
- [ ] Columbia MM
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 30 |
| aliases | done | 16 |
| recall | done | 98 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:57 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (32): Insight, Opera Mail, Mimestream, IncrediMail, DreamMail, notmuch, Sup, Z-Mail, Cone, Himalaya, Mail.ru, Rediffmail, RainLoop, SnappyMail, OpenWebMail, Lycos Mail, Juno, BlueMail, Edison Mail, Samsung Email, Newton Mail, Aqua Mail, Boxer, Nine, cc:Mail, BeyondMail, rmail, mu4e, VM, Wanderlust, MH-E, Mew.
- Folded into an existing answer as an alias (1): Icedove -> Thunderbird.
- Rejected to design/inbox-rejected/email-client.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:54 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 9/10; flagged (rejected): MUSH (Mail User's Shell (mush) is a real Unix mail reader, but the only evidence is memory, and the MUSH article is about the multi-user game. I know Mush as a real terminal mail client, though.))

- Accepted into their suggested tiers as (auto), no source names them (54): Excite Mail, Dispatch, TypeApp, Open-Xchange, AL-Mail, AT&T Mail, AfterLogic WebMail, All-in-One, BT Email, BigPond, Bigfoot, CTemplar, CompuServe Mail, CounterMail, Cypht, DaVinci eMail, Datula, EarthLink, Edmax, Hanmail, Laposte.net, Laurel, Libero Mail, MCI Mail, Migadu, Missive, Naver Mail, NetAddress, NetEase Mail, Nextcloud Mail, Notion Mail, Onet Poczta, Orange Mail, PROFS, QQ Mail, QuickMail, Riseup, Runbox, SNDMSG, SOGo, Seznam Email, Shortwave, Shuriken, Skiff Mail, StartMail, T-Online, Triage, UOL Mail, VMSmail, Virgin Media Mail, Web.de, Xfinity Email, iName, mailbox.org.
- Folded into an existing answer as an alias (3): Heirloom mailx -> mailx, Notmuch (Emacs) -> notmuch, Daum Mail -> Hanmail.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/email-client.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
