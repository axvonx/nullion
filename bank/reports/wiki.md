# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: wiki.

## wiki

92 candidates; 69 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Wikipedia | 67 | 35 | 97 | 1.00 | off-by-one | counts | off-by-one | — |
| Wikimedia Commons | 1 | 4 | 38 | 1.00 | off-by-one | counts | npe | — |
| MediaWiki | 1 | 2 | 7 | 0.81 | off-by-one | judge | off-by-one | — |
| Wikidata | 0 | 2 | 11 | 0.67 | npe | counts | npe | — |
| Fandom | 0 | 1 | 6 | 0.49 | npe | judge | npe | — |
| XWiki | 0 | 4 | 0 | 0.40 | leak | judge | leak | — |
| OntoWiki | 0 | 3 | 0 | 0.34 | heisenbug | judge | heisenbug | — |
| Notion | 0 | 0 | 5 | 0.29 | npe | judge | npe | — |
| Trac | 1 | 0 | 0 | 0.20 | leak | judge | leak | — |
| Confluence | 0 | 0 | 2 | 0.18 | off-by-one | judge | off-by-one | — |
| Wiktionary | 0 | 0 | 2 | 0.18 | npe | judge | npe | — |
| Wikivoyage | 0 | 0 | 2 | 0.18 | leak | judge | leak | — |
| TWiki | 0 | 1 | 0 | 0.17 | leak | judge | leak | — |
| Tiki Wiki CMS Groupware | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| Wetpaint | 0 | 1 | 0 | 0.17 | race | judge | race | — |
| PukiWiki | 0 | 1 | 0 | 0.17 | heisenbug | judge | heisenbug | — |
| Gollum | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| Citizendium | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Wikisource | 0 | 0 | 1 | 0.11 | leak | judge | leak | — |
| Wikibooks | 0 | 0 | 1 | 0.11 | leak | judge | leak | — |
| Ruwiki | 0 | 0 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| TiddlyWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| DokuWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Obsidian ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| WikiHow ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Wikitravel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WikiWikiWeb | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Wiki.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BookStack ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MoinMoin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wikispaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Conservapedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Roam Research ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Foswiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UseModWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PmWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fossil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ikiwiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PBworks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Memory Alpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Encyclopedia Dramatica ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RationalWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Namuwiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Moegirlpedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MeatballWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wookieepedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Baidu Baike ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Socialtext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Uncyclopedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PhpWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Instiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Swiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BlueSpice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ConnectedText ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyn.in ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Federated Wiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HDWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SamePage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LocalWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Everipedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Susning.nu | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Stupidedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Metapedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lurkmore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CustomerVision BizWiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Huijiwiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Logseq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Miraheze ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wikidot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GitBook ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Everything2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sogou Baike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baike.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sensei's Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WikiCalc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Elium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mindquarry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Traction TeamPage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scholarpedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Klexikon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ganfyd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Appropedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liquipedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Translatewiki.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lostpedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Veropedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deletionpedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proteopedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WikiEducator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hitchwiki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## wiki
_Name a wiki_

Works on my machine:
- [ ] Conservapedia
- [ ] Uncyclopedia
- [ ] WikiWikiWeb
- [ ] Citizendium
- [ ] other: 

Bit Flip:
- [ ] CLiki
- [ ] Swiki
- [ ] Susning.nu
- [ ] Sensei's Library
- [ ] WikiCalc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 14 |
| aliases | done | 30 |
| recall | failed | 80 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## wiki
_Name a wiki_

Works on my machine:
- [ ] Conservapedia
- [ ] Uncyclopedia
- [ ] WikiWikiWeb
- [ ] Citizendium
- [ ] other: 

Bit Flip:
- [ ] CLiki
- [ ] Swiki
- [ ] Susning.nu
- [ ] Sensei's Library
- [ ] WikiCalc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 14 |
| aliases | done | 30 |
| recall | failed | 7 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## wiki
_Name a wiki_

Works on my machine:
- [ ] Conservapedia
- [ ] Uncyclopedia
- [ ] WikiWikiWeb
- [ ] Citizendium
- [ ] other: 

Bit Flip:
- [ ] CLiki
- [ ] Swiki
- [ ] Susning.nu
- [ ] Sensei's Library
- [ ] WikiCalc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 14 |
| aliases | done | 30 |
| recall | done | 41 |
| links | done | 0 |
| precision | done | 13 |
| search | done | 3 |
| report | running |  |

## wiki
_Name a wiki_

Works on my machine:
- [ ] Conservapedia
- [ ] Uncyclopedia
- [ ] WikiWikiWeb
- [ ] Citizendium
- [ ] other: 

Bit Flip:
- [ ] CLiki
- [ ] Swiki
- [ ] Susning.nu
- [ ] Sensei's Library
- [ ] WikiCalc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 14 |
| aliases | done | 30 |
| recall | done | 72 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-03 00:36 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/wiki.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Susning.nu; WikiWikiWeb): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 64, pass B kept 91 of 319 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 25/26 well-known probe answers playable (96%, bar 80% for claude-sonnet-5-5); all depths 58/98 (59%); 40 Inbox-only, 0 added to the Inbox; misses: JSPWiki, Oddmuse, ZWiki, Kwiki, SnipSnap, WikkaWiki, WackoWiki, YesWiki, Outline, Gitit, Docmost, MojoMojo ... (design/recall/wiki-probe.md) |
| link coverage | PASS | 94/99 answers have an article (0 found now) (95%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 99 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 15 | 15 |
| Race condition | 26 | 26 |
| Heisenbug | 41 | 41 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 46.

Source gaps (report only, adopting a source is the owner's call): 40 listed answers the bank lacks; 18 proposed sources exist (design/source-audit/wiki.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Susning.nu**: A real Swedish-language wiki that once outgrew Swedish Wikipedia, and almost nobody would think to type it.
- **Works on my machine: WikiWikiWeb** (insider): Ward Cunningham's 1995 original (c2.com, Portland Pattern Repository) is the origin story HN-type players cite to show they know where wikis came from.

Contenders:

- Bit Flip: CLiki: The Common Lisp community wiki is a real and verifiable deep cut that only Lispers would type.
- Bit Flip: WikiCalc: Dan Bricklin's wiki-style collaborative spreadsheet is a real oddity that almost no one would think of as a wiki.
- Bit Flip: Swiki: Squeak Smalltalk's wiki engine is real and exotic, but it is known only inside the Smalltalk world.
- Works on my machine: Uncyclopedia: The Wikipedia parody wiki is a well-known in-joke players bring up for laughs, though many would also type it sincerely.
- Works on my machine: Conservapedia: It is teased as the notorious conservative counter-Wikipedia, but many tech-literate players would type it sincerely as a famous wiki.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## wiki
_Name a wiki_

Works on my machine:
- [ ] Conservapedia
- [ ] Uncyclopedia
- [ ] WikiWikiWeb
- [ ] Citizendium
- [ ] other: 

Bit Flip:
- [ ] CLiki
- [ ] Swiki
- [ ] Susning.nu
- [ ] Sensei's Library
- [ ] WikiCalc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 12 |
| filter | done | 26 |
| compare | done | 0 |
| escalate | done | 15 |
| merge | done | 14 |
| aliases | done | 30 |
| recall | done | 10 |
| links | done | 0 |
| precision | done | 0 |
| search | done | 0 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (64): JSPWiki, Oddmuse, ScrewTurn Wiki, Zwiki, Kwiki, SnipSnap, WikkaWiki, WackoWiki, YesWiki, WikiNi, Outline, Docmost, Gitit, Otter Wiki, MojoMojo, Slite, Nuclino, Foam, WikidPad, Athens Research, GitLab Wiki, Gitea Wiki, Bitbucket Wiki, Wiki.gg, ShoutWiki, Referata, WikiTide, WikiFoundry, Wikiversity, Wikispecies, Wikifunctions, Infogalactic, Vikidia, Dendron, VoodooPad, Tomboy, Azure DevOps Wiki, Orain, ArchWiki, Rosetta Code, Ballotpedia, EcuRed, FlexWiki, Foodista, GCpedia, Giant Bomb, Intellipedia, La Frikipedia, MindTouch, PCGamingWiki, Qiuwen Baike, SCP Foundation, SKYbrary, SNPedia, TV Tropes, TermWiki, The Hidden Wiki, WikiApiary, Wikimapia, YukiWiki, CLiki2, Gardenology.org, MyWikiBiz, TipiWiki.
- Folded into an existing answer as an alias (1): English Wikipedia -> Wikipedia.
- Rejected to design/inbox-rejected/wiki.md: 2.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:29 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): Slab, Tettra, Trilium Notes, WikiAnswers, Bloodhound, GCwiki, Choral Public Domain Library, ConcourseConnect, Enciclopedia Libre Universal en Español, Encyclopedia of Mathematics, Engineering and Technology History Wiki, FamilySearch Research Wiki, International Music Score Library Project, Internet Movie Firearms Database, Open Protein Structure Annotation Network, QuickCode, WikiProfessional.
- Folded into an existing answer as an alias (1): Baidu -> Baidu Baike.
- Rejected to design/inbox-rejected/wiki.md: 4.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:24 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (21): AboutUs.com, Amapedia, Central Desktop, FitNesse, Glottopedia, Gynopedia, ICANNWiki, JurisPedia, Marefa, Math Images Project, MicroWiki, Monoskop, nLab, OpenWetWare, PDBWiki, Rigveda Wiki, The Cutting Room Floor, Unam Wiki, Vienna History Wiki, VroniPlag Wiki, WeRelate.
- Folded into an existing answer as an alias (5): Chinese Wikipedia -> Wikipedia, Bambara Wikipedia -> Wikipedia, Bhojpuri Wikipedia -> Wikipedia, Gujarati Wikipedia -> Wikipedia, Russian Wikipedia -> Wikipedia.
- Rejected to design/inbox-rejected/wiki.md: 5.
- Left for you in the Inbox: 21 (21 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:49 UTC (Sonnet; its 8 unsure to Opus, which answered 7; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): Document360, Coda, Guru, Enlace Hacktivista, Hackpad, PlanetPhysics, Portland Pattern Repository, SlideWiki, WikID, WikiPilipinas, WikiShia, WikiToLearn, WikiTribune, Wikifavelas, Yellowikis.
- Folded into an existing answer as an alias (1): Family History Research Wiki -> FamilySearch Research Wiki.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/wiki.md: 4.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 01:08 UTC (Sonnet; its 47 unsure to Opus, which answered 18; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (45): AFFiNE, Anytype, AtWiki, Debian Wiki, Esolang Wiki, Feather Wiki, Gentoo Wiki, HaskellWiki, Helpjuice, Hiki, Mycorrhiza Wiki, Nico Nico Pedia, NixOS Wiki, OSDev Wiki, OpenStreetMap Wiki, Pixiv Encyclopedia, ProWiki, Raneto, SiYuan, SilverBullet, Simple English Wikipedia, VeryQuickWiki, WakkaWiki, WikiZnanie, Wikimedia Incubator, Wikitech, Wikmd, cppreference, django-wiki, AmuseWiki, Archivy, Artificial Brain Networked notebook, Athens, Capacities, Documize, Gramax, IWE, LeafWiki, Notejoy, Scrapbox, VimWiki, WiKiss, Wiki-Go, WikiDocs, wreeto.
- Folded into an existing answer as an alias (1): TiddlyRoam -> TiddlyWiki.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/wiki.md: 11.
- Left for you in the Inbox: 31 (30 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:15 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/wiki.md: 0.
- Left for you in the Inbox: 31 (30 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
