# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: CDN, content delivery.

## cdn

137 candidates; 119 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Netflix Open Connect | 0 | 5 | 8 | 0.80 | leak | judge | leak | — |
| Akamai | 0 | 2 | 4 | 0.67 | off-by-one | judge | off-by-one | — |
| Facebook Network Appliance | 0 | 4 | 2 | 0.67 | race | judge | race | — |
| Optimal CDN | 0 | 6 | 1 | 0.57 | heisenbug | judge | heisenbug | — |
| ChinaCache | 0 | 1 | 2 | 0.45 | heisenbug | judge | heisenbug | — |
| Cloudflare | 0 | 0 | 9 | 0.40 | off-by-one | judge | off-by-one | — |
| Fastly | 0 | 0 | 3 | 0.34 | off-by-one | judge | off-by-one | — |
| Limelight | 0 | 1 | 1 | 0.34 | leak | judge | leak | — |
| MainStreaming | 0 | 0 | 2 | 0.27 | heisenbug | judge | heisenbug | — |
| jsDelivr | 0 | 0 | 1 | 0.17 | npe | judge | npe | — |
| Google Cloud CDN | 0 | 1 | 0 | 0.17 | npe | judge | npe | — |
| EdgeCast | 0 | 0 | 1 | 0.17 | race | judge | race | — |
| Level 3 CDN | 0 | 0 | 1 | 0.17 | race | judge | race | — |
| Wangsu | 0 | 0 | 1 | 0.17 | race | judge | race | — |
| Alibaba Cloud CDN | 0 | 1 | 0 | 0.17 | leak | judge | leak | — |
| Medianova | 0 | 0 | 1 | 0.17 | heisenbug | judge | heisenbug | — |
| Apple CDN | 0 | 0 | 1 | 0.17 | race | judge | race | — |
| Amazon CloudFront ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| cdnjs ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Azure CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Azure Front Door ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BBC CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TF1 CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MaxCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bunny.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| KeyCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CDN77 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CDNetworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CacheFly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gcore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DDoS-Guard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Imperva ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sucuri ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Instart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yottaa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mirror Image ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Highwinds ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cloudinary ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Imgix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ImageEngine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PageCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tinify CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BlazingCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Go-Fast CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 5centsCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tencent Cloud CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Baidu CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Huawei Cloud CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kingsoft Cloud CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BytePlus CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OVHcloud CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DigitalOcean Spaces CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BaishanCloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BelugaCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDNTR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDNsun ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comcast Technology Solutions ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jet-Stream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mediatriple ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netskrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NGENIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ora Streaming ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Qwilt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tata Communications CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aryaka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CenterServ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LeaseWeb CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnApp CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orange CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hola SparkCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warpcache ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Advanced Hosters CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Airee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArvanCloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Azion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BO.LT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baleen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bison Grid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BitGravity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue Hat Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDNvideo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Caspowa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cotendo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erstream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoCache ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HiberniaCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hosting4CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HyosungITX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JuraganCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KINX CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaCloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MerlinCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Myra Security CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NOC.org ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nexcess CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PUSHR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PageRain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Parspack CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pressable CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUIC.cloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ReSRC.it ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reflected Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rev Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rocket CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shift8 CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SimpleCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Singular CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sirv CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SwiftCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SwiftyCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRBCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transparent Edge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UnicornCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Universal CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VegaCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VoxCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XLabs Security ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zenedge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zycada ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unpkg ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Google Hosted Libraries ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Ajax CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BootstrapCDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RawGit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CoralCDN | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Google Global Cache ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Steam content servers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Speedera ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digital Island ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yandex CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GlobalConnect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NYI FTW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naver CDN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Broadpeak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Velocix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 11:53 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cdn.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (CoralCDN; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/cdn.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 137, pass B kept 123 of 1125 harvested lines |
| obvious coverage | PASS | 17/17 obvious answers accepted |
| head recall | PASS | head 8/8 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 61/88 (69%); 0 Inbox-only, 27 added to the Inbox; misses: Section.io, Telefonica CDN, Zenlayer CDN, Conversant CDN, Oracle Cloud CDN, IBM Cloud CDN, Azure CDN from Verizon, Azure CDN from Akamai, Google Media CDN, Selectel CDN, UCloud CDN, Qiniu CDN ... (design/recall/cdn-probe.md) |
| link coverage | WARN | 27/135 answers have an article (27 found now) (20%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 135 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 12 | 12 |
| Race condition | 24 | 24 |
| Heisenbug | 88 | 88 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 34.

Source gaps (report only, adopting a source is the owner's call): 47 listed answers the bank lacks; 9 proposed sources exist (design/source-audit/cdn.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: CoralCDN**: oddity: Michael Freedman's academic peer-to-peer CDN, launched in 2004 on PlanetLab, let anyone put a site behind it by adding .nyud.net to the hostname in a URL, and it became a popular way to reach sites knocked over by the Slashdot effect.
- **Works on my machine: none**: No candidate is a joke or an overused show-off answer with a quip that writes itself; Netflix Open Connect and jsDelivr are sincere answers, and Bunny.net and Limelight are ordinary providers.

Contenders:

- Bit Flip: Speedera: other: Akamai sued its rival Speedera in 2002, accusing it of improperly accessing Akamai's confidential performance test data held by Keynote Systems, then agreed in 2005 to buy the company, ending the litigation.
- Bit Flip: RawGit: cautionary: The free service that served raw GitHub files with proper content types announced its shutdown in October 2018, with its creator citing its abuse to distribute malware.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cdn
_Name a CDN (content delivery network) provider or service_

Works on my machine:
- [ ] Netflix Open Connect
- [ ] Limelight
- [ ] Bunny.net
- [ ] jsDelivr
- [ ] other: 

Bit Flip:
- [ ] CoralCDN
- [ ] Speedera
- [ ] Hola SparkCDN
- [ ] BBC CDN
- [ ] Cotendo
- [ ] Netskrt
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 16 |
| harvest | done | 2 |
| filter | done | 70 |
| compare | done | 0 |
| escalate | done | 14 |
| merge | done | 21 |
| aliases | done | 21 |
| recall | done | 55 |
| links | done | 0 |
| precision | done | 7 |
| search | done | 2 |
| report | running |  |
