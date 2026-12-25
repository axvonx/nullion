# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: cloud storage, file sync, file hosting, synchronization, cloud.

## cloud-storage

65 candidates; 44 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Box | 2 | 155 | 910 | 1.00 | off-by-one | counts | npe | — |
| Copy ⚠ counts said off-by-one | 21 | 64 | 251 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| Mega | 5 | 5 | 23 | 0.85 | npe | counts | off-by-one | — |
| Dropbox | 0 | 12 | 29 | 0.80 | npe | counts | off-by-one | — |
| pCloud | 0 | 7 | 3 | 0.49 | npe | judge | npe | — |
| iCloud | 0 | 3 | 7 | 0.46 | off-by-one | judge | off-by-one | — |
| Resilio Sync | 0 | 3 | 5 | 0.43 | race | judge | race | — |
| Baidu Netdisk | 0 | 2 | 5 | 0.38 | leak | judge | leak | — |
| Google Drive ⚠ counts said leak | 0 | 0 | 23 | 0.37 | off-by-one | judge (override) | off-by-one | — |
| OneDrive ⚠ counts said race | 0 | 0 | 13 | 0.31 | off-by-one | judge (override) | off-by-one | — |
| Nextcloud | 0 | 1 | 4 | 0.30 | npe | judge | npe | — |
| SpiderOak | 0 | 2 | 1 | 0.25 | race | judge | race | — |
| ownCloud | 0 | 3 | 0 | 0.22 | leak | judge | leak | — |
| Google Photos | 0 | 1 | 1 | 0.19 | leak | judge | leak | — |
| Tencent Weiyun | 0 | 1 | 1 | 0.19 | race | judge | race | — |
| CloudMe | 0 | 1 | 1 | 0.19 | race | judge | race | — |
| SugarSync | 0 | 0 | 4 | 0.19 | race | judge | race | — |
| Seafile | 0 | 2 | 0 | 0.17 | leak | judge | leak | — |
| Amazon Drive | 0 | 1 | 0 | 0.11 | leak | judge | leak | — |
| Norton Zone | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Syncplicity | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| OpenCloud | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Ubuntu One | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Syncthing ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Proton Drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Samsung Cloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sync.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tresorit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yandex Disk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Egnyte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Koofr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Filen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Infomaniak kDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NordLocker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pydio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Livedrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ShareFile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SecureSafe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cryptee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wuala ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Live Mesh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cubby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bitcasa | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| ZumoDrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xdrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iDisk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yahoo Briefcase ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Humyo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pogoplug ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cloudike ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zettabox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tonido ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SparkleShare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iFolder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MobileMe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gladinet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MediaFire ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Synology Drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jottacloud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Icedrive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ente Photos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Diino ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stingle Photos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MiMedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internxt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Google Drive (counts said leak, now off-by-one), OneDrive (counts said race, now off-by-one), Copy (counts said off-by-one, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:20 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cloud-storage.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Bitcasa; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/cloud-storage.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 56, pass B kept 61 of 970 harvested lines |
| obvious coverage | PASS | 20/20 obvious answers accepted |
| head recall | PASS | head 19/21 well-known probe answers playable (90%, bar 80% for claude-sonnet-5-5); all depths 49/74 (66%); 0 Inbox-only, 25 added to the Inbox; misses: Degoo, Hightail, Aliyun Drive, Cloud Mail.ru, Zoho WorkDrive, Strato HiDrive, MagentaCLOUD, Dracoon, OpenDrive, Digi Storage, 115 Netdisk, Amazon Photos ... (design/recall/cloud-storage-probe.md) |
| link coverage | PASS | 47/62 answers have an article (47 found now) (76%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 62 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 6 | 6 |
| Race condition | 22 | 22 |
| Heisenbug | 23 | 23 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 28.

Source gaps (report only, adopting a source is the owner's call): 26 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/cloud-storage.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Bitcasa**: cautionary: Bitcasa promised unlimited cloud storage for about $10 a month at TechCrunch Disrupt 2011, then abruptly ended the unlimited plan in 2014 with a short migration deadline before closing consumer storage in 2016.
- **Works on my machine: none**: Syncthing is loved on Hacker News and is typed sincerely, Ubuntu One is only mid-depth, and nothing here carries a nameable in-joke or shibboleth reputation.

Contenders:

- Bit Flip: MobileMe: cautionary: After MobileMe's troubled 2008 launch, Steve Jobs reportedly asked the team 'Can anyone tell me what MobileMe is supposed to do?' and replaced its leader. Apple later replaced the service with iCloud.
- Bit Flip: Wuala: oddity: Wuala, born from ETH Zurich research, let users trade spare local disk space for extra cloud storage until it dropped that feature in 2011, and it shut down in 2015.
- Works on my machine: Ubuntu One: Insiders cite Canonical's failed cloud storage and music service as a cautionary tale, but it is too mid-depth and has no strong in-joke reputation.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cloud-storage
_Name a cloud storage or file sync service_

Works on my machine:
- [ ] Syncthing
- [ ] Ubuntu One
- [ ] Tresorit
- [ ] SugarSync
- [ ] Seafile
- [ ] other: 

Bit Flip:
- [ ] Xdrive
- [ ] Humyo
- [ ] Yahoo Briefcase
- [ ] Wuala
- [ ] Pogoplug
- [ ] Windows Live Mesh
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 28 |
| compare | done | 0 |
| escalate | done | 9 |
| merge | done | 27 |
| aliases | done | 10 |
| recall | done | 72 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:04 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Minus (Not sure it exists as a cloud storage service; Minus (minus.com) was an image and file sharing site, closer to a sharing host, and the only Wikipedia match is the namesake Plus and minus signs.))

- Accepted into their suggested tiers as (auto), no source names them (23): Gladinet, Stingle Photos, Aliyun Drive, Cloud Mail.ru, Zoho WorkDrive, Strato HiDrive, MagentaCLOUD, Dracoon, OpenDrive, Digi Storage, 115 Netdisk, Amazon Photos, Huawei Mobile Cloud, Xiaomi Cloud, HeyTap Cloud, Unison, Cozy Cloud, Syncany, FileRun, Peergos, hubiC, Everbox, Cx.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cloud-storage.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:47 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (47): MediaFire, Degoo, Memopal, Minus, 123pan, ASUS WebStorage, AT&T Locker, ASUSTOR EZ Sync, CERNBox, CTERA, CloudStor, Cloudreve, Datto Workplace, Elkjøp Cloud, FileCloud, FolderShare, GMX Cloud, Immich, Kiteworks, Kuaipan, LRZ Sync+Share, Le Cloud d'Orange, MEO Cloud, Micro Focus Filr, Naver MYBOX, Nutstore, OmniDrive, Onlime, QNAP Qsync, Quark Drive, SURFdrive, SWITCHdrive, Skiff Drive, Streamload, Sunet Drive, Swisscom myCloud, Telia Cloud, TeraBox, Tianyi Cloud, Twake Drive, Verizon Cloud, WD My Cloud, WEB.DE Online-Speicher, bwSync&Share, Kodbox, sciebo, vivo Cloud.
- Folded into an existing answer as an alias (2): Orange Cloud -> Le Cloud d'Orange, Qsync -> QNAP Qsync.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cloud-storage.md: 6.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
