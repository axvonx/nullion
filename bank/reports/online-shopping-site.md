# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: online shopping, online store, e-commerce, marketplace, retailer.

## online-shopping-site

260 candidates; 224 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Amazon | 0 | 56 | 222 | 0.80 | npe | counts | off-by-one | — |
| Framework ⚠ counts said npe | 0 | 606 | 1651 | 0.80 | race | judge (override) | race | — |
| Target | 0 | 48 | 542 | 0.79 | npe | counts | off-by-one | — |
| Evolution ⚠ counts said npe | 0 | 62 | 131 | 0.76 | heisenbug | judge (override) | heisenbug | — |
| Boxed ⚠ counts said npe | 0 | 14 | 105 | 0.61 | race | judge (override) | race | — |
| eBay ⚠ counts said leak | 0 | 9 | 51 | 0.52 | off-by-one | judge (override) | off-by-one | — |
| Impulse ⚠ counts said leak | 0 | 41 | 6 | 0.51 | heisenbug | judge (override) | heisenbug | — |
| Walmart ⚠ counts said leak | 0 | 4 | 47 | 0.45 | off-by-one | judge (override) | off-by-one | — |
| Wish | 0 | 3 | 25 | 0.38 | leak | counts | npe | — |
| App Store | 0 | 4 | 10 | 0.34 | leak | counts | npe | — |
| Archetyp Market | 0 | 5 | 6 | 0.32 | heisenbug | judge | heisenbug | — |
| Flipkart | 0 | 2 | 13 | 0.30 | race | counts | leak | — |
| Agora | 0 | 3 | 3 | 0.24 | heisenbug | judge | heisenbug | — |
| Mercari | 0 | 1 | 8 | 0.23 | leak | judge | leak | — |
| Rakuten | 0 | 1 | 8 | 0.23 | leak | judge | leak | — |
| Etsy | 0 | 1 | 7 | 0.22 | off-by-one | judge | off-by-one | — |
| Cafe Bazaar | 0 | 3 | 2 | 0.22 | race | judge | race | — |
| Silk Road | 0 | 2 | 2 | 0.19 | leak | judge | leak | — |
| IKEA | 0 | 3 | 1 | 0.19 | npe | judge | npe | — |
| Google Play ⚠ counts said heisenbug | 0 | 0 | 11 | 0.18 | npe | judge (override) | npe | — |
| GameStop | 0 | 0 | 5 | 0.13 | npe | judge | npe | — |
| Future Shop | 0 | 1 | 1 | 0.12 | race | judge | race | — |
| Groupon | 0 | 0 | 4 | 0.12 | npe | judge | npe | — |
| Craigslist | 0 | 0 | 3 | 0.10 | npe | judge | npe | — |
| Chrome Web Store | 0 | 0 | 2 | 0.08 | race | judge | race | — |
| Woot | 0 | 1 | 0 | 0.07 | leak | judge | leak | — |
| Temu | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Home Depot | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Wayfair | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| Gumtree | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Kijiji | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Poshmark | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Petco | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Reverb | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| OfferUp | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Fanatics | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Vinted | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Avito | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Divar | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Itch.io | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| AlphaBay | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Amazon Fresh | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Best Buy ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Newegg ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Costco ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Lowe's ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Zappos ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Dell ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Barnes & Noble ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Sears ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Kmart ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Chewy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mercado Libre ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| The RealReal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sam's Club ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| REI ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| JCPenney ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| L.L.Bean ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lands' End ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Warby Parker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zulily ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| 1-800-Flowers ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microsoft Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Google Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kindle Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bandcamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Wine.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dick's Sporting Goods ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Backcountry.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| B&H Photo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adorama ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Micro Center ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TigerDirect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monoprice ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crutchfield ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sweetwater ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adafruit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SparkFun ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThinkGeek ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jet.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Diapers.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Drugstore.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zazzle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CafePress ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Threadless ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Teespring ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThredUp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Tradesy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fashionphile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Swappa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Letgo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wallapop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quikr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gilt Groupe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fingerhut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Powell's Books ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alibris ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ThriftBooks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Better World Books ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Amazon Appstore ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zenni Optical ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Everlane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ModCloth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nasty Gal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreshDirect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peapod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Uncommon Goods ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Goldbelly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Novica ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Storenvy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Beatport ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Karmaloop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shopbop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yamibuy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Çiçeksepeti ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Yihaodian ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pets.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| eToys.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Webvan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kozmo.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Value America | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Cyberian Outpost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Egghead Software ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ashford.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HomeGrocer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Urbanfetch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Half.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Piperlime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Endless.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hayneedle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HauteLook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moosejaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CD Universe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Macy's ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Kohl's ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nordstrom Rack ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Disney Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Build-A-Bear Workshop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Toys "R" Us ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| KB Toys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FAO Schwarz ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Lakeshore Learning Materials ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Oriental Trading Company ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Entertainment Earth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kidrobot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Shoes.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bonobos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vitacost ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OLX ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Leboncoin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Kleinanzeigen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sahibinden ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Njuškalo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KupujemProdajem ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bikroy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ikman.lk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Preloved ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Listia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Linio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Momo.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pinkoi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Poizon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Veepee ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BrickLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TCGplayer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bring a Trailer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CGTrader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Carsome ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kavak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Allbiz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OpenBazaar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Instashop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wristcheck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PlayStation Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Xbox Games Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Galaxy Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Huawei AppGallery ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| IndieGala ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aptoide ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Meta Horizon Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TapTap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GetJar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Handango ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BlackBerry World ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windows Marketplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RuStore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boo.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CDNow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Books-A-Million ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chemdex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VerticalNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DrinkExchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Music Boulevard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virgin Digital ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amie Street ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lockerz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Backpage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Krrb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atlantis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Black Market Reloaded ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dream Market ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hansa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hydra Market ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Russian Anonymous Marketplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sheep Marketplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TheRealDeal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Utopia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| White House Market ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Shutterfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| J.Crew ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bass Pro Shops ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| System76 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TeePublic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Thrive Market ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Garden.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NetMarket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZipZoomfly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fancy.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wanelo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bodybuilding.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Montgomery Ward ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Circuit City ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CompUSA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Fry's Electronics ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ProFlowers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Whatnot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blue Nile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Drizly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gopuff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UBid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QuiBids ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DealDash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GunBroker.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vroom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Teachers Pay Teachers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Creative Market ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brandless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eyebuydirect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dermstore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lillian Vernon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Funagain Games ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| eBags.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Magazines.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DVDEmpire.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Meijer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ekhanei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AyosDito ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 88DB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PakWheels ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xometry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Windows Phone Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ovi Store ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TJ Maxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Big Lots ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BJ's Wholesale Club ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iBazar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cydia ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Intel AppUp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CyberRebate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| 123 Importados ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): eBay (counts said leak, now off-by-one), Walmart (counts said leak, now off-by-one), Boxed (counts said npe, now race), Google Play (counts said heisenbug, now npe), Evolution (counts said npe, now heisenbug), Framework (counts said npe, now race), Impulse (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## online-shopping-site
_Name an online shopping site_

Works on my machine:
- [ ] Pets.com
- [ ] Webvan
- [ ] Zappos
- [ ] Kozmo.com
- [ ] eToys
- [ ] Boo.com
- [ ] Silk Road
- [ ] other: 

Bit Flip:
- [ ] Cyberian Outpost
- [ ] Kozmo.com
- [ ] Value America
- [ ] Urbanfetch
- [ ] Yihaodian
- [ ] Hayneedle
- [ ] OpenBazaar
- [ ] Endless.com
- [ ] The Farmer's Market
- [ ] Krrb
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 29 |
| aliases | done | 82 |
| recall | failed | 95 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## online-shopping-site
_Name an online shopping site_

Works on my machine:
- [ ] Pets.com
- [ ] Webvan
- [ ] Zappos
- [ ] Kozmo.com
- [ ] eToys
- [ ] Boo.com
- [ ] Silk Road
- [ ] other: 

Bit Flip:
- [ ] Cyberian Outpost
- [ ] Kozmo.com
- [ ] Value America
- [ ] Urbanfetch
- [ ] Yihaodian
- [ ] Hayneedle
- [ ] OpenBazaar
- [ ] Endless.com
- [ ] The Farmer's Market
- [ ] Krrb
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 29 |
| aliases | done | 82 |
| recall | failed | 6 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:51 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 269 -> 269 (0 added). Scope: existing.
- Head recall (probe of 65): 45 -> 45 playable. Still missed (no source names them; add by hand if they belong): Overstock, Zalando, Coupang, Tmall, Allegro, Takealot, Ozon, Pinduoduo, Digi-Key, Mouser, Marktplaats, Depop, Trade Me, IndiaMART, Global Sources, DHgate, Made-in-China, GOG, Humble Store, Nintendo eShop.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none; scope Main sources written: Defunct websites, Online retailers of the United States, Discount stores of the United States, Online marketplaces of the United States, Superstores in the United States.
- Cost: 1 calls, 6,032 tokens in, 10,141 out; 39 s wall (memory 38s, sources 1s).

### Added, by tier

## online-shopping-site
_Name an online shopping site_

Works on my machine:
- [ ] Pets.com
- [ ] Webvan
- [ ] Zappos
- [ ] Kozmo.com
- [ ] eToys
- [ ] Boo.com
- [ ] Silk Road
- [ ] other: 

Bit Flip:
- [ ] Cyberian Outpost
- [ ] Kozmo.com
- [ ] Value America
- [ ] Urbanfetch
- [ ] Yihaodian
- [ ] Hayneedle
- [ ] OpenBazaar
- [ ] Endless.com
- [ ] The Farmer's Market
- [ ] Krrb
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 29 |
| aliases | done | 82 |
| recall | failed | 108 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## online-shopping-site
_Name an online shopping site_

Works on my machine:
- [ ] Pets.com
- [ ] Webvan
- [ ] Zappos
- [ ] Kozmo.com
- [ ] eToys
- [ ] Boo.com
- [ ] Silk Road
- [ ] other: 

Bit Flip:
- [ ] Cyberian Outpost
- [ ] Kozmo.com
- [ ] Value America
- [ ] Urbanfetch
- [ ] Yihaodian
- [ ] Hayneedle
- [ ] OpenBazaar
- [ ] Endless.com
- [ ] The Farmer's Market
- [ ] Krrb
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 29 |
| aliases | done | 82 |
| recall | failed | 25 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (105): Depop, Discogs, Bonanza, Coupang, Zalando, Shopee, Tmall, Lazada, Tokopedia, Allegro, Tesco, Argos, Menards, John Lewis, Digi-Key, Mouser, ASOS, McMaster-Carr, Grainger, Farnell, Marktplaats, Trade Me, IndiaMART, DHgate, Global Sources, Made-in-China.com, 1688.com, GOG, Humble Bundle, Nintendo eShop, Desura, Fogdog, Redbubble, StockX, Grailed, Society6, Pinduoduo, Otto, Jumia, Trendyol, Myntra, Snapdeal, Ozon, Wildberries, Cdiscount, Bol.com, Takealot, Meesho, Noon, Staples, Office Depot, Sephora, Newark, RS Components, Banggood, Allied Electronics, Shpock, Carousell, Milanuncios, TradeIndia, Faire, EC21, iTunes Store, Battle.net, Ubisoft Connect, Direct2Drive, Mothernature.com, Fab.com, Streamline.com, Living.com, Artspace, Artsy, Autotrader.com, Beezid, Carvana, Catawiki, Coolblue, DoneDeal, Farfetch, Farmigo, Freeads.co.uk, Gmarket, Geebo, Gumroad, Hepsiburada, Houzz, Huuto.net, IndieBox, Liquidity Services, MadBid, Oodle, Polyvore, Raise, Shift Technologies, Shoptiques, Soko Glam, Stitch Fix, Suning.com, Swoopo, Grommet, Tradera, Tradus, VarageSale, Yandex Market, Yardsellr.
- Folded into an existing answer as an alias (1): Amazon Business -> Amazon.
- Rejected to design/inbox-rejected/online-shopping-site.md: 6.
- Left for you in the Inbox: 20 (20 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:58 UTC (Sonnet; precision check 8/10, second sample 6/9; flagged (stayed in the Inbox): CarGurus (CarGurus is an automotive listings and price-comparison site; it connects buyers with dealers and isn't mainly a goods store. Listed in the marketplaces category, but the comparison/lead-gen model puts it out of scope.); Commerce One (Commerce One was B2B e-commerce software, not a shop or marketplace operator itself; it's out of scope as software, though listed in the dot-com bubble article.); Walgreens (Primarily a pharmacy chain; no source line, memory only. Walgreens.com exists but the brand is chiefly an in-person chain, so not accepted as a shopping site.); StubHub (A ticket resale marketplace. The scope excludes pure ticketing services with no goods for sale.); Cars.com (Listed in the Online marketplaces of the US category. It is a car-listing classifieds site, which the scope accepts as classifieds, so it counts. Leak tier fits.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/online-shopping-site.md: 1.
- Left for you in the Inbox: 34 (34 unsure, 0 titles to name, 0 clash with a tiered name).

## online-shopping-site
_Name an online shopping site_

Works on my machine:
- [ ] Pets.com
- [ ] Webvan
- [ ] Zappos
- [ ] Kozmo.com
- [ ] eToys
- [ ] Boo.com
- [ ] Silk Road
- [ ] other: 

Bit Flip:
- [ ] Cyberian Outpost
- [ ] Kozmo.com
- [ ] Value America
- [ ] Urbanfetch
- [ ] Yihaodian
- [ ] Hayneedle
- [ ] OpenBazaar
- [ ] Endless.com
- [ ] The Farmer's Market
- [ ] Krrb
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 29 |
| aliases | done | 57 |
| recall | done | 15 |
| links | done | 0 |
| precision | done | 26 |
| search | done | 2 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 14/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/online-shopping-site.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: Value America passes, but its story is a fairly generic dot-com cash-burn. Half.com's renaming of Halfway, Oregon is a more distinctive oddity and may be the better Bit Flip, so the owner should decide whether to keep Value America or switch.
- Bit Flip / Works on my machine are PRELIMINARY (Value America; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 262, pass B kept 270 of 3130 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 48/50 well-known probe answers playable (96%, bar 80% for claude-sonnet-5-5); all depths 156/160 (98%); 4 Inbox-only, 0 added to the Inbox; misses: Walgreens, CVS, Subito, Origin (design/recall/online-shopping-site-probe.md) |
| link coverage | PASS | 237/378 answers have an article (0 found now) (63%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 14/20 with acceptable tier |
| answer count | PASS | 378 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 49 | 49 |
| Memory leak | 35 | 35 |
| Race condition | 61 | 61 |
| Heisenbug | 230 | 230 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 20.

Source gaps (report only, adopting a source is the owner's call): 5 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/online-shopping-site.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Value America**: cautionary: Backed by Paul Allen and Fred Smith, it sold goods at or below cost and went bankrupt in August 2000, about 16 months after its April 1999 IPO.
- **Works on my machine: none**: Every plausible show-off pick is either a textbook answer (Pets.com, Webvan, Boo.com, eToys, Zappos) or too widely known to signal anything (Silk Road, Kozmo.com), so none passes all three tests.

Contenders:

- Bit Flip: Half.com: oddity: In 2000 the town of Halfway, Oregon agreed to rename itself 'Half.com, Oregon' for a year in exchange for payment and computers, the first town to rename itself after a dot-com.
- Bit Flip: CyberRebate: oddity: CyberRebate sold goods at inflated full prices with promised 100% rebates, then filed for bankruptcy in 2001 leaving many rebates unpaid.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## online-shopping-site
_Name an online shopping site_

Works on my machine:
- [ ] Pets.com
- [ ] Webvan
- [ ] Zappos
- [ ] Kozmo.com
- [ ] eToys
- [ ] Boo.com
- [ ] Silk Road
- [ ] other: 

Bit Flip:
- [ ] Cyberian Outpost
- [ ] Kozmo.com
- [ ] Value America
- [ ] Urbanfetch
- [ ] Yihaodian
- [ ] Hayneedle
- [ ] OpenBazaar
- [ ] Endless.com
- [ ] The Farmer's Market
- [ ] Krrb
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 19 |
| harvest | done | 0 |
| filter | done | 49 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 29 |
| aliases | done | 57 |
| recall | done | 45 |
| links | done | 1 |
| precision | done | 0 |
| search | done | 6 |
| report | running |  |
