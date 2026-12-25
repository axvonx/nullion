# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: music streaming, streaming service, music service.

## music-streaming-service

90 candidates; 73 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Spotify | 0 | 4 | 20 | 0.80 | npe | counts | off-by-one | — |
| Deezer | 0 | 1 | 13 | 0.80 | npe | counts | npe | — |
| NetEase Cloud Music | 0 | 1 | 4 | 0.69 | race | judge | race | — |
| Melon | 0 | 1 | 2 | 0.60 | race | judge | race | — |
| Last.fm | 0 | 0 | 8 | 0.40 | leak | judge | leak | — |
| QQ Music | 0 | 1 | 0 | 0.40 | race | judge | race | — |
| Apple Music | 0 | 0 | 3 | 0.25 | off-by-one | judge | off-by-one | — |
| Pandora | 0 | 0 | 2 | 0.20 | off-by-one | judge | off-by-one | — |
| Amazon Music | 0 | 0 | 2 | 0.20 | off-by-one | judge | off-by-one | — |
| Yandex Music | 0 | 0 | 2 | 0.20 | race | judge | race | — |
| YouTube Music | 0 | 0 | 1 | 0.13 | off-by-one | judge | off-by-one | — |
| SoundCloud | 0 | 0 | 1 | 0.13 | npe | judge | npe | — |
| JioSaavn | 0 | 0 | 1 | 0.13 | race | judge | race | — |
| Joox | 0 | 0 | 1 | 0.13 | race | judge | race | — |
| Gaana | 0 | 0 | 1 | 0.13 | race | judge | race | — |
| Line Music | 0 | 0 | 1 | 0.13 | race | judge | race | — |
| Tidal ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Napster ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Qobuz ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rdio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Grooveshark ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rhapsody ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Slacker Radio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| KKBOX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iHeartRadio ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Bandcamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Google Play Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Groove Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mixcloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Songza ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Anghami ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Audiomack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KuGou ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Baidu Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IDAGIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beats Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MOG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Simfy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Guvera ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MixRadio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jango ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TikTok Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iTunes Radio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LiveOne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stingray Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Naver Vibe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Raaga ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yahoo! Music Unlimited ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zune Pass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Primephonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boomplay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bugs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Genie Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KakaoMusic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Claro Música ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Milk Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moov ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Patari ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rara ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pulselocker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 24Six ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AliMusic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nintendo Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RockMyRun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sua Música ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Electric Jukebox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ROXi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blinkbox Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Music Unlimited ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Musicovery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ubuntu One Music ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mflow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thumbplay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| thesixtyone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AccuRadio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spinner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Batanga Radio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Radical.fm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turntable.fm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aftown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GYROstream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GhostTunes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mixcrate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Murfie | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| PeopleSound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SoundClick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Style Jukebox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wowloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zedwap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baboom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 00:13 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/music-streaming-service.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: Murfie's membership is borderline: it streamed only users' own disc collections and had no licensed catalogue. Baboom is a cleaner member with an equally strong, more widely recognised story (Kim Dotcom). Recommendation: keep Murfie if a locker service counts as a streaming service, otherwise switch to Baboom.
- Bit Flip / Works on my machine are PRELIMINARY (Murfie; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/music-streaming-service.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 78, pass B kept 86 of 232 harvested lines |
| obvious coverage | PASS | 28/28 obvious answers accepted |
| head recall | PASS | head 26/30 well-known probe answers playable (87%, bar 80% for claude-sonnet-5-5); all depths 52/71 (73%); 0 Inbox-only, 19 added to the Inbox; misses: Resso, Muve Music, Juke, Ruckus, 8tracks, LAUNCHcast, Imeem, Myspace Music, Lala, Xiami Music, Wynk Music, Kuwo ... (design/recall/music-streaming-service-probe.md) |
| link coverage | PASS | 71/84 answers have an article (71 found now) (85%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 84 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 8 | 8 |
| Memory leak | 10 | 10 |
| Race condition | 29 | 29 |
| Heisenbug | 32 | 32 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 25.

Source gaps (report only, adopting a source is the owner's call): 21 listed answers the bank lacks; 2 proposed sources exist (design/source-audit/music-streaming-service.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Murfie**: oddity: Murfie stored customers' mailed-in physical CDs in a warehouse and let them stream the rips and trade the discs online.
- **Works on my machine: none**: Grooveshark, Rdio and Spotify-tier names are sincere answers that tech-literate players type, and the rest are either obscure or have no in-joke reputation that players bring up to show off.

Contenders:

- Bit Flip: Baboom: other: Baboom was the music service started by Megaupload founder Kim Dotcom, launched in 2015 after years of delays.
- Bit Flip: thesixtyone: oddity: thesixtyone gamified music discovery: listeners earned reputation points and completed quests for 'bumping' songs before they became popular.
- Works on my machine: Zune Pass: Players might type it for the Zune's meme status as Microsoft's failed iPod rival, but it is also a known sincere answer for a defunct subscription service.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## music-streaming-service
_Name a music streaming service_

Works on my machine:
- [ ] Grooveshark
- [ ] Rdio
- [ ] Zune Pass
- [ ] other: 

Bit Flip:
- [ ] Ubuntu One Music
- [ ] thesixtyone
- [ ] Milk Music
- [ ] Murfie
- [ ] Thumbplay
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 7 |
| harvest | done | 0 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 11 |
| merge | done | 41 |
| aliases | done | 13 |
| recall | done | 79 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:05 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (25): Spinner, GhostTunes, Mixcrate, PeopleSound, Zedwap, Baboom, Resso, Muve Music, Juke, Ruckus, 8tracks, LAUNCHcast, Imeem, Myspace Music, Lala, Xiami Music, Wynk Music, Kuwo, Hungama Music, Zvuk, Jamendo, Audius, Apple Music Classical, Naxos Music Library, Nugs.net.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/music-streaming-service.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:11 UTC (Sonnet; its 14 unsure to Opus, which answered 13; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (48): AWA, Beatport Streaming, Beatsource, BlackBerry Music, Blip.fm, Brain.fm, Cdigix, Classical Archives, Cloud Cover Music, DatPiff, Endel, FLO, Fizy, Focus@Will, Free Music Archive, Freegal Music, Huawei Music, Hype Machine, Mdundo, Mi Music, Migu Music, Mirlo, Muud, Mziiki, Nina Protocol, Playlist.com, Pressplay, PureVolume, Radio Javan, Rakuten Music, Resonate, ReverbNation, Rockbot, Soda Music, Songa, Sound.xyz, Soundtrack Your Brand, Spinlet, Spinrilla, Stationhead, Telmore Musik, This Is My Jam, Urge, V CAST Music, Virgin Digital, We7, YouSee Musik, uduX.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/music-streaming-service.md: 5.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
