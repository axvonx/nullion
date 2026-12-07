# Scoring: antivirus (Name an antivirus program)

52 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (12%) | 5 | 0 |
| npe | 14 (27%) | 6 | 0 |
| leak | 1 (2%) | 14 | 0 |
| race | 0 (0%) | 18 | 0 |
| heisenbug | 31 (60%) | 9 | 0 |

Same tier as today: 20/52 (38%).

## Off-by-one (6)

Microsoft Defender Antivirus 5.1 [3029c 627q 0f 0s], Norton AntiVirus 4.8 [2327c 225q 0f 0s], Avast Antivirus 4.8 [1585c 0q 1f 0s], Malwarebytes 4.5 [3291c 27q 3f 0s], McAfee 4.4 [22492c 133q 0f 0s], Kaspersky Anti-Virus 4.4 [889c 137q 0f 0s]

## Null pointer exception (14)

AVG AntiVirus 4.2 [1569c 86q 1f 0s], Bitdefender 3.8 [5354c 54q 1f 0s], Avira 3.4 [1114c 30q 0f 0s], Microsoft Security Essentials 3.3 [566c 0q 1f 0s], ClamAV 2.9 [3889c 329q 43f 7811s], ESET NOD32 2.8 [630c 33q 0f 0s], Trend Micro Internet Security 2.7 [175c 0q 0f 0s], Sophos 2.5 [2731c 80q 0f 0s], Spybot – Search & Destroy 2.5 [505c 0q 1f 0s], Comodo Internet Security 2.3 [330c 0q 0f 0s], Ad-Aware 2.3 [402c 0q 0f 0s], F-Secure 2.1 [1462c 0q 0f 0s], Surfshark Antivirus 2.1 [110c 0q 0f 0s], Malicious Software Removal Tool 2.0* [731c 0q 1f 0s]

## Memory leak (1)

G Data CyberDefense 1.6 [249c 988q 2f 0s]

## Race condition (0)



## Heisenbug (31)

Dr.Web 2.0 [567c 0q 0f 0s], ClamWin Free Antivirus 1.9 [425c 0q 4f 21s], Webroot 1.9 [729c 0q 0f 0s], ClamTk 1.8 [457c 0q 18f 0s], Panda Cloud Antivirus 1.8 [71c 0q 2f 0s], 360 Total Security 1.8 [846c 0q 1f 0s], SUPERAntiSpyware 1.8 [330c 0q 2f 0s], Dr Solomon's Antivirus 1.8 [202c 0q 0f 0s], Microsoft Safety Scanner 1.7 [259c 0q 0f 0s], Quick Heal 1.7 [676c 0q 0f 0s], Norton Power Eraser 1.5 [67c 0q 0f 0s], NANO Antivirus 1.4 [66c 0q 0f 0s], Intego 1.4 [291c 0q 0f 0s], Windows Live OneCare 1.4 [108c 0q 0f 0s], IObit Malware Fighter 1.4 [198c 0q 1f 0s], VirusBuster 1.4 [51c 0q 0f 0s], F-PROT 1.3 [266c 0q 0f 0s], MSAV 1.3 [281c 0q 0f 0s], eSafe 1.3 [14c 0q 1f 0s], CA Anti-Spyware 1.2 [25c 0q 0f 0s], AOL Active Virus Shield 1.2 [24c 0q 0f 0s], Immunet 1.2 [109c 0q 1f 0s], Norton AntiBot 1.2 [24c 0q 0f 0s], Vba32 AntiVirus 1.1 [463c 0q 0f 0s], Prevx 1.0 [50c 0q 0f 0s], ThunderByte Antivirus 0.9 [73c 0q 0f 0s], CounterSpy 0.8 [0c 0q 0f 0s], Mks vir 0.8 [106c 0q 0f 0s], MacScan 0.8 [0c 0q 0f 0s], SpySubtract 0.6 [0c 0q 0f 0s], DriveSentry 0.5 [15c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
