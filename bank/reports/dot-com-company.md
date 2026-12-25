# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: internet, online, website, web site, dot-com, company.

## dot-com-company

377 candidates; 284 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Google | 6 | 146 | 1396 | 1.00 | off-by-one | counts | off-by-one | — |
| Seek ⚠ counts said off-by-one | 2 | 448 | 1554 | 0.96 | race | judge (override) | race | — |
| Amazon | 1 | 61 | 491 | 0.84 | npe | counts | off-by-one | — |
| Simpli ⚠ counts said npe | 5 | 8 | 578 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| Seamless ⚠ counts said npe | 0 | 94 | 480 | 0.78 | race | judge (override) | race | — |
| Excite | 0 | 45 | 346 | 0.70 | npe | counts | leak | — |
| Olé ⚠ counts said npe | 1 | 16 | 46 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| Encompass ⚠ counts said leak | 0 | 5 | 658 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| Times Internet ⚠ counts said leak | 0 | 55 | 25 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| PayPal ⚠ counts said leak | 0 | 9 | 265 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| eBay ⚠ counts said leak | 0 | 29 | 47 | 0.54 | off-by-one | judge (override) | off-by-one | — |
| Yahoo ⚠ counts said leak | 0 | 14 | 99 | 0.52 | off-by-one | judge (override) | off-by-one | — |
| Alibaba | 0 | 9 | 127 | 0.50 | leak | counts | npe | — |
| eHealthInsurance | 0 | 47 | 12 | 0.50 | leak | counts | race | — |
| Baidu | 0 | 12 | 71 | 0.49 | leak | counts | npe | — |
| Tencent | 0 | 9 | 91 | 0.48 | leak | counts | npe | — |
| Sina | 0 | 14 | 42 | 0.47 | leak | counts | leak | — |
| Vignette | 0 | 13 | 33 | 0.45 | leak | counts | race | — |
| Pyra Labs | 0 | 19 | 19 | 0.45 | leak | counts | leak | — |
| T-Online | 3 | 3 | 6 | 0.44 | leak | judge | leak | — |
| Excite@Home | 0 | 10 | 31 | 0.42 | leak | counts | race | — |
| Tripadvisor | 0 | 8 | 23 | 0.39 | leak | counts | npe | — |
| Commerce One | 0 | 12 | 7 | 0.35 | leak | counts | race | — |
| LiveJournal | 1 | 2 | 10 | 0.34 | leak | counts | leak | — |
| JD.com | 0 | 3 | 29 | 0.33 | leak | counts | leak | — |
| AOL | 0 | 7 | 8 | 0.32 | off-by-one | judge | off-by-one | — |
| Libero | 0 | 0 | 123 | 0.30 | race | counts | heisenbug | — |
| Booking.com ⚠ counts said race | 0 | 3 | 15 | 0.29 | npe | judge (override) | npe | — |
| Monster.com | 0 | 4 | 9 | 0.28 | npe | judge | npe | — |
| Open Market | 0 | 6 | 5 | 0.28 | race | judge | race | — |
| Craigslist | 0 | 4 | 8 | 0.28 | npe | judge | npe | — |
| Akamai | 0 | 3 | 9 | 0.26 | npe | judge | npe | — |
| Fast Search & Transfer | 0 | 3 | 9 | 0.26 | race | judge | race | — |
| Netscape | 0 | 8 | 1 | 0.24 | npe | judge | npe | — |
| IGE | 0 | 1 | 16 | 0.24 | race | counts | heisenbug | — |
| Adtech | 0 | 3 | 5 | 0.23 | heisenbug | judge | heisenbug | — |
| Expedia ⚠ counts said race | 0 | 1 | 15 | 0.23 | npe | judge (override) | npe | — |
| Ciao | 0 | 3 | 4 | 0.22 | heisenbug | judge | heisenbug | — |
| Salon | 0 | 5 | 1 | 0.20 | leak | judge | leak | — |
| AltaVista | 0 | 3 | 2 | 0.19 | npe | judge | npe | — |
| SAPO | 0 | 3 | 2 | 0.19 | heisenbug | judge | heisenbug | — |
| Classmates.com | 0 | 1 | 6 | 0.18 | leak | judge | leak | — |
| Divine | 0 | 1 | 5 | 0.17 | heisenbug | judge | heisenbug | — |
| DeviantArt | 0 | 3 | 1 | 0.16 | npe | judge | npe | — |
| Yandex ⚠ counts said heisenbug | 0 | 0 | 13 | 0.16 | npe | judge (override) | npe | — |
| ClassicGames.com | 0 | 0 | 13 | 0.16 | heisenbug | counts | heisenbug | — |
| Rakuten | 0 | 1 | 4 | 0.16 | npe | judge | npe | — |
| Tripod | 0 | 1 | 4 | 0.16 | leak | judge | leak | — |
| Audible ⚠ counts said heisenbug | 0 | 0 | 10 | 0.15 | npe | judge (override) | npe | — |
| Naver | 0 | 0 | 9 | 0.14 | leak | judge | leak | — |
| ASOS | 0 | 0 | 8 | 0.14 | npe | judge | npe | — |
| Cyworld | 0 | 3 | 0 | 0.12 | race | judge | race | — |
| CareerBuilder | 0 | 0 | 6 | 0.12 | leak | judge | leak | — |
| Prodigy | 0 | 0 | 5 | 0.11 | leak | judge | leak | — |
| Fanatics | 0 | 1 | 1 | 0.10 | race | judge | race | — |
| Biblio.com | 1 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Alexa Internet | 0 | 0 | 4 | 0.10 | leak | judge | leak | — |
| Overture | 0 | 0 | 4 | 0.10 | race | judge | race | — |
| Overstock.com | 0 | 0 | 4 | 0.10 | leak | judge | leak | — |
| Scour | 0 | 0 | 3 | 0.09 | heisenbug | judge | heisenbug | — |
| DoubleClick | 0 | 0 | 3 | 0.09 | leak | judge | leak | — |
| Go.com | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| Gumtree | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| NexTag | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| OpenTable | 0 | 0 | 2 | 0.07 | leak | judge | leak | — |
| Seznam.cz | 0 | 0 | 2 | 0.07 | race | judge | race | — |
| Napster | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| Lycos | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| Digital Insight | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Infoseek | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| eMusic | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Snapfish | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Dangdang | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Kimo | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| RightNow Technologies | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Kelkoo | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Sulake | 0 | 1 | 0 | 0.06 | leak | judge | leak | — |
| Mixi | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Online Anywhere | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| MouthShut.com | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Open Diary | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| GeoCities | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| Priceline | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| Websense | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| MarketWatch | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Guru.com | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Orbitz | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| ProFlowers | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Zappos | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| MercadoLibre | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Threadless | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Empas | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Onet.pl | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Rediff.com | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| SiOL | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| So-net | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Shazam | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| E-Trade | 0 | 0 | 1 | 0.04 | npe | judge | npe | — |
| Verisign | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Check Point | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| Ixquick | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Experts Exchange | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| EarthLink | 0 | 0 | 1 | 0.04 | leak | judge | leak | — |
| PointCast | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Linden Lab | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Pets.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Webvan ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| eToys ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ask Jeeves ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Kozmo.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Broadcast.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Internet Capital Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AllAdvantage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beenz.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boo.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CDNow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chemdex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ChickClick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Computer.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CyberRebate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyberian Outpost ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eDreams ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eGain ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Epidemic Marketing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Flooz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Freei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| govWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gurl.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Healtheon ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Inktomi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Internet America ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kibu.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LookSmart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MyLackey.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Net2Phone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pseudo.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Register.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| The Romp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| theGlobe.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TheStreet.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tradex Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USinternetworking ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UrbanFetch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VerticalNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Xoom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 1-800-Flowers ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Aeroxchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alibris ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joyo.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Angie's List ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Artistdirect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ashford.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Autotrader.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Backcountry.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BikeBandit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blue Nile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bodybuilding.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BookFinder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BuyCostumes.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CD Universe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CafePress ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cars.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ClickBank ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fatbrain.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DVD Empire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dermstore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Drugstore.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eBags ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GSI Commerce ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eCOST.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Entertainment Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FatWallet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fictionwise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FreshDirect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Freshpair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GarageBand.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Geebo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Half.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Headsets.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HerRoom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ServiceMagic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HomeGrocer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InPhonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Insound ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LegalMatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LendingTree ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Liquidity Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MFG.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MP3.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Magazines.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MarketAxess ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MovieTickets.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Musicmatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Newegg ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Novica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpticsPlanet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peapod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PetMed Express ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rent.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ritmoteca.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ruby Lane ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sheet Music Plus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shutterfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Slickdeals ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SparkNotes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Streamwaves ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| StubHub ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TIAS.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ThinkGeek ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tradeweb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Travelzoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trymedia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rent A Coder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Value America ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vrbo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Waiter.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wine.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| YachtWorld ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zazzle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ZipZoomfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AbeBooks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bol.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GameHouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iStock ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lik Sang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Neelwafurat.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ocado ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Pharmacy2U ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SPUD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trainline ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| IndiaMART ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Indiaplaza ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Naukri.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sulekha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YesAsia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blacksocks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Girlshop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shoes.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shopbop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| T-Shirt Hell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yoox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AskMen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aufeminin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CiaoWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| El Rincón del Vago ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FindLaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hao123 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HardwareZone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Interia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jippii ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jubii ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Krstarica ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mirabilis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nullsoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quepasa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quigo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rambler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sanook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Search.ch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Silicon Investor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Singingfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spray Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Timway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virgilio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walla! ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wirtualna Polska ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yupi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Business.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CV-Library ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Direct Hit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Exalead ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GlobalSpec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Groxis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iWon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| InfoSpace ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jobindex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JobStreet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kartoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Maktoob ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Picsearch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Q-go ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Teoma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vivisimo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Whitepages ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WiseNut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZoomInfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Authorize.Net ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BidPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BillDesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Creditcall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CyberCash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CyberSource ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Digital River ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eWay ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wirecard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MapQuest ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| AboveNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yahoo Japan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| HotJobs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Realtor.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Rightmove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Idealo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MySimon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PriceGrabber ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PriceRunner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shopping.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shopzilla ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Copernic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gigablast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Deja News ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mamma.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BlackPlanet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Care2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fark ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fotki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HR.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Newgrounds ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Four11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sportasy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Viaweb ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Webcal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yoyodyne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Arthas.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VivaSmart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eGroups ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sold.com.au ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LAUNCH Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 3721 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dialpad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rivals.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pixelon | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Digital Entertainment Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MotherNature.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DrinkExchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| barnesandnoble.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boats.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dusty Groove ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Global Electronic Music Marketplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoAntiques ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HitQuarters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karmaloop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Buy.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sittercity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uncommon Goods ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AtomicPark.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BBQGuys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bare Necessities ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BirthdayExpress.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Custom Ink ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fred Flare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Funagain Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yellowpages.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Musinsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Net-a-Porter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Geizhals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skyscanner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WorldPay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mail.ru ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| OpenText ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Esmas.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LongIsland.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Seneweb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UrduPoint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bayt.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Etraveli Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JobTiger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netbot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Webhelp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OFX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Justdial ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Healthline ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TeRespondo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wretch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RateItAll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MyQuest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): eBay (counts said leak, now off-by-one), Yahoo (counts said leak, now off-by-one), Audible (counts said heisenbug, now npe), Times Internet (counts said leak, now heisenbug), Yandex (counts said heisenbug, now npe), Seek (counts said off-by-one, now race), PayPal (counts said leak, now off-by-one), Expedia (counts said race, now npe), Booking.com (counts said race, now npe), Seamless (counts said npe, now race), Olé (counts said npe, now heisenbug), Simpli (counts said npe, now heisenbug), Encompass (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## dot-com-company
_Name an internet company from the late-1990s dot-com bubble (founded or IPO'd 1995-2001), whether it crashed or survived_

Works on my machine:
- [ ] Webvan
- [ ] Kozmo.com
- [ ] Boo.com
- [ ] GeoCities
- [ ] AltaVista
- [ ] Flooz
- [ ] Ask Jeeves
- [ ] other: 

Bit Flip:
- [ ] govWorks
- [ ] Pixelon
- [ ] MyLackey.com
- [ ] Flooz
- [ ] Beenz.com
- [ ] Blacksocks
- [ ] Mirabilis
- [ ] Jubii
- [ ] Yoyodyne
- [ ] Viaweb
- [ ] Cyberian Outpost
- [ ] theGlobe.com
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 64 |
| harvest | done | 1 |
| filter | done | 167 |
| compare | done | 0 |
| escalate | done | 61 |
| merge | done | 33 |
| aliases | done | 63 |
| recall | failed | 46 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## dot-com-company
_Name an internet company from the late-1990s dot-com bubble (founded or IPO'd 1995-2001), whether it crashed or survived_

Works on my machine:
- [ ] Webvan
- [ ] Kozmo.com
- [ ] Boo.com
- [ ] GeoCities
- [ ] AltaVista
- [ ] Flooz
- [ ] Ask Jeeves
- [ ] other: 

Bit Flip:
- [ ] govWorks
- [ ] Pixelon
- [ ] MyLackey.com
- [ ] Flooz
- [ ] Beenz.com
- [ ] Blacksocks
- [ ] Mirabilis
- [ ] Jubii
- [ ] Yoyodyne
- [ ] Viaweb
- [ ] Cyberian Outpost
- [ ] theGlobe.com
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 64 |
| harvest | done | 1 |
| filter | done | 167 |
| compare | done | 0 |
| escalate | done | 61 |
| merge | done | 33 |
| aliases | done | 63 |
| recall | failed | 35 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## dot-com-company
_Name an internet company from the late-1990s dot-com bubble (founded or IPO'd 1995-2001), whether it crashed or survived_

Works on my machine:
- [ ] Webvan
- [ ] Kozmo.com
- [ ] Boo.com
- [ ] GeoCities
- [ ] AltaVista
- [ ] Flooz
- [ ] Ask Jeeves
- [ ] other: 

Bit Flip:
- [ ] govWorks
- [ ] Pixelon
- [ ] MyLackey.com
- [ ] Flooz
- [ ] Beenz.com
- [ ] Blacksocks
- [ ] Mirabilis
- [ ] Jubii
- [ ] Yoyodyne
- [ ] Viaweb
- [ ] Cyberian Outpost
- [ ] theGlobe.com
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 64 |
| harvest | done | 1 |
| filter | done | 167 |
| compare | done | 0 |
| escalate | done | 61 |
| merge | done | 33 |
| aliases | done | 63 |
| recall | failed | 12 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 12:12 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (57): Garden.com, Fogdog, Furniture.com, Living.com, Pop.com, Bluefly, PlanetRx, Onsale, Beyond.com, Streamline.com, ShopLink, NetGrocer, EthnicGrocer.com, Northern Light, About.com, Snap.com, Angelfire, SixDegrees.com, iVillage, FortuneCity, Bolt.com, Talk City, Women.com, Juno Online Services, NetZero, Friends Reunited, Rackspace, Exodus Communications, Travelocity, Ariba, CarsDirect, Autobytel, FreeMarkets, NetBank, Bidz.com, uBid, Mortgage.com, CNET, Drudge Report, AtomFilms, Icebox.com, iFilm, Shockwave.com, Quokka Sports, The Knot, Network Solutions, Razorfish, Scient, Viant, marchFIRST, USWeb, Digital Island, PSINet, UUNET, BroadVision, Intraware, Tucows.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/dot-com-company.md: 8.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

16/20 sampled answers are members (80%); 16/20 also have an acceptable tier. Not members: Q-go (Q-go is a Spanish search/customer-service software firm founded around 2000, but it is enterprise search software, not clearly a dot-com bubble internet company; unsure it fits.), OFX (OFX (OzForex) was founded in 1998 in Australia but is a currency-transfer business, and the source line is only a disambiguation; its IPO was in 2013, so it is a weak fit.), Musinsa (Korean fashion retailer that started as an online community in 2001 but only became a store later, which does not give a clear fit with the window.), Cyworld (Cyworld was founded in 1999 in South Korea as a social network, so it technically fits the window, but it is mostly a product rather than a clear bubble company.).

## Precision sample

18/20 sampled answers are members (90%); 18/20 also have an acceptable tier. Not members: Sportasy (Sportasy was a Yahoo acquisition (fantasy sports software, 1999-ish), an obscure startup; Yahoo list names it. Borderline, but it was a small fantasy sports company founded in the window; acceptable as an internet business.), Check Point (Check Point is a network security firm (firewalls); IPO'd 1996 but it is networking/security hardware-software, not an internet-business dot-com in the scope sense.).

## Pipeline report

Generated 2026-12-25 12:32 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/dot-com-company.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 1 aliases claimed by two candidates were kept on one only: Excite@Home (of Excite, kept by Excite@Home)
- Bit Flip / Works on my machine are PRELIMINARY (Pixelon; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 455, pass B kept 420 of 3577 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted; skipped: Excite (its names match 2 different answers); Infoseek (its names match 2 different answers) |
| head recall | PASS | head 46/53 well-known probe answers playable (87%, bar 80% for claude-sonnet-5-5); all depths 140/141 (99%); 0 Inbox-only, 1 added to the Inbox; misses: Pizza.com, Dogpile, Webvan Group, NetSol Technologies, Mp3.com Inc (design/recall/dot-com-company-probe.md) |
| link coverage | PASS | 191/442 answers have an article (191 found now) (43%); score.py looks up the rest itself |
| precision | PASS | first sample 80%: 4 flagged moved to the Inbox (Q-go, OFX, Musinsa, Cyworld); 18/20 sampled answers are members (90%), 18/20 with acceptable tier |
| answer count | PASS | 438 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | online-shopping-site: 72/438 (16%) already score there, e.g. ebay, pets.com, amazon, webvan, rakuten; search-engine: 52/438 (12%) already score there, e.g. yahoo, google, ask jeeves, lycos, excite |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 29 | 29 |
| Memory leak | 79 | 79 |
| Race condition | 137 | 137 |
| Heisenbug | 186 | 186 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 7.

Source gaps (report only, adopting a source is the owner's call): 18 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/dot-com-company.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Pixelon**: cautionary: Pixelon blew about $16 million on its 1999 iBash concert party, and its founder was revealed to be fugitive con man David Kim Stanley.
- **Works on my machine: none**: The famous flops and old portals such as Webvan, Kozmo.com, Boo.com, GeoCities and AltaVista are sincere, ordinary answers, and no other name has a strong enough reputation as the show-off move.

Contenders:

- Bit Flip: govWorks: other: govWorks' rise and collapse was filmed for the 2001 documentary Startup.com by Jehane Noujaim and Chris Hegedus.
- Bit Flip: Flooz: cautionary: Flooz, an online currency advertised by Whoopi Goldberg, collapsed in 2001 after the FBI told it that a credit-card fraud ring was using stolen cards to buy Flooz.
- Works on my machine: Viaweb: A Hacker News regular might type it to signal knowing Paul Graham's Lisp-written store builder that became Yahoo! Store, though some would name it simply as a fact they know.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## dot-com-company
_Name an internet company from the late-1990s dot-com bubble (founded or IPO'd 1995-2001), whether it crashed or survived_

Works on my machine:
- [ ] Webvan
- [ ] Kozmo.com
- [ ] Boo.com
- [ ] GeoCities
- [ ] AltaVista
- [ ] Flooz
- [ ] Ask Jeeves
- [ ] other: 

Bit Flip:
- [ ] govWorks
- [ ] Pixelon
- [ ] MyLackey.com
- [ ] Flooz
- [ ] Beenz.com
- [ ] Blacksocks
- [ ] Mirabilis
- [ ] Jubii
- [ ] Yoyodyne
- [ ] Viaweb
- [ ] Cyberian Outpost
- [ ] theGlobe.com
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 64 |
| harvest | done | 1 |
| filter | done | 167 |
| compare | done | 0 |
| escalate | done | 61 |
| merge | done | 33 |
| aliases | done | 51 |
| recall | done | 26 |
| links | done | 1 |
| precision | done | 20 |
| search | done | 1 |
| report | running |  |
