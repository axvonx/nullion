# Scoring: cloud-storage (Name a cloud storage or file sync service)

61 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (7%) | 4 | 0 |
| npe | 13 (21%) | 6 | 0 |
| leak | 7 (11%) | 6 | 0 |
| race | 2 (3%) | 22 | 0 |
| heisenbug | 35 (57%) | 23 | 0 |

Same tier as today: 28/61 (46%).

## Off-by-one (4)

Google Drive 6.2 [121327c 15615q 9f 0s 0p], Dropbox 6.1 [14458c 4671q 14f 0s 0p], OneDrive 5.3 [15187c 3896q 15f 13062s 0p], iCloud 5.3 [29309c 2872q 1f 0s 0p]

## Null pointer exception (13)

Google Photos 4.0* [36190c 335q 1f 0s 0p], Mega 4.0* [7042c 21q 14f 1934s 0p], Nextcloud 3.1 [8228c 778q 0f 0s 0p], Box 2.9 [4440c 15q 2f 0s 0p], Syncthing 2.7 [2683c 25q 38f 90962s 0p], Proton Drive 2.4 [2128c 0q 2f 0s 0p], Baidu Netdisk 2.3 [1054c 0q 2f 0s 0p], ownCloud 2.3 [1444c 588q 13f 567s 0p], Synology Drive 2.2 [0c 0q 2f 0s 0p], Seafile 2.1 [883c 0q 16f 15506s 0p], pCloud 2.0 [1689c 24q 2f 0s 0p], Sync.com 2.0 [0c 0q 0f 0s 0p], Tencent Weiyun 1.7 [48014c 0q 1f 0s 0p]^

## Memory leak (7)

Resilio Sync 1.9 [694c 37q 4f 0s 0p], ShareFile 1.7 [732c 44q 1f 0s 0p], SparkleShare 1.1 [29c 11q 8f 5011s 0p], MobileMe 1.1 [1864c 31q 0f 0s 0p], Windows Live Mesh 1.0 [178c 40q 1f 0s 0p], Pydio 0.9 [155c 54q 1f 0s 0p], OpenCloud 0.6 [0c 0q 5f 6468s 0p]

## Race condition (2)

Egnyte 1.8 [1738c 13q 1f 0s 0p], Amazon Drive 1.5 [363c 24q 1f 0s 0p]

## Heisenbug (35)

Tresorit 1.7 [501c 0q 3f 0s 0p], Yandex Disk 1.6 [693c 0q 5f 0s 0p], Icedrive 1.4 [0c 0q 1f 0s 0p], SpiderOak 1.4 [293c 4q 3f 0s 0p], SugarSync 1.4 [131c 5q 1f 0s 0p], Samsung Cloud 1.4 [0c 0q 0f 0s 0p], Syncplicity 1.3 [109c 0q 0f 0s 0p], Copy 1.3 [0c 1q 1f 0s 0p], Ente Photos 1.2 [0c 0q 3f 0s 0p], NordLocker 1.2 [190c 0q 2f 0s 0p], Cryptee 1.2 [132c 0q 0f 0s 0p], Ubuntu One 1.2 [280c 0q 0f 0s 0p], iDisk 1.1 [112c 0q 0f 0s 0p], Koofr 1.1 [0c 0q 0f 0s 0p], Livedrive 1.0 [70c 0q 0f 0s 0p], Jottacloud 1.0 [0c 0q 1f 0s 0p], Cubby 1.0 [0c 0q 0f 0s 0p], Cloudike 0.9 [0c 0q 0f 0s 0p], Internxt 0.9 [0c 0q 3f 0s 0p], SecureSafe 0.9 [181c 0q 1f 0s 0p], Norton Zone 0.9 [12c 0q 0f 0s 0p], Infomaniak kDrive 0.9 [0c 0q 3f 0s 0p], Wuala 0.8 [52c 5q 0f 0s 0p], Yahoo Briefcase 0.8 [60c 0q 0f 0s 0p], Filen 0.8 [0c 0q 2f 294s 0p], iFolder 0.8 [44c 0q 0f 0s 0p], Tonido 0.8 [0c 0q 1f 0s 0p], CloudMe 0.7 [78c 0q 0f 0s 0p], Xdrive 0.7 [0c 0q 0f 0s 0p], Pogoplug 0.7 [249c 0q 0f 0s 0p], Diino 0.6 [0c 0q 0f 0s 0p], MiMedia 0.5 [45c 0q 0f 0s 0p], Humyo 0.5 [18c 0q 0f 0s 0p], ZumoDrive 0.4 [37c 0q 0f 0s 0p], Zettabox 0.3 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
