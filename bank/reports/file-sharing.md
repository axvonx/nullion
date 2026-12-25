# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: peer-to-peer, file sharing.

## file-sharing

55 candidates; 36 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| BitTorrent | 0 | 72 | 49 | 0.80 | npe | counts | off-by-one | — |
| Transmission ⚠ counts said npe | 0 | 53 | 78 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| IPFS ⚠ counts said npe | 0 | 13 | 27 | 0.71 | heisenbug | judge (override) | heisenbug | — |
| Gnutella | 0 | 28 | 7 | 0.65 | npe | counts | off-by-one | — |
| eMule | 0 | 11 | 12 | 0.60 | npe | counts | leak | — |
| DC++ | 0 | 10 | 6 | 0.52 | leak | counts | npe | — |
| eDonkey | 0 | 9 | 2 | 0.41 | npe | judge | npe | — |
| WASTE ⚠ counts said leak | 0 | 1 | 11 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| Freenet | 0 | 7 | 1 | 0.33 | womm | pin | npe | — |
| Tribler | 0 | 2 | 3 | 0.30 | heisenbug | judge | heisenbug | — |
| Kazaa | 0 | 3 | 2 | 0.30 | off-by-one | judge | off-by-one | — |
| Kad | 0 | 2 | 2 | 0.26 | race | judge | race | — |
| Napster | 0 | 3 | 1 | 0.25 | off-by-one | judge | off-by-one | — |
| Direct Connect | 0 | 0 | 3 | 0.17 | npe | judge | npe | — |
| GiFT | 0 | 1 | 1 | 0.17 | leak | judge | leak | — |
| Foxy | 0 | 3 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| FastTrack | 0 | 0 | 2 | 0.13 | npe | judge | npe | — |
| Osiris | 0 | 2 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| OpenNap | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Vuze | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| WebTorrent | 0 | 1 | 0 | 0.08 | leak | judge | leak | — |
| Hotline ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gnutella2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gtk-gnutella ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GnucDNA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GNUnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RetroShare ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Winny ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Shareaza ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Soribada ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Perfect Dark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StealthNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StegoShare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitblinder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qBittorrent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Deluge ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rtorrent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ktorrent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ctorrent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| aMule ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wirehog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Turtle F2F | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| EiskaltDC++ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WinMX ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ZeroNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Resilio Sync ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Syncthing ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Soulseek ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| LimeWire ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ares Galaxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EarthStation 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Popcorn Time ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ace Stream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Warpinator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NitroShare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): WASTE (counts said leak, now heisenbug), Transmission (counts said npe, now heisenbug), IPFS (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## file-sharing
_Name a file-sharing network or program_

Works on my machine:
- [ ] Freenet
- [ ] GNUnet
- [ ] Winny
- [ ] RetroShare
- [ ] other: 

Bit Flip:
- [ ] Turtle F2F
- [ ] StegoShare
- [ ] Bitblinder
- [ ] Winny
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 20 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 19 |
| merge | done | 11 |
| aliases | done | 19 |
| recall | failed | 54 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## file-sharing
_Name a file-sharing network or program_

Works on my machine:
- [ ] Freenet
- [ ] GNUnet
- [ ] Winny
- [ ] RetroShare
- [ ] other: 

Bit Flip:
- [ ] Turtle F2F
- [ ] StegoShare
- [ ] Bitblinder
- [ ] Winny
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 20 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 19 |
| merge | done | 11 |
| aliases | done | 19 |
| recall | failed | 3 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:17 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): Audiogalaxy, Blubster, Overnet, Frost, BitComet, BitTyrant, I2PSnark, iMesh, BearShare, Grokster, Aimster, Phex.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/file-sharing.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Mojo Nation.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/file-sharing.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:10 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): FrostWire, Nicotine+.
- Folded into an existing answer as an alias (1): FlylinkDC++ -> Direct Connect.
- Rejected to design/inbox-rejected/file-sharing.md: 0.
- Left for you in the Inbox: 2 (2 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:13 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (35): Swarmcast, BCDC++, BiglyBT, BitLord, Butter Project, Dat, Gnotella, I2P, I2Phex, Kazaa Lite, LBRY, LinuxDC++, MLDonkey, Mactella, MonoTorrent, Mutella, Newtella, OnionShare, OpenFT, Pando, Qtella, Scour Exchange, SwapNut, Swapper, Tixati, XNap, Xunlei, Apollon, Filetopia, Fopnu, Lphant, Manolito, ToadNode, WireShare, XoloX.
- Folded into an existing answer as an alias (1): uTP -> BitTorrent.
- Rejected to design/inbox-rejected/file-sharing.md: 12.
- Left for you in the Inbox: 8 (8 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:28 UTC (Sonnet; precision check 5/5)

- Accepted into their suggested tiers as (auto), no source names them (5): Torrents Time, XDCC, libtorrent, MP3 Rocket, iMule.
- Folded into an existing answer as an alias (4): Advanced Direct Connect -> Direct Connect, BitTorrent protocol -> BitTorrent, Transmission-Qt -> Transmission, WebTorrent Desktop -> WebTorrent.
- Rejected to design/inbox-rejected/file-sharing.md: 18.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:24 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): YouTorrent (A BitTorrent search/web site rather than a network, protocol or client; evidence gives only the bare name, so not clearly a P2P program.))

- Accepted into their suggested tiers as (auto), no source names them (18): PeerCast, Tox, Academic Torrents, AnoNet, Avalanche, Bitflu, EXeem, Freehaven, GigaTribe, I2hub, JMule, OneSwarm, OurTunes, SHAREit, Spotnet, XMule, Zapya, Zona.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/file-sharing.md: 8.
- Left for you in the Inbox: 27 (27 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:41 UTC (Sonnet; its 20 unsure to Opus, which answered 19; precision check 6/10, second sample 1/3; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): AirDrop (Proprietary Apple device-to-device sharing, not a P2P file-sharing network or protocol in the scope sense; also tier npe is too low.); Qtrax (Qtrax was an ad-supported legal music download service built on P2P tech, but it is a music store/service rather than a file-sharing network or client.); Bump (Discontinued phone-bump file sharing app; a generic common English word and not a P2P network/protocol; out of scope.); DarkMX HTTPS over Tor Protocol (Listed on Wikipedia's P2P protocols list, but this is a descriptive protocol label, an alias of DarkMX; not a commonly named entry. Too awkward as an answer.); PPStream (PPS.tv is a P2P video streaming network, not file sharing as such; listed in the file sharing category, but it is a streaming service rather than a file-sharing network or client. Borderline, so rejected as out of scope.); Quick Share (Samsung/Google nearby device-to-device transfer program (like AirDrop), not a P2P file-sharing network or protocol of the kind the category names; closer to a local data transfer tool.))

- Accepted into their suggested tiers as (auto), no source names them (7): Mainline DHT, Micro Transport Protocol, Magic Wormhole, Peer Distributed Transfer Protocol, PirateBox, Spots, The Circle.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/file-sharing.md: 12.
- Left for you in the Inbox: 8 (8 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:26 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): PPStream, AirDC++, StrongDC++.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/file-sharing.md: 1.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:55 UTC (Sonnet; its 35 unsure to Opus, which answered 34; precision check 7/10, second sample 7/10; below 90%: every accepted line reviewed (58 more, 5 more flagged); flagged (stayed in the Inbox): Snapdrop (Browser-based local-network file transfer tool (WebRTC), not a named P2P network or client of the file-sharing kind in the spec; not clearly in scope.); AirDrop (Apple's device-to-device sharing feature, not a P2P network, protocol or client of the file-sharing kind in the spec; also tier label is nonsense.); Poisoned (Scraped HTML fragment from the Gnutella page; describes an attack, not a network or program.); Carracho (Carracho is a real eDonkey-network client, but I am not sure enough of it, and no source names it; the filter kept it from memory only.); LibreTorrent (No source names it and I am unsure it exists as a distinct client; it may be a generic or invented name. It could be confused with LibreTorrent the Android client, but I can't verify that.); ShareDrop (ShareDrop is a browser-based WebRTC local file transfer tool, an AirDrop-like service rather than a named P2P file-sharing network. The source line is empty ('None') and shows nothing.); Halite (No evidence it's a file-sharing program; Wikipedia 'Halite' is the mineral (rock salt). Unsure it exists as P2P software.); KDX (Wikipedia only has a disambiguation page; I can't confirm a KDX file-sharing program (a Korean P2P name is vague). Unsure it exists.); Share (Bare 'Share' is a generic word/disambiguation; the Japanese P2P 'Share' is real but the name is too generic and ambiguous (also matches gnome-user-share), so reject.); Tuotu (Only evidence is a distributed data storage category listing; no basis that it is a file-sharing network or client. Unsure it fits.); Tahoe-LAFS (Distributed encrypted storage filesystem, a cloud storage-like system, not a file-sharing network/client in the P2P sense.))

- Accepted into their suggested tiers as (auto), no source names them (67): ABC, ANts P2P, Acquisition, Alliance, BitSpirit, BitTornado, Cabos, Ethereum Swarm, FilePizza, Flud, Folx, Grouper, Hypercore, Kuro, LocalSend, MUTE, Napigator, PairDrop, QQ Xuanfeng, ShakesPeer, Vagaa, Xtorrent, ncdc, sendme, BearFlix, KCeasy, Kiwi Alpha, Zultrax, FilesWire, Symella, Aquila, CuteMX, CzDC, DB Hub, DC#, DC-hublink, DCDM++, DCTC, DDCH DevDirect Connect Hub, Eximius, FilePipe, FlowLib, Funshion, HeXHub, Hub-Link, Kademlia, LamaHub, NeoModus Direct Connect, Net::DirectConnect, OFFSystem, Open Direct Connect Hub, Open Media Network, PTDCH, PtokaX, Publius, RusHub, Scour Inc., UFOHub, VerliHub, Yhub, YnHub, giFTcurs, giFToxic, giFTwin32, microdc2, openDCd, py-dchub.
- Folded into an existing answer as an alias (4): BitTorrent Mainline -> BitTorrent, NMDC -> Direct Connect, RevConnect -> DC++, FulDC -> DC++.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/file-sharing.md: 57.
- Left for you in the Inbox: 17 (17 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/file-sharing.md: 14.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## file-sharing
_Name a file-sharing network or program_

Works on my machine:
- [ ] Freenet
- [ ] GNUnet
- [ ] Winny
- [ ] RetroShare
- [ ] other: 

Bit Flip:
- [ ] Turtle F2F
- [ ] StegoShare
- [ ] Bitblinder
- [ ] Winny
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 20 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 19 |
| merge | done | 11 |
| aliases | done | 14 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:23 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/file-sharing.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Turtle F2F; Freenet): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 49, pass B kept 47 of 525 harvested lines |
| obvious coverage | PASS | 14/14 obvious answers accepted |
| head recall | PASS | head 31/31 common and mid probe answers playable (100%); all depths 44/47 (94%); 3 Inbox-only, 0 added to the Inbox; misses: Swarmcast, Mainline DHT, Mojo Nation (design/recall/file-sharing-probe.md) |
| link coverage | PASS | 43/71 answers have an article (0 found now) (61%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 71 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 11 | 11 |
| Memory leak | 18 | 18 |
| Race condition | 14 | 14 |
| Heisenbug | 23 | 23 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

Source gaps (report only, adopting a source is the owner's call): 4 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/file-sharing.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Turtle F2F**: A small, real friend-to-friend sharing program that almost nobody would type, and its existence is easy to verify from its project page and documentation.
- **Works on my machine: Freenet**: Ian Clarke's 1999 anonymous, censorship-resistant network is a cypherpunk classic that show-offs cite as the original decentralized darknet.

Contenders:

- Bit Flip: StegoShare: A real steganography-based sharing tool that hides files in images, but it is more widely known in security circles than Turtle F2F.
- Bit Flip: Bitblinder: An obscure real sharing client, though its verifiability and documentation are thinner than Turtle F2F's.
- Works on my machine: Winny: The Japanese P2P network became famous through the developer's landmark Japanese copyright case, a story people retell, though it is mostly known within Japan.
- Works on my machine: GNUnet: A respected GNU anonymous network with a cult following among privacy researchers, but it lacks Freenet's broad retold-story appeal.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## file-sharing
_Name a file-sharing network or program_

Works on my machine:
- [ ] Freenet
- [ ] GNUnet
- [ ] Winny
- [ ] RetroShare
- [ ] other: 

Bit Flip:
- [ ] Turtle F2F
- [ ] StegoShare
- [ ] Bitblinder
- [ ] Winny
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 20 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 19 |
| merge | done | 11 |
| aliases | done | 14 |
| recall | done | 3 |
| links | done | 0 |
| precision | done | 18 |
| search | done | 0 |
| report | running |  |
