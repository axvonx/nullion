# Scoring: online-scam (Name a type of online scam)

58 answers (Bit Flip and Works on my machine left out); 14 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (10%) | 3 | 0 |
| npe | 29 (50%) | 11 | 0 |
| leak | 0 (0%) | 13 | 0 |
| race | 2 (3%) | 16 | 0 |
| heisenbug | 21 (36%) | 15 | 0 |

Same tier as today: 21/58 (36%).

## Off-by-one (6)

phishing 6.3 [28368c 264q 0f 0s 0p], identity theft 5.2 [3695c 0q 0f 0s 0p], tech support scam 5.0 [997c 0q 0f 0s 0p], romance scam 5.0* [2764c 0q 0f 0s 0p], credit card fraud 4.6 [1723c 0q 0f 0s 0p], fake antivirus scam 4.5 [783c 0q 0f 0s 0p]

## Null pointer exception (29)

spear phishing 4.4 [0c 0q 0f 0s 0p], catfishing 4.3 [11713c 0q 27f 0s 0p], Ponzi scheme 4.0* [38897c 0q 0f 0s 0p], pyramid scheme 4.0* [10868c 0q 0f 0s 0p], lottery scam 4.0* [244c 0q 0f 0s 0p], fake job scam 4.0* [0c 0q 0f 0s 0p], smishing 4.0* [0c 0q 0f 0s 0p], account takeover 3.4 [48c 0q 0f 0s 0p], SIM swapping 3.3 [7178c 0q 0f 0s 0p], vishing 3.2 [1737c 0q 0f 0s 0p], overpayment scam 3.0 [392c 0q 0f 0s 0p], online shopping scam 3.0* [0c 0q 0f 0s 0p], 419 scam 3.0* [0c 0q 0f 0s 0p], rug pull 3.0 [0c 0q 0f 0s 0p], business email compromise 2.8 [2273c 0q 0f 0s 0p], clone phishing 2.7 [0c 0q 0f 0s 0p], high-yield investment program 2.7 [368c 0q 0f 0s 0p], pump and dump 2.6 [9452c 0q 0f 0s 0p], fake debt collector scam 2.6 [0c 0q 0f 0s 0p], bride scam 2.5 [149c 0q 0f 0s 0p], domain name scam 2.4 [185c 0q 0f 0s 0p], escrow scam 2.4 [140c 0q 0f 0s 0p], grandparent scam 2.3 [5172c 0q 0f 0s 0p], exit scam 2.2 [3554c 0q 0f 0s 0p], pig butchering 2.1 [16141c 0q 0f 0s 0p], pretexting 2.1 [941c 0q 0f 0s 0p], work-at-home scheme 2.0* [547c 0q 0f 0s 0p], government impersonation scam 2.0* [128c 0q 0f 0s 0p], rental scam 2.0* [0c 0q 0f 0s 0p]

## Memory leak (0)



## Race condition (2)

diploma mill 1.8 [3843c 0q 0f 0s 0p], microcap stock fraud 1.1 [2975c 0q 0f 0s 0p]

## Heisenbug (21)

foreign exchange fraud 1.9 [297c 0q 0f 0s 0p], cheque fraud 1.9 [1440c 0q 0f 0s 0p], quishing 1.9 [0c 0q 0f 0s 0p], in-session phishing 1.8 [16c 0q 0f 0s 0p], mystery shopper scam 1.8 [0c 0q 0f 0s 0p], fortune telling fraud 1.7 [491c 0q 0f 0s 0p], recovery room scam 1.7 [0c 0q 0f 0s 0p], call forwarding scam 1.6 [0c 0q 0f 0s 0p], can you hear me scam 1.6 [248c 0q 0f 0s 0p], locksmith scam 1.5 [260c 0q 0f 0s 0p], reshipping scam 1.4 [0c 0q 0f 0s 0p], Iraqi dinar scam 1.3 [0c 0q 0f 0s 0p], SIM closure fraud 1.3 [0c 0q 0f 0s 0p], Secret Sister 1.3 [26c 0q 0f 0s 0p], directory scam 1.1 [0c 0q 0f 0s 0p], black money scam 1.1 [1204c 0q 0f 0s 0p], parcel mule scam 1.1 [0c 0q 0f 0s 0p], pension liberation fraud 0.6 [40c 0q 0f 0s 0p], blessing scam 0.0* [191c 0q 0f 0s 0p], reloading scam 0.0* [117c 0q 0f 0s 0p], moving scam 0.0* [47c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
