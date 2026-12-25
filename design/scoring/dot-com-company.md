# Scoring: dot-com-company (Name an internet company from the late-1990s dot-com bubble (founded or IPO'd 1995-2001), whether it crashed or survived)

437 answers (Bit Flip and Works on my machine left out); 37 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 10 (2%) | 6 | 0 |
| npe | 42 (10%) | 29 | 0 |
| leak | 23 (5%) | 79 | 0 |
| race | 29 (7%) | 137 | 0 |
| heisenbug | 333 (76%) | 186 | 0 |

Same tier as today: 218/437 (50%).

## Off-by-one (10)

Google 7.0* [613259c 533q 0f 0s 0p], AOL 6.0* [33064c 0q 0f 0s 0p], Amazon 5.9 [193756c 27q 0f 0s 0p], Yahoo 5.7 [90066c 1057q 0f 0s 0p], Netscape 5.5 [17108c 31q 1f 0s 0p], eBay 5.3 [61151c 0q 0f 0s 0p], Ask Jeeves 5.0* [13444c 0q 2f 0s 0p], Pets.com 5.0* [9070c 0q 0f 0s 0p], GeoCities 5.0* [7977c 0q 0f 0s 0p], AltaVista 5.0* [7123c 0q 0f 0s 0p]

## Null pointer exception (42)

PayPal 4.4 [59561c 21086q 0f 0s 0p], Napster 4.2 [28146c 0q 0f 0s 0p], Craigslist 4.0* [25920c 85q 0f 0s 0p], MapQuest 4.0* [13027c 313q 0f 0s 0p], Priceline 4.0* [7865c 0q 0f 0s 0p], E-Trade 4.0* [4565c 0q 0f 0s 0p], Lycos 4.0* [3435c 0q 0f 0s 0p], Zappos 3.0* [5048c 0q 0f 0s 0p], Red Hat 3.0* [0c 12614q 1f 0s 0p], Alibaba 3.0* [0c 2q 0f 0s 0p], Travelocity 3.0* [0c 0q 0f 0s 0p], Expedia 3.0 [9415c 0q 0f 0s 0p], EarthLink 2.9 [0c 0q 0f 0s 0p], Monster.com 2.9 [1783c 0q 1f 0s 0p], RealNetworks 2.8 [0c 0q 0f 0s 0p], CNET 2.8 [0c 0q 2f 0s 0p], Webvan 2.7 [2239c 0q 0f 0s 0p], MP3.com 2.7 [2455c 0q 0f 0s 0p], Akamai 2.6 [0c 318q 2f 235s 0p], Mirabilis 2.5 [761c 0q 0f 0s 0p], About.com 2.4 [0c 0q 0f 0s 0p], eToys 2.3 [361c 0q 6f 0s 0p], DoubleClick 2.3 [10148c 927q 0f 0s 0p], Excite 2.3 [4479c 0q 0f 0s 0p], Verisign 2.2 [5083c 57q 0f 0s 0p], Register.com 2.2 [502c 0q 0f 0s 0p], 1-800-Flowers 2.1 [1687c 0q 0f 0s 0p], Tripod 2.1 [1271c 0q 0f 0s 0p], CareerBuilder 2.0 [0c 0q 0f 0s 0p], Fark 2.0 [0c 0q 0f 0s 0p], Overstock.com 2.0 [5593c 0q 0f 0s 0p], NetZero 2.0 [0c 0q 0f 0s 0p], LiveJournal 2.0 [4878c 0q 0f 0s 0p], Booking.com 2.0* [19599c 0q 0f 0s 0p], barnesandnoble.com 2.0* [10936c 0q 0f 0s 0p], Alexa Internet 2.0* [3558c 68q 0f 0s 0p], DeviantArt 2.0* [0c 0q 0f 0s 0p], Tripadvisor 2.0* [0c 69q 0f 0s 0p], Network Solutions 2.0* [0c 3q 0f 0s 0p], Tencent 1.7 [48014c 4q 0f 0s 0p]^, Yandex 1.3 [240427c 211q 1f 0s 0p]^, Pyra Labs 1.0* [6707c 2930q 0f 0s 0p]^

## Memory leak (23)

Audible 1.9 [5332c 0q 1f 0s 0p], Excite@Home 1.8 [488c 1673q 0f 0s 0p], Baidu 1.8 [20493c 96q 0f 0s 0p], Shazam 1.5 [0c 49q 0f 0s 0p], Rackspace 1.5 [0c 500q 0f 0s 0p], Authorize.Net 1.4 [330c 1257q 0f 0s 0p], MercadoLibre 1.3 [8631c 0q 0f 0s 0p], Xoom 1.3 [102c 63q 0f 0s 0p], CyberSource 1.2 [406c 122q 0f 0s 0p], OpenText 1.2 [6702c 146q 0f 0s 0p], Naver 1.1 [9197c 0q 0f 0s 0p], Rakuten 1.1 [17430c 0q 0f 0s 0p], Mail.ru 1.1 [6327c 0q 0f 0s 0p], Fast Search & Transfer 1.1 [210c 33q 0f 0s 0p], Ixquick 1.1 [13651c 29q 0f 0s 0p], Rediff.com 1.1 [6742c 0q 0f 0s 0p], Check Point 1.0* [3743c 387q 1f 0s 0p], WorldPay 1.0 [616c 131q 0f 0s 0p], JD.com 0.7 [12272c 0q 0f 0s 0p], Webcal 0.6 [0c 53q 0f 0s 0p], Cybershop 0.5 [11977c 0q 0f 0s 0p], Skyscanner 0.5 [20514c 62q 0f 0s 0p], Justdial 0.4 [6288c 0q 0f 0s 0p]

## Race condition (29)

ThinkGeek 1.9 [2496c 0q 0f 0s 0p], Newegg 1.8 [2449c 0q 0f 0s 0p], Autotrader.com 1.8 [2440c 0q 0f 0s 0p], OpenTable 1.8 [1874c 0q 0f 0s 0p], Shutterfly 1.7 [2147c 0q 0f 0s 0p], Yahoo Japan 1.7 [4450c 0q 0f 0s 0p], MarketWatch 1.6 [1833c 0q 0f 0s 0p], Classmates.com 1.6 [1613c 0q 0f 0s 0p], SixDegrees.com 1.6 [2011c 0q 0f 0s 0p], Prodigy 1.5 [2610c 0q 0f 0s 0p], Orbitz 1.5 [1667c 0q 0f 0s 0p], Boo.com 1.5 [1988c 0q 0f 0s 0p], AbeBooks 1.4 [4027c 0q 0f 0s 0p], Whitepages 1.4 [4674c 0q 0f 0s 0p], Broadcast.com 1.3 [4013c 0q 0f 0s 0p], Bodybuilding.com 1.2 [1931c 0q 0f 0s 0p], ClickBank 1.2 [363c 24q 0f 0s 0p], Wirecard 1.1 [4763c 4q 0f 0s 0p], StubHub 1.1 [2529c 0q 0f 0s 0p], Websense 1.1 [1031c 15q 0f 0s 0p], Joyo.com 1.0 [1626c 0q 0f 0s 0p], Gumtree 1.0 [2479c 0q 1f 0s 0p], Walla! 0.9 [1622c 0q 0f 0s 0p], Teoma 0.9 [2173c 0q 0f 0s 0p], GSI Commerce 0.7 [2337c 0q 0f 0s 0p], Times Internet 0.7 [1960c 0q 0f 0s 0p], SAPO 0.5 [4710c 0q 0f 0s 0p], ZoomInfo 0.5 [2839c 0q 0f 0s 0p], eWay 0.0* [136c 17q 0f 0s 0p]

## Heisenbug (333)

eGroups 2.0 [0c 0q 0f 0s 0p], Egghead.com 1.9 [504c 0q 0f 0s 0p], Newgrounds 1.9 [0c 0q 0f 0s 0p], UUNET 1.9 [0c 0q 0f 0s 0p], theGlobe.com 1.9 [587c 0q 0f 0s 0p], Deja News 1.9 [0c 0q 0f 0s 0p], Drudge Report 1.9 [0c 0q 0f 0s 0p], HotJobs 1.8 [0c 0q 0f 0s 0p], Shoes.com 1.8 [347c 0q 0f 0s 0p], Healtheon 1.7 [167c 0q 0f 0s 0p], Shockwave.com 1.7 [0c 0q 0f 0s 0p], Exodus Communications 1.7 [323c 0q 0f 0s 0p], Angelfire 1.7 [0c 0q 0f 0s 0p], Realtor.com 1.7 [0c 0q 0f 0s 0p], DVD Empire 1.7 [1023c 0q 0f 0s 0p], Infoseek 1.7 [741c 0q 0f 0s 0p], Salon 1.6 [0c 0q 0f 0s 0p], Mamma.com 1.6 [0c 0q 0f 0s 0p], Inktomi 1.6 [449c 0q 0f 0s 0p], Snapfish 1.6 [876c 0q 0f 0s 0p], Kozmo.com 1.6 [616c 0q 0f 0s 0p], Linden Lab 1.6 [0c 0q 0f 0s 0p], Razorfish 1.6 [763c 0q 0f 0s 0p], Drugstore.com 1.6 [253c 0q 0f 0s 0p], Pop.com 1.6 [0c 0q 0f 0s 0p], AskMen 1.5 [647c 0q 0f 0s 0p], Onsale 1.5 [0c 0q 0f 0s 0p], Tucows 1.5 [0c 0q 0f 0s 0p], CafePress 1.5 [327c 0q 0f 0s 0p], Blacksocks 1.5 [55c 0q 0f 0s 0p], Juno Online Services 1.5 [0c 0q 0f 0s 0p], iVillage 1.5 [277c 0q 0f 0s 0p], Dialpad 1.5 [0c 0q 1f 0s 0p], LookSmart 1.5 [206c 0q 0f 0s 0p], Go.com 1.4 [1034c 0q 0f 0s 0p], eBags 1.4 [854c 0q 0f 0s 0p], ProFlowers 1.4 [231c 0q 0f 0s 0p], Viaweb 1.4 [0c 0q 0f 0s 0p], Travelzoo 1.4 [0c 0q 0f 0s 0p], Ariba 1.4 [0c 0q 1f 0s 0p], LendingTree 1.4 [0c 0q 0f 0s 0p], Musicmatch 1.4 [0c 0q 0f 0s 0p], PointCast 1.4 [0c 0q 0f 0s 0p], Nullsoft 1.4 [0c 0q 0f 0s 0p], Buy.com 1.4 [0c 0q 0f 0s 0p], iStock 1.4 [0c 0q 0f 0s 0p], PriceGrabber 1.4 [0c 0q 0f 0s 0p], Vrbo 1.4 [0c 0q 0f 0s 0p], Waiter.com 1.4 [0c 0q 0f 0s 0p], Mortgage.com 1.4 [0c 0q 0f 0s 0p], Half.com 1.4 [540c 0q 0f 0s 0p], Four11 1.4 [0c 0q 0f 0s 0p], Blue Nile 1.3 [0c 0q 0f 0s 0p], Shopzilla 1.3 [0c 0q 0f 0s 0p], Peapod 1.3 [657c 0q 0f 0s 0p], AboveNet 1.3 [176c 0q 0f 0s 0p], PSINet 1.3 [0c 0q 0f 0s 0p], Living.com 1.3 [0c 0q 0f 0s 0p], Furniture.com 1.3 [0c 0q 0f 0s 0p], Shopping.com 1.3 [287c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
