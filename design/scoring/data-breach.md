# Scoring: data-breach (Name a data breach)

198 answers (Bit Flip and Works on my machine left out); 31 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 10 (5%) | 10 | 0 |
| npe | 56 (28%) | 55 | 0 |
| leak | 15 (8%) | 16 | 0 |
| race | 2 (1%) | 2 | 0 |
| heisenbug | 115 (58%) | 115 | 0 |

Same tier as today: 197/198 (99%).

## Off-by-one (10)

Facebook 5.2 [0c 85868q 2f 0s 0p], Cambridge Analytica 5.1 [28349c 0q 0f 0s 0p], LastPass 5.0* [1630c 111q 3f 0s 0p], Equifax 4.8 [3641c 0q 0f 0s 0p], Ashley Madison 4.8 [5592c 0q 0f 0s 0p], Target 4.7 [0c 0q 0f 0s 0p], Yahoo 4.7 [1644c 1057q 0f 0s 0p], Snowden NSA leaks 4.5 [0c 0q 0f 0s 0p], Sony PlayStation Network 4.5 [0c 0q 0f 0s 0p], Capital One 4.5 [0c 0q 0f 0s 0p]

## Null pointer exception (56)

SolarWinds 4.3 [1944c 0q 0f 0s 0p], LinkedIn 4.3 [0c 5371q 0f 0s 0p], Marriott 4.2 [0c 0q 0f 0s 0p], Adobe 4.1 [0c 0q 0f 0s 0p], RockYou 4.1 [2005c 0q 2f 75159s 0p], Sony Pictures 4.1 [14344c 784q 0f 0s 0p], Rockstar Games 4.0* [121927c 0q 0f 0s 0p], AT&T 4.0* [38557c 0q 0f 0s 0p], Panama Papers 4.0* [23987c 0q 0f 0s 0p], Democratic National Committee email leak 4.0* [2748c 0q 0f 0s 0p], Twitter 4.0* [0c 0q 2f 0s 0p], eBay 4.0* [0c 0q 0f 0s 0p], Uber 3.5 [0c 862q 0f 0s 0p], T-Mobile 3.5 [286c 0q 0f 0s 0p], JPMorgan Chase 3.4 [379c 0q 0f 0s 0p], MOVEit 3.3 [0c 58q 0f 0s 0p], Microsoft Exchange Server data breach 3.3 [417c 0q 0f 0s 0p], Dropbox 3.2 [0c 4671q 14f 0s 0p], Anthem 3.0 [213c 0q 0f 0s 0p], Podesta emails 3.0* [3299c 0q 0f 0s 0p], Snowflake 3.0* [2815c 0q 10f 0s 0p], British Airways 3.0* [688c 0q 0f 0s 0p], Home Depot 3.0* [0c 0q 0f 0s 0p], Experian 3.0* [0c 0q 0f 0s 0p], Twitch 3.0* [0c 0q 2f 0s 0p], RockYou2021 3.0* [0c 0q 0f 0s 0p], OPM 2.9 [1410c 0q 0f 0s 0p], Friend Finder Network 2.9 [0c 0q 0f 0s 0p], Ticketmaster 2.9 [10681c 7q 0f 0s 0p], Change Healthcare 2.8 [0c 0q 0f 0s 0p], National Public Data 2.7 [1078c 0q 0f 0s 0p], Okta support system 2.6 [0c 1731q 1f 0s 0p], 23andMe 2.6 [1561c 0q 0f 0s 0p], Evernote 2.5 [0c 738q 4f 0s 0p], TJX 2.5 [0c 0q 0f 0s 0p], Codecov 2.5 [0c 107q 2f 0s 0p], MySpace 2.4 [0c 69q 0f 0s 0p], Heartland Payment Systems 2.4 [0c 0q 0f 0s 0p], Uber Files 2.4 [322c 0q 0f 0s 0p], MGM Resorts 2.4 [0c 0q 0f 0s 0p], Aadhaar data leak 2.3 [0c 0q 0f 0s 0p], Chipotle 2.1 [0c 0q 0f 0s 0p], Stratfor 2.1 [610c 0q 0f 0s 0p], Community Health Systems 2.1 [0c 0q 0f 0s 0p], MyHeritage 2.1 [0c 0q 0f 0s 0p], TalkTalk 2.1 [0c 0q 0f 0s 0p], Swiss Leaks 2.1 [446c 0q 0f 0s 0p], Optus 2.1 [526c 0q 0f 0s 0p], Clearview AI 2.0 [0c 0q 0f 0s 0p], Pandora Papers 2.0* [11178c 0q 0f 0s 0p], Paradise Papers 2.0* [4235c 0q 0f 0s 0p], Reddit 2.0* [0c 1250q 0f 0s 0p], Gawker 2.0* [0c 0q 0f 0s 0p], Quora 2.0* [0c 59q 0f 0s 0p], ChoicePoint 2.0 [0c 2q 0f 0s 0p], Coinbase 2.0* [0c 666q 0f 0s 0p]

## Memory leak (15)

CircleCI 1.9 [0c 1883q 0f 0s 0p], Wattpad 1.9 [17461c 6q 0f 0s 0p], Twilio 1.9 [6804c 10447q 0f 0s 0p], PowerSchool 1.8 [0c 36q 0f 0s 0p], Mailchimp 1.7 [0c 2430q 0f 0s 0p], Neiman Marcus 1.7 [8563c 0q 0f 0s 0p], Qantas 1.6 [31130c 0q 0f 0s 0p], Bitly 1.4 [0c 201q 0f 0s 0p], Football Leaks 1.3 [16274c 0q 0f 0s 0p], 2026 Canvas data breach 1.2 [6800c 0q 0f 0s 0p], Last.fm 1.2 [0c 333q 3f 0s 0p], Internet Archive 1.1 [42128c 0q 0f 0s 0p], Tumblr 1.0* [0c 2061q 1f 0s 0p], Disqus 1.0* [0c 738q 0f 0s 0p], Apollo 0.8 [0c 4574q 4f 0s 0p]

## Race condition (2)

Nintendo data leak 1.6 [4474c 0q 0f 0s 0p], Tokopedia 1.2 [2345c 0q 0f 0s 0p]

## Heisenbug (115)

Zappos 2.0 [0c 0q 0f 0s 0p], MyFitnessPal 2.0 [0c 0q 1f 876s 0p], HCA Healthcare 2.0 [0c 0q 0f 0s 0p], Global Payments 2.0 [0c 0q 0f 0s 0p], Premera 1.9 [0c 0q 0f 0s 0p], SingHealth 1.9 [0c 0q 0f 0s 0p], Hacking Team 1.9 [0c 0q 0f 0s 0p], Accellion 1.9 [0c 0q 0f 0s 0p], Hyatt 1.8 [0c 0q 0f 0s 0p], DCLeaks 1.8 [223c 0q 0f 0s 0p], Chegg 1.8 [0c 0q 0f 0s 0p], Blackbaud 1.8 [0c 7q 0f 0s 0p], Deloitte 1.8 [0c 0q 0f 0s 0p], Suisse Secrets 1.8 [988c 0q 0f 0s 0p], Health Net 1.8 [0c 0q 0f 0s 0p], US voter database leak 1.8 [0c 0q 0f 0s 0p], IRS Get Transcript 1.8 [0c 0q 0f 0s 0p], LivingSocial 1.7 [0c 0q 0f 0s 0p], Advocate Health Care 1.7 [0c 0q 0f 0s 0p], Wendy's 1.7 [0c 0q 0f 0s 0p], Zynga 1.7 [0c 0q 0f 0s 0p], VTech 1.7 [0c 0q 0f 0s 0p], Kaiser Permanente 1.7 [0c 0q 0f 0s 0p], First American Corporation 1.7 [0c 0q 0f 0s 0p], Epik 1.6 [209c 0q 0f 0s 0p], CareFirst 1.6 [0c 0q 0f 0s 0p], Sarah Palin email hack 1.6 [827c 0q 0f 0s 0p], Xinjiang Police Files 1.6 [385c 0q 0f 0s 0p], United Kingdom child benefit data breach 1.6 [311c 0q 0f 0s 0p], Offshore Leaks 1.6 [437c 0q 0f 0s 0p], Excellus BlueCross BlueShield 1.6 [0c 0q 0f 0s 0p], Badoo 1.6 [0c 0q 0f 0s 0p], Medibank 1.5 [0c 0q 0f 0s 0p], LuxLeaks 1.5 [673c 0q 0f 0s 0p], 2023 Consumer Financial Protection Bureau data breach 1.5 [10c 0q 0f 0s 0p], LifeLabs 1.5 [0c 0q 0f 0s 0p], Exactis 1.5 [193c 0q 0f 0s 0p], Neopets 1.5 [0c 0q 0f 0s 0p], Kickstarter 1.5 [0c 5q 0f 0s 0p], 2017 Macron e-mail leaks 1.4 [428c 0q 0f 0s 0p], Edmodo 1.4 [0c 0q 0f 0s 0p], UCLA Health 1.4 [0c 0q 0f 0s 0p], Canva 1.4 [0c 0q 1f 0s 0p], BlueLeaks 1.4 [853c 0q 0f 0s 0p], GoAnywhere 1.4 [0c 0q 0f 0s 0p], Hannaford Brothers 1.4 [0c 0q 0f 0s 0p], Quest Diagnostics 1.3 [0c 0q 0f 0s 0p], Banner Health 1.3 [0c 0q 0f 0s 0p], SK Telecom 1.2 [0c 0q 0f 0s 0p], Korea Credit Bureau 1.2 [0c 0q 0f 0s 0p], PharMerica 1.2 [0c 0q 0f 0s 0p], Verifications.io 1.2 [393c 0q 0f 0s 0p], Ticketfly 1.2 [0c 0q 0f 0s 0p], People Data Labs 1.2 [0c 0q 0f 0s 0p], Shanghai police database leak 1.2 [396c 0q 0f 0s 0p], Commission on Elections data breach 1.2 [217c 0q 0f 0s 0p], Sally Beauty 1.2 [0c 0q 0f 0s 0p], Desjardins 1.2 [0c 0q 0f 0s 0p], Benesse 1.1 [0c 0q 0f 0s 0p], Dailymotion 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
