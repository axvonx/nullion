# Scoring: cloud-storage (Name a cloud storage or file sync service)

131 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (3%) | 4 | 0 |
| npe | 17 (13%) | 13 | 0 |
| leak | 8 (6%) | 19 | 0 |
| race | 2 (2%) | 30 | 0 |
| heisenbug | 100 (76%) | 65 | 0 |

Same tier as today: 89/131 (68%).

## Off-by-one (4)

Google Drive 6.2 [121327c 15615q 9f 0s 0p], Dropbox 6.1 [14458c 4671q 14f 0s 0p], OneDrive 5.3 [15187c 3896q 15f 13062s 0p], iCloud 5.3 [29309c 2872q 1f 0s 0p]

## Null pointer exception (17)

Google Photos 4.0* [36190c 335q 1f 0s 0p], Mega 4.0* [7042c 21q 14f 1934s 0p], Nextcloud 3.1 [8228c 778q 0f 0s 0p], Box 2.9 [4440c 15q 2f 0s 0p], Syncthing 2.7 [2683c 25q 38f 90962s 0p], Amazon Photos 2.6 [3258c 0q 2f 0s 0p], Proton Drive 2.4 [2128c 0q 2f 0s 0p], Baidu Netdisk 2.3 [1054c 0q 2f 0s 0p], ownCloud 2.3 [1444c 588q 13f 567s 0p], Synology Drive 2.2 [0c 0q 2f 0s 0p], MediaFire 2.1 [2546c 38q 0f 0s 0p], Seafile 2.1 [883c 0q 16f 15506s 0p], pCloud 2.0 [1689c 24q 2f 0s 0p], Sync.com 2.0 [0c 0q 0f 0s 0p], Tencent Weiyun 1.7 [48014c 0q 1f 0s 0p]^, Ente Photos 1.2 [0c 0q 3f 31329s 0p]^, Cloudreve 1.1 [0c 0q 2f 29035s 0p]^

## Memory leak (8)

Resilio Sync 1.9 [694c 37q 4f 0s 0p], ShareFile 1.7 [732c 44q 1f 0s 0p], Unison 1.6 [522c 0q 31f 5642s 0p], SparkleShare 1.1 [29c 11q 8f 5011s 0p], MobileMe 1.1 [1864c 31q 0f 0s 0p], Windows Live Mesh 1.0 [178c 40q 1f 0s 0p], Pydio 0.9 [155c 54q 1f 0s 0p], OpenCloud 0.6 [0c 0q 5f 6468s 0p]

## Race condition (2)

Egnyte 1.8 [1738c 13q 1f 0s 0p], Amazon Drive 1.5 [363c 24q 1f 0s 0p]

## Heisenbug (100)

WD My Cloud 1.8 [0c 0q 0f 0s 0p], Immich 1.8 [0c 0q 6f 0s 0p], Tresorit 1.7 [501c 0q 3f 0s 0p], Aliyun Drive 1.6 [0c 0q 0f 0s 0p], Kuaipan 1.6 [0c 0q 0f 0s 0p], Yandex Disk 1.6 [693c 0q 5f 0s 0p], Zoho WorkDrive 1.4 [0c 0q 1f 0s 0p], Icedrive 1.4 [0c 0q 1f 0s 0p], SpiderOak 1.4 [293c 4q 3f 0s 0p], SugarSync 1.4 [131c 5q 1f 0s 0p], Samsung Cloud 1.4 [0c 0q 0f 0s 0p], Xiaomi Cloud 1.3 [0c 0q 1f 0s 0p], TeraBox 1.3 [0c 0q 1f 0s 0p], Syncplicity 1.3 [109c 0q 0f 0s 0p], Copy 1.3 [0c 1q 1f 0s 0p], sciebo 1.2 [0c 0q 0f 0s 0p], NordLocker 1.2 [190c 0q 2f 0s 0p], Cryptee 1.2 [132c 0q 0f 0s 0p], Cloud Mail.ru 1.2 [0c 0q 0f 0s 0p], Ubuntu One 1.2 [280c 0q 0f 0s 0p], Verizon Cloud 1.2 [0c 0q 0f 0s 0p], Huawei Mobile Cloud 1.2 [0c 0q 0f 0s 0p], 115 Netdisk 1.1 [0c 0q 0f 0s 0p], QNAP Qsync 1.1 [0c 0q 2f 0s 0p], OpenDrive 1.1 [0c 0q 0f 0s 0p], iDisk 1.1 [112c 0q 0f 0s 0p], FileRun 1.1 [0c 0q 0f 0s 0p], Tianyi Cloud 1.1 [0c 0q 0f 0s 0p], hubiC 1.1 [0c 0q 2f 0s 0p], Koofr 1.1 [0c 0q 0f 0s 0p], Naver MYBOX 1.1 [0c 0q 0f 0s 0p], Strato HiDrive 1.1 [0c 5q 0f 0s 0p], Livedrive 1.0 [70c 0q 0f 0s 0p], Skiff Drive 1.0 [0c 0q 0f 0s 0p], Jottacloud 1.0 [0c 0q 1f 0s 0p], Cubby 1.0 [0c 0q 0f 0s 0p], FolderShare 1.0 [0c 0q 0f 0s 0p], CTERA 1.0 [0c 0q 0f 0s 0p], Nutstore 0.9 [0c 0q 3f 0s 0p], Cloudike 0.9 [0c 0q 0f 0s 0p], Internxt 0.9 [0c 0q 3f 0s 0p], Kodbox 0.9 [0c 0q 0f 0s 0p], SecureSafe 0.9 [181c 0q 1f 0s 0p], Norton Zone 0.9 [12c 0q 0f 0s 0p], FileCloud 0.9 [0c 0q 0f 0s 0p], Onlime 0.9 [0c 0q 0f 0s 0p], Infomaniak kDrive 0.9 [0c 0q 3f 0s 0p], Cozy Cloud 0.9 [0c 0q 0f 0s 0p], WEB.DE Online-Speicher 0.9 [0c 0q 0f 0s 0p], Degoo 0.9 [0c 0q 0f 0s 0p], Minus 0.9 [0c 0q 0f 0s 0p], Quark Drive 0.9 [0c 0q 1f 0s 0p], 123pan 0.8 [0c 0q 1f 601s 0p], bwSync&Share 0.8 [0c 0q 0f 0s 0p], Wuala 0.8 [52c 5q 0f 0s 0p], Swisscom myCloud 0.8 [0c 0q 0f 0s 0p], Telia Cloud 0.8 [0c 0q 0f 0s 0p], Datto Workplace 0.8 [0c 0q 0f 0s 0p], MEO Cloud 0.8 [0c 0q 0f 0s 0p], Yahoo Briefcase 0.8 [60c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
