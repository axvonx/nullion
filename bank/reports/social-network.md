# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: social network, social networking.

## social-network

173 candidates; 122 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Facebook | 0 | 259 | 508 | 0.80 | npe | counts | off-by-one | — |
| X | 0 | 257 | 992 | 0.80 | npe | counts | off-by-one | — |
| Spaces ⚠ counts said npe | 0 | 105 | 597 | 0.80 | race | judge (override) | race | — |
| Path ⚠ counts said npe | 0 | 110 | 322 | 0.77 | heisenbug | judge (override) | heisenbug | — |
| Weibo | 0 | 26 | 67 | 0.55 | leak | counts | npe | — |
| LinkedIn ⚠ counts said leak | 0 | 25 | 64 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| Swarm ⚠ counts said leak | 0 | 43 | 20 | 0.52 | heisenbug | judge (override) | heisenbug | — |
| Threads | 0 | 13 | 52 | 0.48 | leak | counts | npe | — |
| Google+ | 0 | 7 | 93 | 0.47 | leak | counts | leak | — |
| Moltbook | 0 | 10 | 27 | 0.42 | leak | counts | race | — |
| Flickr ⚠ counts said leak | 0 | 4 | 60 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| ResearchGate | 0 | 16 | 9 | 0.39 | leak | counts | npe | — |
| Mastodon | 0 | 6 | 26 | 0.38 | leak | counts | race | — |
| VK | 0 | 11 | 12 | 0.38 | leak | counts | race | — |
| TikTok ⚠ counts said leak | 0 | 6 | 15 | 0.34 | off-by-one | judge (override) | off-by-one | — |
| Orkut | 0 | 5 | 14 | 0.33 | leak | counts | npe | — |
| Bluesky | 0 | 3 | 15 | 0.30 | race | counts | race | — |
| Last.fm | 0 | 5 | 7 | 0.29 | leak | judge | leak | — |
| Multiply | 0 | 1 | 18 | 0.25 | race | counts | heisenbug | — |
| Vine | 0 | 4 | 4 | 0.24 | leak | judge | leak | — |
| Parler | 0 | 4 | 4 | 0.24 | race | judge | race | — |
| Gab | 0 | 1 | 13 | 0.23 | race | counts | race | — |
| Gowalla ⚠ counts said heisenbug | 0 | 1 | 10 | 0.21 | leak | judge (override) | leak | — |
| Gettr | 0 | 4 | 2 | 0.21 | race | judge | race | — |
| Koo | 0 | 2 | 4 | 0.20 | race | judge | race | — |
| Brightkite | 0 | 1 | 6 | 0.18 | race | judge | race | — |
| FriendFeed | 0 | 1 | 6 | 0.18 | leak | judge | leak | — |
| XING | 0 | 2 | 3 | 0.18 | leak | judge | leak | — |
| Anobii | 0 | 2 | 3 | 0.18 | heisenbug | judge | heisenbug | — |
| Slowly | 0 | 0 | 15 | 0.18 | heisenbug | counts | heisenbug | — |
| Tumblr ⚠ counts said heisenbug | 0 | 0 | 10 | 0.15 | npe | judge (override) | npe | — |
| Goodreads | 0 | 1 | 3 | 0.15 | leak | judge | leak | — |
| Amino | 0 | 1 | 2 | 0.13 | heisenbug | judge | heisenbug | — |
| Hornet | 0 | 1 | 1 | 0.10 | leak | judge | leak | — |
| Hello | 0 | 1 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| Dodgeball | 0 | 2 | 0 | 0.09 | race | judge | race | — |
| Academia.edu | 0 | 2 | 0 | 0.09 | npe | judge | npe | — |
| Lasso | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| Ask.fm | 0 | 0 | 3 | 0.09 | leak | judge | leak | — |
| ShareChat | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| Xiaohongshu | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| Tencent Weibo | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| Blued | 0 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| Kuaishou | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| Clubhouse | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Diaspora | 0 | 1 | 0 | 0.06 | womm | pin | race | — |
| Netlog | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| Gaydar | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Whisper | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| BeReal | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| Viadeo | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Eva | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Misskey | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Lapse | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Jiepang | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Bebo | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| Hyves | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Truth Social | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Badoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Odnoklassniki ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Plaxo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ryze ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loopt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Yik Yak ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Yubo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Hive Social ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dopplr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Doximity ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mobli ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Myartspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NSosyal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naymz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lego Life ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Roposo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shapr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Twine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WhosHere ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Whrrl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wall.fm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zorpia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vero ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plazes | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| GyPSii ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GuySpy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bondee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Front Porch Forum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hi5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| LunarStorm ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SixDegrees ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ameba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cloob ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Friendica ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ello ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Imeem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jaiku ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pownce ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xanga ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nettby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sonico.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gaia Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pheed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eons.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sevenload ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peach ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wretch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nattr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scruff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RallyPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ReverbNation ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Viva Engage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WhoSay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wanelo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Movim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BeBee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hoplr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sober Grid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gbanga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ellevate Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| AfterCollege ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blendr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moment.me ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pump.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spoonr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sumazi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Untappd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Vostu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Diaryland ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Friends Reunited ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Gree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skyrock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StudiVZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Taringa! ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Habbo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Letterboxd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spoutible ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ibibo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rate Your Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qeep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ConnectU ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Fanfou ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Musical.ly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baidu Space ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Faves.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zynn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dubsmash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pebble ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Whyville ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wimkin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WeeWorld ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cara ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Triller ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mugshot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open Diary ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xfire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mixx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Newsvine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpaceHey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Grono.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kaneva ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gather.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fotolog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qaiku ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Piczo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MovieStarPlanet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stardoll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goodwall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sermo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AngelList ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SkillPages ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Myngle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Essembly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Gowalla (counts said heisenbug, now leak), Spaces (counts said npe, now race), LinkedIn (counts said leak, now off-by-one), Tumblr (counts said heisenbug, now npe), Flickr (counts said leak, now heisenbug), TikTok (counts said leak, now off-by-one), Swarm (counts said leak, now heisenbug), Path (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## social-network
_Name a social network, current or dead_

Works on my machine:
- [ ] Mastodon
- [ ] Bluesky
- [ ] Yik Yak
- [ ] Plaxo
- [ ] Ryze
- [ ] Twine
- [ ] Diaspora
- [ ] Friendica
- [ ] Ello
- [ ] other: 

Bit Flip:
- [ ] Plazes
- [ ] Brightkite
- [ ] WhosHere
- [ ] Pump.io
- [ ] Lego Life
- [ ] Moltbook
- [ ] Hyves
- [ ] Imeem
- [ ] Cloob
- [ ] LunarStorm
- [ ] Wretch
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 68 |
| merge | done | 13 |
| aliases | done | 37 |
| recall | failed | 64 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## social-network
_Name a social network, current or dead_

Works on my machine:
- [ ] Mastodon
- [ ] Bluesky
- [ ] Yik Yak
- [ ] Plaxo
- [ ] Ryze
- [ ] Twine
- [ ] Diaspora
- [ ] Friendica
- [ ] Ello
- [ ] other: 

Bit Flip:
- [ ] Plazes
- [ ] Brightkite
- [ ] WhosHere
- [ ] Pump.io
- [ ] Lego Life
- [ ] Moltbook
- [ ] Hyves
- [ ] Imeem
- [ ] Cloob
- [ ] LunarStorm
- [ ] Wretch
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 68 |
| merge | done | 13 |
| aliases | done | 37 |
| recall | failed | 6 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:17 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): Plurk, Identi.ca, Dribbble, Behance, DeviantArt, Qzone, Douban, Tuenti, Kaixin001, The WELL, theglobe.com, BlackPlanet.
- Folded into an existing answer as an alias (1): Xiaonei -> Renren.
- Rejected to design/inbox-rejected/social-network.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/social-network.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:15 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): Google Buzz, Snapchat, 500px.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/social-network.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:18 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (179): About.me, Adult FriendFinder, Advogato, App.net, AsianAve, Biip, BitClout, Blacksky, Blind, Bolt.com, BranchOut, Buzznet, CafeMom, Capazoo, Care2, Catster, Chictopia, Cohost, CouchSurfing, CozyCot, DailyBooth, DailyStrength, Dayviews, Diary.ru, Diaspora*, Disaboom, Dogster, Draugiem.lv, Edmodo, Elftown, Experience Project, Faceparty, FetLife, Filmow, Fishbrain, Fitocracy, Flixster, Formspring, Fotki, GNU social, GamerDNA, Gapo, Gas, Gaysir, Geni, GetGlue, Gogoyoko, GovLoop, Grindr, Heello, HeiaHeia, Highlight, Houseparty, Hubski, I Had Cancer, IMVU, Indaba Music, Influenster, InterNations, Jack'd, Jappy, Josh, KakaoStory, Kiwibox, Kroogi, Lemon8, Lifeknot, Likee, LinkExpats, Listography, MX TakaTak, MakeOutClub, Me2day, MeWe, Meerkat, Meetup, Meez, MeinVZ, Miaopai, Micro.blog, Miiverse, Millat Facebook, Minds, MixBit, MocoSpace, Muxlim, My Opera, My World@Mail.Ru, MyChurch, MyLife, MyVetwork, NK.pl, Nexopia, Ning, Partyflock, PatientsLikeMe, Periscope, Pillowfort, Pixelfed, PIXNET, PlanetAll, Playfire, Poparazzi, Portfolium, Posterous, Quechup, Raptr, RateItAll, Ravelry, Readgeek, RedNote, Reunion.com, ScienceStage, Shelfari, Skoob, Soup.io, Stage 32, Steemit, Stickam, Streetlife, Students Circle Network, StumbleUpon, Taimi, TakingITGlobal, Tastebuds.fm, Tellonym, TravBuddy, Travellerspoint, Tribe.net, Trombi, Tsu, Twoo, Viddy, Vingle, Virb, Vox, WAYN, Wattpad, We Heart It, WeOurFamily, Wer-kennt-wen, Weverse, Windows Live Spaces, Yahoo! Mash, Yahoo! Meme, Yookos, ZunZuneo, Zune Social, aSmallWorld, eConozco, Fubar, iTunes Ping, myYearbook, Amikumu, Amina, Anphabe.com, BIGADDA, BigTent, Itsmy, JuiceCaster, Kactoos, Monogatary.com, Qapacity, RoundMe, Snip.it, So.cl, Spring.me, Supernova.com, Surfbook, TalentTrove, Talkbits, Taltopia, Youmeo, Zhura, Zoo.gr, Zoopy, dol2day, kaioo, tvtag.
- Folded into an existing answer as an alias (1): Foursquare Swarm -> Foursquare.
- Rejected to design/inbox-rejected/social-network.md: 0.
- Left for you in the Inbox: 30 (30 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:24 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Photobucket (Image hosting service, not a profile/connection graph; no source line lists it as a social network, memory only.))

- Accepted into their suggested tiers as (auto), no source names them (18): Blip.fm, CaringBridge, Dreamwidth, FilmAffinity, Horizon Worlds, Imgur, Koofers, OpenFeint, Pincong, Talenthouse, Yammer, 8tracks, FFFFOUND!, MOSH, Vampirefreaks.com, WriteAPrisoner.com, bianca.com, Quarterlife.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/social-network.md: 5.
- Left for you in the Inbox: 26 (26 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:20 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (149): Amiguinhos, koottam, Travel Companion Exchange, S Plus, 23snaps, 3FUN, 43 Things, Abjjad, Ablo, Act.IL, After School, Airtime, Amen, Amunzi, Anonplus, Are.na, Avatars United, Bainu, Bandmix, Beli, Beme, Biip.no, Blippy, Bolt, BookLikes, Bragster, CUNY Academic Commons, Chime.in, Circalit, ClaimID, Clapper, Classical Lounge, ComicSpace, Culture Inside, DOWN, Diary-X, Dipdive, Dispo, DontStayIn, ECRUSH, Emojli, Everloop, Eyegroove, FabSwingers, Face-pic, FaceGlat, FaceKoo, Faces, FitFinder, Fitlads, Game Jolt, Gay.com, Gays.com, Geomium, GetBack, Gurl.com, Harringay Online, HealthUnlocked, Homeis, Hospitality Club, IRC-Galleria, IdeaPlane, Imzy, Jumo, KILTR, Knetwit, Koinup, Koprol, Kumu, Lang-8, Lex, Litsy, Loops, Lost Zombies, Lunchclub, MEETin, Magnet.me, Mamba, Manjam.com, MapHook, MapWith.Us, MassRoots, Matmice, MemeStreams, Migme, Miitomo, Mivasocial, MyMFB, Natter, Netropolitan Club, OfficeArrow, Ogle app, PLUN.ASIA, Paktor, Peanut, PicDial, Piictu, pixiv, Planet Cancer, Poupéegirl, Quepasa, RareConnect, RockLive, Rock City Club, Romeo, Rupture, Secret, Secure Scuttlebutt, SettleForLove, Shabbat.com, Sharesome, Shooting People, Sidechat, Simply Local, Skout, Smule, Snooth, Socialcam, Soul, SoundClick, Spire, Spool, Starbright World, StockTwits, Streamzoo, Switter, TV Time, Tal Canal, Talkbiznow, tbh, Tea Party Community, Togetherville, Tout, Trusera, Tsuita, Twister, UpScrolled, VRChat, VTime XR, WebChat Broadcasting System, Where I've Been, Woo Media, Woozworld, Workplace, Xiha Life, Yahoo Kickstart, YouTube, Zimcelebs, Zoop.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/social-network.md: 5.
- Left for you in the Inbox: 69 (69 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:46 UTC (Sonnet; its 51 unsure to Opus, which answered 51; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (49): Causecast, HCL Connections, OkCupid, Quora, Tea, TeaOnHer, Wykop.pl, Jammer Direct, YuBliss, iTwixie, myVIP, 360voice, Gossipreport.com, LBRY, Divine, Baratikor, Mobikade, Blink, Bottlenotes, Candid, Coub, Cults, Digg, FanCentro, Firefly, GameCrush, iFunny, Ideapod, Inspire, Kibu, MilSuite, Moj, MyRobots, MyScienceWork, Neighbors, Nice, Plus+, Polyvore, PureVolume, Qype, RingID, Room for PlayStation Portable, Snapette, The League, Universe, VoxWeb, WeChat, YY.com, Zalo.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/social-network.md: 20.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:55 UTC (Sonnet; its 1 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/social-network.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:03 UTC (Sonnet; its 29 unsure to Opus, which answered 26; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (29): Airchat, Akkoma, Arto, CloutHub, Damus, DeadJournal, Farcaster, Firefish, GoToSocial, Hubzilla, InsaneJournal, LibraryThing, Locals, Post News, Primal, Sharkey, Socialhome, Spill, Strava, Zing Me, friend.tech, noplace, Bonfire, Bookwyrm, Epicyon, Foundkey, Plume, Soundstorm, Takahē.
- Folded into an existing answer as an alias (2): Hometown -> Mastodon, Mastodon Glitch Edition -> Mastodon.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/social-network.md: 6.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/social-network.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:19 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/social-network.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Plazes; Diaspora): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 150, pass B kept 194 of 2070 harvested lines |
| obvious coverage | PASS | 29/29 obvious answers accepted |
| head recall | PASS | head 48/49 common and mid probe answers playable (98%); all depths 73/74 (99%); 1 Inbox-only, 0 added to the Inbox; misses: Photobucket (design/recall/social-network-probe.md) |
| link coverage | PASS | 89/203 answers have an article (0 found now) (44%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 203 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 38 | 38 |
| Race condition | 40 | 40 |
| Heisenbug | 97 | 97 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 6 proposed sources exist (design/source-audit/social-network.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Plazes**: A real 2005 location-based social network that mapped users to places and has almost no mainstream recall, so nearly nobody would type it.
- **Works on my machine: Diaspora**: Its 2010 Kickstarter pitch as a privacy-first Facebook alternative, with the asterisk-branded name, is a well-told cautionary tale among people who follow decentralised social media.

Contenders:

- Bit Flip: Brightkite: A real 2007 location-based social network, but it is more documented and recognisable than Plazes, so it is less exotic.
- Bit Flip: WhosHere: A real early 2000s location-based social network, though it is too obscure to be a conversation piece.
- Bit Flip: Wretch: A real Taiwanese blogging-and-social service with a rare, verifiable name, but it is well known regionally, which dilutes the exotic pick.
- Works on my machine: Mastodon: The federated fediverse flagship is a retold story of the 2022 Twitter exodus, but it is more of a mainstream-tier answer than a show-off oddity.
- Works on my machine: Ello: Its 2014 ad-free hype and invite-only surge is a famous in-joke, though it is less enduring as a story than Diaspora.
- Works on my machine: Plaxo: Known for its address-book updater spam, which is a retold oddity, but it is mostly remembered as a professional network rather than a clever pick.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## social-network
_Name a social network, current or dead_

Works on my machine:
- [ ] Mastodon
- [ ] Bluesky
- [ ] Yik Yak
- [ ] Plaxo
- [ ] Ryze
- [ ] Twine
- [ ] Diaspora
- [ ] Friendica
- [ ] Ello
- [ ] other: 

Bit Flip:
- [ ] Plazes
- [ ] Brightkite
- [ ] WhosHere
- [ ] Pump.io
- [ ] Lego Life
- [ ] Moltbook
- [ ] Hyves
- [ ] Imeem
- [ ] Cloob
- [ ] LunarStorm
- [ ] Wretch
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 68 |
| merge | done | 13 |
| aliases | done | 19 |
| recall | done | 1 |
| links | done | 0 |
| precision | done | 30 |
| search | done | 0 |
| report | running |  |
