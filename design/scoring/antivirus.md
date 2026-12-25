# Scoring: antivirus (Name an antivirus program)

129 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (5%) | 6 | 0 |
| npe | 21 (16%) | 15 | 0 |
| leak | 2 (2%) | 16 | 0 |
| race | 3 (2%) | 30 | 0 |
| heisenbug | 97 (75%) | 62 | 0 |

Same tier as today: 81/129 (63%).

## Off-by-one (6)

Microsoft Defender Antivirus 5.1 [3029c 627q 0f 0s 0p], Norton AntiVirus 4.8 [2327c 225q 0f 0s 0p], Avast Antivirus 4.8 [1585c 0q 1f 0s 0p], Malwarebytes 4.5 [3291c 27q 3f 0s 0p], McAfee 4.4 [22492c 133q 0f 0s 0p], Kaspersky Anti-Virus 4.4 [889c 137q 0f 0s 0p]

## Null pointer exception (21)

AVG AntiVirus 4.2 [1569c 86q 1f 0s 0p], Bitdefender 3.8 [5354c 54q 1f 0s 0p], Avira 3.4 [1114c 30q 0f 0s 0p], Microsoft Security Essentials 3.3 [566c 0q 1f 0s 0p], ClamAV 2.9 [3889c 329q 43f 7811s 0p], ESET NOD32 2.8 [630c 33q 0f 0s 0p], Trend Micro Internet Security 2.7 [175c 0q 0f 0s 0p], Sophos 2.5 [2731c 80q 0f 0s 0p], Spybot – Search & Destroy 2.5 [505c 0q 1f 0s 0p], Avast Mobile Security 2.5 [0c 0q 0f 0s 0p], Google Play Protect 2.3 [8381c 34q 0f 0s 0p], Symantec Endpoint Protection 2.3 [850c 30q 0f 0s 0p], Comodo Internet Security 2.3 [330c 0q 0f 0s 0p], Kaspersky Mobile Security 2.3 [8873c 0q 0f 0s 0p], Ad-Aware 2.3 [402c 0q 0f 0s 0p], Norton Mobile Security 2.2 [0c 0q 0f 0s 0p], F-Secure 2.1 [1462c 0q 0f 0s 0p], AdwCleaner 2.1 [0c 0q 3f 0s 0p], Surfshark Antivirus 2.1 [110c 0q 0f 0s 0p], VIPRE 2.0 [0c 0q 0f 0s 0p], Malicious Software Removal Tool 2.0* [731c 0q 1f 0s 0p]

## Memory leak (2)

G Data CyberDefense 1.6 [249c 988q 2f 0s 0p], Vi-Spy 0.8 [0c 135q 0f 0s 0p]

## Race condition (3)

Virex 1.2 [1769c 0q 0f 0s 0p], Norton AntiBot 1.2 [24c 22q 0f 0s 0p], Heimdal 1.1 [0c 14q 22f 0s 0p]

## Heisenbug (97)

360 Security 2.0 [0c 0q 0f 0s 0p], Dr.Web 2.0 [567c 0q 0f 0s 0p], ClamWin Free Antivirus 1.9 [425c 0q 4f 21s 0p], Webroot 1.9 [729c 0q 0f 0s 0p], ClamTk 1.8 [457c 0q 18f 0s 0p], Total Defense 1.8 [0c 0q 0f 0s 0p], Panda Cloud Antivirus 1.8 [71c 0q 2f 0s 0p], Dr.Web CureIt! 1.8 [0c 0q 1f 0s 0p], 360 Total Security 1.8 [846c 0q 1f 0s 0p], SUPERAntiSpyware 1.8 [330c 0q 2f 0s 0p], Dr Solomon's Antivirus 1.8 [202c 0q 0f 0s 0p], Arcabit 1.8 [0c 0q 0f 0s 0p], XProtect 1.8 [0c 0q 0f 0s 0p], Tencent PC Manager 1.7 [0c 0q 0f 0s 0p], TotalAV 1.7 [0c 0q 0f 0s 0p], Microsoft Safety Scanner 1.7 [259c 0q 0f 0s 0p], Kaspersky Virus Removal Tool 1.7 [0c 0q 2f 0s 0p], Trend Micro HouseCall 1.7 [0c 0q 2f 0s 0p], Quick Heal 1.7 [676c 0q 0f 0s 0p], HitmanPro 1.6 [0c 0q 1f 0s 0p], Norton Power Eraser 1.5 [67c 0q 0f 0s 0p], eTrust Antivirus 1.5 [0c 0q 0f 0s 0p], Central Point Anti-Virus 1.5 [0c 0q 0f 0s 0p], Huorong 1.5 [0c 0q 0f 0s 0p], Linux Malware Detect 1.5 [0c 0q 1f 0s 0p], McAfee Stinger 1.5 [0c 0q 2f 0s 0p], NANO Antivirus 1.4 [66c 0q 0f 0s 0p], RogueKiller 1.4 [0c 0q 0f 0s 0p], Baidu Antivirus 1.4 [0c 0q 0f 0s 0p], Forefront Client Security 1.4 [0c 0q 0f 0s 0p], Emsisoft Anti-Malware 1.4 [0c 0q 1f 0s 0p], Command AntiVirus 1.4 [0c 0q 0f 0s 0p], Intego 1.4 [291c 0q 0f 0s 0p], Windows Live OneCare 1.4 [108c 0q 0f 0s 0p], Bkav 1.4 [0c 0q 0f 0s 0p], Emsisoft Emergency Kit 1.4 [0c 0q 1f 0s 0p], IObit Malware Fighter 1.4 [198c 0q 1f 0s 0p], VirusBuster 1.4 [51c 0q 0f 0s 0p], Rising Antivirus 1.4 [0c 0q 0f 0s 0p], F-PROT 1.3 [266c 0q 0f 0s 0p], ClamXAV 1.3 [0c 0q 1f 0s 0p], Smadav 1.3 [0c 0q 0f 0s 0p], ImunifyAV 1.3 [0c 0q 0f 0s 0p], MSAV 1.3 [281c 0q 0f 0s 0p], Dr.Web Light 1.3 [0c 0q 0f 0s 0p], PC Matic 1.3 [0c 0q 0f 0s 0p], eSafe 1.3 [14c 0q 1f 0s 0p], Kingsoft Antivirus 1.2 [0c 0q 0f 0s 0p], CA Anti-Spyware 1.2 [25c 0q 0f 0s 0p], Jiangmin Antivirus 1.2 [0c 0q 0f 0s 0p], AOL Active Virus Shield 1.2 [24c 0q 0f 0s 0p], Immunet 1.2 [109c 0q 1f 0s 0p], ComboFix 1.2 [0c 0q 1f 0s 0p], ALYac 1.2 [0c 0q 0f 0s 0p], Lookout 1.1 [0c 0q 3f 0s 0p], Norman Virus Control 1.1 [0c 0q 0f 0s 0p], K7 Antivirus 1.1 [0c 0q 0f 0s 0p], Vba32 AntiVirus 1.1 [463c 0q 0f 0s 0p], Zillya! 1.1 [0c 0q 0f 0s 0p], Ultimate Virus Killer 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
