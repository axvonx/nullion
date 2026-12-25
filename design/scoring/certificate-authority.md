# Scoring: certificate-authority (Name a certificate authority)

89 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 19 (21%) | 14 | 0 |
| leak | 2 (2%) | 5 | 0 |
| race | 1 (1%) | 28 | 0 |
| heisenbug | 66 (74%) | 41 | 0 |

Same tier as today: 59/89 (66%).

## Off-by-one (1)

Let's Encrypt 4.8 [4787c 3104q 0f 0s 0p]

## Null pointer exception (19)

Verisign 4.3 [5083c 57q 0f 0s 0p], GoDaddy 4.2 [10742c 521q 0f 0s 0p], DigiCert 3.6 [2625c 36q 0f 0s 0p], Symantec 3.6 [1515c 192q 0f 0s 0p], Google Trust Services 3.3 [0c 533q 0f 0s 0p], ZeroSSL 3.1 [0c 14q 0f 0s 0p], Amazon Trust Services 3.0 [0c 273q 0f 0s 0p], Microsoft 3.0* [140741c 171q 0f 0s 0p], Sectigo 3.0 [1761c 0q 0f 0s 0p], GeoTrust 2.8 [737c 0q 0f 0s 0p], GlobalSign 2.8 [1022c 0q 0f 0s 0p], RapidSSL 2.6 [0c 0q 0f 0s 0p], IdenTrust 2.5 [263c 0q 0f 0s 0p], StartCom 2.4 [285c 0q 0f 0s 0p], SSL.com 2.3 [0c 0q 0f 0s 0p], USERTrust 2.2 [0c 0q 0f 0s 0p], Thawte 2.2 [460c 24q 0f 0s 0p], Entrust 2.1 [1283c 0q 0f 0s 0p], eMudhra 1.1 [126876c 0q 0f 0s 0p]^

## Memory leak (2)

DigiNotar 1.8 [7292c 0q 0f 0s 0p], Equifax 1.8 [5654c 0q 0f 0s 0p]

## Race condition (1)

Network Solutions 2.0 [1651c 3q 0f 0s 0p]

## Heisenbug (66)

Trustwave 2.0 [0c 0q 0f 0s 0p], Digital Signature Trust 1.7 [0c 0q 0f 0s 0p], Buypass 1.7 [0c 0q 0f 0s 0p], QuoVadis 1.7 [0c 0q 1f 0s 0p], ComSign 1.6 [0c 0q 0f 0s 0p], beTRUSTed 1.6 [0c 0q 0f 0s 0p], AddTrust 1.6 [0c 0q 0f 0s 0p], TrustAsia 1.6 [0c 0q 0f 0s 0p], CNNIC 1.6 [0c 0q 0f 0s 0p], D-Trust 1.5 [0c 0q 0f 0s 0p], Atos 1.5 [0c 0q 0f 0s 0p], Swisscom 1.5 [0c 0q 0f 0s 0p], SwissSign 1.5 [0c 0q 0f 0s 0p], NetLock 1.4 [0c 0q 0f 0s 0p], TWCA 1.4 [0c 0q 0f 0s 0p], Certigna 1.4 [0c 0q 0f 0s 0p], CFCA 1.4 [0c 0q 0f 0s 0p], Firmaprofesional 1.4 [0c 0q 0f 0s 0p], GLOBALTRUST 1.4 [0c 0q 0f 0s 0p], TC TrustCenter 1.4 [0c 0q 0f 0s 0p], Certipost 1.3 [0c 0q 0f 0s 0p], Telia 1.3 [0c 0q 0f 0s 0p], Disig 1.3 [0c 0q 0f 0s 0p], ValiCert 1.2 [0c 0q 0f 0s 0p], ANSSI 1.2 [0c 0q 0f 0s 0p], WoSign 1.2 [0c 0q 0f 0s 0p], Actalis 1.2 [0c 0q 0f 0s 0p], SECOM Trust Systems 1.2 [0c 0q 0f 0s 0p], AOL 1.1 [0c 0q 0f 0s 0p], XRamp 1.1 [0c 0q 0f 0s 0p], Chunghwa Telecom 1.1 [0c 0q 0f 0s 0p], PROCERT 1.1 [0c 0q 0f 0s 0p], Certum 1.1 [0c 0q 0f 0s 0p], Baltimore CyberTrust 1.1 [0c 0q 0f 0s 0p], TunTrust 1.1 [0c 0q 0f 0s 0p], Hongkong Post 1.1 [0c 0q 0f 0s 0p], Izenpe 1.1 [0c 0q 0f 0s 0p], Certicámara 1.0 [0c 0q 0f 0s 0p], Microsec 1.0 [0c 0q 0f 0s 0p], AffirmTrust 1.0 [0c 0q 0f 0s 0p], GTE CyberTrust 0.9 [0c 0q 0f 0s 0p], FNMT-RCM 0.9 [0c 0q 0f 0s 0p], PKIoverheid 0.9 [148c 0q 0f 0s 0p], Telekom Security 0.9 [0c 0q 0f 0s 0p], TurkTrust 0.9 [0c 0q 0f 0s 0p], certSIGN 0.9 [0c 0q 0f 0s 0p], E-Güven 0.9 [0c 0q 0f 0s 0p], Cybertrust Japan 0.8 [0c 0q 0f 0s 0p], Camerfirma 0.8 [0c 0q 0f 0s 0p], NAVER Cloud Trust Services 0.8 [0c 0q 0f 0s 0p], Certplus 0.8 [0c 0q 0f 0s 0p], SHECA 0.8 [0c 0q 0f 0s 0p], HARICA 0.8 [0c 0q 1f 15s 0p], iTrusChina 0.8 [0c 0q 0f 0s 0p], GDCA 0.7 [0c 0q 0f 0s 0p], Kamu SM 0.7 [0c 0q 0f 0s 0p], Government of Taiwan GRCA 0.7 [0c 0q 0f 0s 0p], BJCA 0.7 [0c 0q 0f 0s 0p], India CCA 0.6 [0c 0q 0f 0s 0p], ACCV 0.6 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
