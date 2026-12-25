# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: internet service provider, ISP, internet access, broadband.

## isp

254 candidates; 225 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Spectrum | 0 | 105 | 164 | 0.80 | npe | counts | off-by-one | — |
| Optimum | 0 | 13 | 15 | 0.71 | npe | counts | leak | — |
| @Home Network ⚠ counts said npe | 0 | 10 | 10 | 0.63 | race | judge (override) | race | — |
| The World ⚠ counts said npe | 0 | 3 | 44 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| One Communications ⚠ counts said npe | 0 | 12 | 6 | 0.61 | heisenbug | judge (override) | heisenbug | — |
| Starlink | 0 | 2 | 35 | 0.57 | npe | counts | leak | — |
| Wave Broadband ⚠ counts said leak | 0 | 16 | 1 | 0.48 | heisenbug | judge (override) | heisenbug | — |
| The Cloud ⚠ counts said leak | 0 | 1 | 17 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| Comcast | 0 | 2 | 2 | 0.29 | off-by-one | judge | off-by-one | — |
| AT&T | 0 | 2 | 2 | 0.29 | off-by-one | judge | off-by-one | — |
| Ultra Mobile | 0 | 5 | 0 | 0.27 | race | judge | race | — |
| EE | 0 | 0 | 8 | 0.25 | leak | judge | leak | — |
| BT | 0 | 2 | 1 | 0.24 | npe | judge | npe | — |
| The Pipeline | 1 | 0 | 6 | 0.22 | heisenbug | judge | heisenbug | — |
| US Mobile | 0 | 3 | 0 | 0.21 | race | judge | race | — |
| Orange | 0 | 1 | 1 | 0.18 | race | judge | race | — |
| Sure | 0 | 0 | 4 | 0.18 | heisenbug | judge | heisenbug | — |
| Rhythms NetConnections | 0 | 0 | 3 | 0.15 | heisenbug | judge | heisenbug | — |
| Grande Communications | 0 | 0 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| T-Mobile | 0 | 0 | 2 | 0.12 | npe | judge | npe | — |
| Sonic | 0 | 0 | 2 | 0.12 | race | judge | race | — |
| Viasat | 0 | 0 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Delphi | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| NYNEX | 0 | 1 | 0 | 0.11 | race | judge | race | — |
| Trunk Networks | 0 | 1 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| Mediacom | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Midco | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Amazon Leo | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| Internet Solutions | 0 | 0 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Verizon | 0 | 0 | 1 | 0.08 | off-by-one | judge | off-by-one | — |
| Google Fiber | 0 | 0 | 1 | 0.08 | leak | judge | leak | — |
| HughesNet | 0 | 0 | 1 | 0.08 | race | judge | race | — |
| Virgin Media ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TalkTalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Sky UK ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Qwest ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bharti Airtel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Swisscom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Cable One ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wide Open West ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RCN Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Embarq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Speakeasy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Clearwire ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| StarBand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Boost Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mint Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ting Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreedomPop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WorldCom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Verio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UUNET ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Netcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MediaOne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adelphia Communications Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Covad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NorthPoint Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PeoplePC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OmniSky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panix | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| XMission ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telerama ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Texas.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CERFnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ClarkNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Erol's ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SpryNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SNET America ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Etheric Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Towerstream ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starry Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Stealth Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tachus Fiber Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EPB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TDS Telecom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hargray ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comporium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BendBroadband ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Altafiber ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brightspeed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Consolidated Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FairPoint Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hawaiian Telcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gogo Inflight Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Claro ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eastlink ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Qiniq ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bigblu Broadband ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kacific Broadband Satellites ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boingo Wireless ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wayport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MetroFi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yota ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andrews & Arnold ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Be Un Limited ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Easynet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eclipse Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Entanet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hyperoptic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| KCOM Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LineOne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NTL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pipex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Planet Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Poptel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telewest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| UK Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Virgin.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vorboss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WightFibre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zetnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Netvigator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chello ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| World Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ireland On-Line ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BowieNet | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Ya.com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Invitel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telecom Egypt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sahara Net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vianet Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WorldLink Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VTR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ooredoo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Smart Axiata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cellcard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BSNL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MTNL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vodafone Idea ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aircel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hathway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Atria Convergence Technologies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DishnetDSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Excitel Broadband ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Siti Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tikona Infinet Limited ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Reliance Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virgin Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Smile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Warid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Contact Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rocket Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kiwi Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mighty Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BBcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| YooMee ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Friendi Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Renna Mobile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rwandatel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Comium ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GreenN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AOL ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| EarthLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CenturyLink ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| NetZero ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Frontier Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dish Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Prodigy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CompuServe ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Juno ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Demon Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Plusnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Windstream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Helio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MCI Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GTE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PSINet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tele-Communications Inc. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Deltacom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PAETEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Merit Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WiscNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brand X Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ATMNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aeneas Internet and Telephone ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apex Global Internet Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Boston CitiNet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InterCon Systems Corporation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stargate Industries ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SF Net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Southwestern Bell Internet Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NaviSoft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dreamscape Online ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WorldWide Access ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joi Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IAsiaWorks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IBAHN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loop Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fibernet Corp. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CloseCall America ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Emery Telcom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GWI.net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skyriver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Travel Wifi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Click! Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ImOn Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Armstrong Group of Companies ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ace Communication Group ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greenlight Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SkyDSL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tooway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solstar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Connexion by Boeing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MobileStar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xohm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Fon Wireless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Personal Telco ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BigAir ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AirTalk Wireless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Goodspeed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ZAP Sherbrooke ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Orbitel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Digitel Wireless ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vertel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Business-Broadband ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Claranet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Colt Technology Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Freeserve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NDO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| One.Tel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Smallworld Cable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| The Phone Co-op ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Timico ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Unipalm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Utility Warehouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| X-Stream Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XLN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zen Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIX ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TWICS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vicnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XLINK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wilhelm.tel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telecel Ghana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Loxley Pacific ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Speedy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Celtel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DEN Networks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tata Teleservices ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tata Communications ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Telenor India ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MTS India ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Videocon Telecom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wifi Dabba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kerala Fiber Optic Network ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CityFibre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Etisalat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Dialog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hutch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): @Home Network (counts said npe, now race), The World (counts said npe, now heisenbug), Wave Broadband (counts said leak, now heisenbug), The Cloud (counts said leak, now heisenbug), One Communications (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## isp
_Name an internet service provider_

Works on my machine:
- [ ] Demon Internet
- [ ] Juno
- [ ] NetZero
- [ ] Netcom
- [ ] Panix
- [ ] Pipex
- [ ] Virgin Mobile
- [ ] Airtel
- [ ] Etisalat
- [ ] Warid
- [ ] Smile
- [ ] other: 

Bit Flip:
- [ ] BowieNet
- [ ] The Pipeline
- [ ] Connexion by Boeing
- [ ] Freei
- [ ] Ireland On-Line
- [ ] Comium
- [ ] Rwandatel
- [ ] Kiwi Mobile
- [ ] YooMee
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 0 |
| filter | done | 82 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 33 |
| aliases | done | 39 |
| recall | failed | 84 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 19:21 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/isp.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (BowieNet; Panix): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/isp.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 255, pass B kept 136 of 1520 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted; skipped: Virgin Media (its names match 3 different answers); Orange (its names match 2 different answers) |
| head recall | PASS | head 22/27 well-known probe answers playable (81%, bar 80% for claude-sonnet-5-5); all depths 73/128 (57%); 0 Inbox-only, 55 added to the Inbox; misses: Suddenlink, BellSouth, Breezeline, Ziply Fiber, Metronet, Ting Internet, Hotwire Communications, GoNetspeed, Nextlink Internet, Rise Broadband, Bluepeak, MSN ... (design/recall/isp-probe.md) |
| link coverage | PASS | 201/239 answers have an article (201 found now) (84%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 239 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 16 | 16 |
| Race condition | 57 | 57 |
| Heisenbug | 145 | 145 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 78.

Source gaps (report only, adopting a source is the owner's call): 56 listed answers the bank lacks; 17 proposed sources exist (design/source-audit/isp.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: BowieNet**: other: David Bowie launched BowieNet in 1998 as his own dial-up ISP, giving subscribers internet access and bowie.net email addresses.
- **Works on my machine: Panix** (insider): Sysadmins bring it up as the 1996 SYN-flood victim and the target of the 2005 domain hijack, so typing it signals real Internet-history knowledge.

Contenders:

- Bit Flip: The World: first: The World, launched in 1989 by Software Tool & Die, is widely cited as the first commercial ISP to sell dial-up internet access to the public.
- Bit Flip: Connexion by Boeing: cautionary: Boeing launched Connexion in 2004 to sell in-flight broadband over satellite and shut it down in 2006 after too few airlines and passengers signed up.
- Works on my machine: Demon Internet: UK old-timers cite it as the classic early British ISP, known for the Godfrey v Demon libel case, but ordinary UK players would also type it sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## isp
_Name an internet service provider_

Works on my machine:
- [ ] Demon Internet
- [ ] Juno
- [ ] NetZero
- [ ] Netcom
- [ ] Panix
- [ ] Pipex
- [ ] Virgin Mobile
- [ ] Airtel
- [ ] Etisalat
- [ ] Warid
- [ ] Smile
- [ ] other: 

Bit Flip:
- [ ] BowieNet
- [ ] The Pipeline
- [ ] Connexion by Boeing
- [ ] Freei
- [ ] Ireland On-Line
- [ ] Comium
- [ ] Rwandatel
- [ ] Kiwi Mobile
- [ ] YooMee
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 14 |
| harvest | done | 0 |
| filter | done | 82 |
| compare | done | 0 |
| escalate | done | 56 |
| merge | done | 33 |
| aliases | done | 39 |
| recall | done | 32 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:53 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (69): Dish Network, Tele-Communications Inc., PAETEC, One Communications, InterCon Systems Corporation, IBAHN, Fibernet Corp., ZAP Sherbrooke, Digitel Wireless, NDO, Trunk Networks, X-Stream Network, Vicnet, Tata Communications, Suddenlink, BellSouth, Breezeline, Ziply Fiber, Metronet, Ting Internet, Hotwire Communications, GoNetspeed, Nextlink Internet, Rise Broadband, Bluepeak, MSN, Blueyonder, MindSpring, Concentric Network, Metricom, Madasafish, Tiscali, NTT, Telus, Optus, iiNet, Telefónica, KPN, China Telecom, Singtel, Shaw Communications, Gigaclear, Community Fibre, Kabel Deutschland, Fastweb, Rostelecom, SK Broadband, StarHub, Ziggo, Proximus, Skymesh, Xplornet, Google Fi, US Cellular, Cricket Wireless, O2, Three, Digicel, TracFone, NTT Docomo, Safaricom, Nextel, Visible, Telcel, Lightpath, Integra Telecom, XO Communications, tw telecom, Cbeyond.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/isp.md: 0.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 11:53 UTC (Sonnet; its 66 unsure to Opus, which answered 63; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (354): NYNEX, Merit Network, WiscNet, IAsiaWorks, Travel Wifi, Vertel, @nifty, Afrihost, Airalo, Alice, Astound Broadband, Aussie Broadband, B4RN, BIGLOBE, BVU OptiNet, Bahnhof, BeFibre, Burlington Telecom, Cedar Falls Utilities, Club-Internet, Cogeco, Consumer Cellular, Converge ICT, Distributel, Dodo, Exetel, FairlawnGig, Fibertel, Fort Collins Connexion, Free, Greenlight, HKBN, HiNet, IIJ, Infinitum, Init7, Insight Communications, Internode, izzi Telecom, J:COM, LUS Fiber, Lebara, Lit Fibre, Lycamobile, M-net, MWEB, Megacable, NET Serviços, Nayatel, NetCologne, NextLight, OCN, Orcon, OzEmail, Plala, So-net, Superloop, TekSavvy, Telenet, Tello, Totalplay, Trooli, UPC, Unitymedia, UOL, XS4ALL, YouFibre, giffgaff, iPass, toob, 263, 2degrees, AARNet, ARNES, Asahi Net, ATM Mobilis, ATOM Myanmar, Access Communications, Actcom, Advanced Network and Services, Algar Telecom, Amis, Arminco, Asian Vision, Asiatech Data Transmission, Avantel, Axtel, AzQTel, BELNET, BH Telecom, Banglalion, Bayan Telecommunications, Beeline, Bell Aliant, Bezeq, Bouygues Telecom, Bragatel, Brasil Online, Bredbandsbolaget, Broadband for the Rural North, Burgeo Broadcasting System, CIK Telecom, Cable Axion, Cablelink, Caiway, CallPlus, Camtel, Canal Digital, Cariaccess Communications, Casema, Caspian Telecom, Celcom, CelcomDigi, Cell C, Centracom, Chebucto Community Net, China Mobile, China Mobile Tietong, China Netcom, China Telecommunications Corporation, China Unicom, Cityline, Claro Brasil, Com Hem, Cool Ideas, Craig Wireless, Crnogorski Telekom, Cyber Internet Services, Cyberia, DEMOS, DNA, Daisy Group, Dataphone, Delta, Dery Telecom, Dhiraagu, Digi Communications, Digiweb, Djezzy, du, Dutakom Wibawa Putra, EBOX, EDPnet, ETAPA, eWorld, Eastern Communications, EasyCall, Econet Global, EdgeUno, Edzcom, eir, Elisa, Elta Kabel, Embratel, Epifora, Etisalat Egypt, Everus Communications, EzerNet, First Media, Fonus Mobile, freenet AG, French Data Network, GMO Internet, GWI, Get AS, Global Capacity, Global OnLine Japan, Global Village Telecom, Globe Telecom, Glocalnet, Golden Telecom, guifi.net, HT Eronet, Haut Débit Radio Régional, Hellas Online, Herotel, Hot, Hurricane Electric, ICELL Network, ICONZ, IDM, ihug, Infolink, Information To Every One, Intelig Telecom, Internet Group, Internet Initiative Japan, Internex Online, Irish Broadband, Japan Computer Access Network, JARING, Jazz, K Telecom, KPNQwest, KSC Commercial Internet, Kabelnoord, Libya Telecom & Technology, Lightwire Limited, Link3, Look Communications, Lyse AS, M&H Company, M1, MEO, MNSi Telecom, MTN Group, Matrix Business Technologies, MaximaTelecom, Maxis Communications, Mobile TeleSystems, Mobinnet, Mountain Cablevision, Mozcom, MyRepublic, Mytel, NOS, NTT Plala, Nando, National Capital FreeNet, NetSmart, Networx BG, Neuf Cegetel, NextGenTel, Nodo50, Nord Trøndelag Elektrisitetsverk, Northcom Group, Northwestel, Nova, Novus Entertainment, Nowo, OTE Group, Oi, Oleane, Omantel, On Telecoms, One NZ, Ontera, Ooredoo Algeria, OpNet, Open Computer Network, OpenWeb, Optimus Clix, Optimus Comunicações, Oslonett, Otenet, Ozone Wireless, VimpelCom, PLDT, PTCL, Parasat Cable Television, Pars Online, Partner Communications, Persona Communications, Peterstar, PowerTech Information Systems, Project Chapleau, QSC AG, Quik Internet (NZ) Ltd, RELCOM, Raajjé Online, Red Link Communications, Rush Communications Ltd., SFR, SSi Canada, Sabanet, Salamfone, SaskTel, Scarlet, Seaside Communications, Sepanta, Sercomtel, Serious Tubes Networks, Shatel, Simba Telecom, Sky Cable, Slingshot, Smart Communications, Socket, SoftBank, Source Cable, Special Communications Organization, StarText, Start Network, Streamtech, Sunbeach, Sunrise, Syrian Telecom, Syriatel, Síminn, Sýn, TIM Brasil, TIME dotCom, TM Net, TTNET, TV Rey, TVTEL, Tbaytel, TelOne Zimbabwe, Tele2, TeleBarbados, Telecel Zimbabwe, Telecom Argentina, Telecom Personal, Telemach, Telenet Group, Telenor, Telenordia, Telesphere, Telia Company, Telinea, Telkom, Telkom Indonesia, Telkomcel, Telmex, Terra, Timor Telecom, Transworld Associates, Troms Kraft, Tuenti Argentina, Tune Talk, TurkNet, Turkcell, Télébec, Télésonique, Türk Telekom, Türksat, U Mobile, U9 Myanmar, Ucom, Ufone, Uralsvyazinform, Vancouver Community Network, Veon, Vidéotron, ViewQwest, Vivo, Vivodi Telecom, Vodacom, Vox Telecom, Wateen, Wi-tribe, Wind Hellas, WindTre, Wireless Nomad, WorldNet, WorldCall, Xfone, Xplore Inc., Xtra, YTL Communications, Ygnition, YouSee, Zong, Ålcom.
- Folded into an existing answer as an alias (30): Kinetic -> Windstream, Quantum Fiber -> CenturyLink, BT Business and Public Sector -> BT, BT Enterprise -> BT, BT Ireland -> BT, BT Italia -> BT, MSN Dial-up Internet Access -> MSN, Movistar Argentina -> Telefónica, Orange Belgium -> Orange, Orange Group -> Orange, Telefónica Germany -> Telefónica, Telefônica Brasil -> Telefónica, Telekom Deutschland -> Deutsche Telekom, Telus Communications -> Telus, Tessellis -> Tiscali, Virgin Media Ireland -> Virgin Media, Vodafone Iceland -> Vodafone, Vodafone Ireland -> Vodafone, Vodafone Portugal -> Vodafone, Vodafone Turkey -> Vodafone, izzi -> izzi Telecom, Elisa Saunalahti -> Elisa, Sky Cable Corporation -> Sky Cable, Telenor Denmark -> Telenor, Telenor Myanmar -> Telenor, Telenor Pakistan -> Telenor, UPC Netherlands -> UPC, UPC Romania -> UPC, UPC Switzerland -> UPC, Wind Telecomunicazioni -> WindTre.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/isp.md: 26.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
