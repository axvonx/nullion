# Scoring: software-failure (Name a software failure)

154 answers (Bit Flip and Works on my machine left out); 46 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 8 (5%) | 8 | 0 |
| npe | 58 (38%) | 58 | 0 |
| leak | 4 (3%) | 4 | 0 |
| race | 1 (1%) | 1 | 0 |
| heisenbug | 83 (54%) | 83 | 0 |

Same tier as today: 154/154 (100%).

## Off-by-one (8)

Y2K bug 5.9 [0c 0q 0f 0s 37p], Boeing 737 MAX 5.0* [0c 0q 0f 0s 320p], Heartbleed 4.9 [0c 168q 0f 0s 226p], Log4Shell 4.8 [0c 9639q 16f 0s 85p], Ariane 5 Flight 501 4.7 [2927c 0q 0f 0s 3p], Healthcare.gov launch failure 4.6 [0c 0q 0f 0s 77p], Mars Climate Orbiter 4.6 [0c 0q 0f 0s 24p], 2024 CrowdStrike incident 4.5 [0c 0q 0f 0s 542p]

## Null pointer exception (58)

HealthCare.gov 4.3 [0c 0q 0f 0s 77p], Shellshock 4.0 [0c 43q 1f 0s 1p], Boeing 737 MAX MCAS 4.0* [4996c 0q 0f 0s 3p], Pentium FDIV bug 4.0* [0c 0q 0f 0s 46p], Spectre 4.0* [0c 79q 1f 0s 0p], Meltdown 4.0* [0c 19q 0f 0s 0p], npm left-pad incident 4.0* [0c 0q 0f 0s 0p], AT&T long-distance network crash of 1990 3.4 [0c 0q 0f 0s 0p], ping of death 3.3 [0c 0q 0f 0s 0p], Dirty COW 3.0 [0c 0q 0f 0s 0p], British Post Office scandal 3.0* [12598c 0q 0f 0s 0p], goto fail bug 3.0* [0c 0q 0f 0s 34p], PrintNightmare 3.0 [0c 0q 0f 0s 2p], Year 2038 problem 3.0* [0c 66q 0f 0s 13p], goto fail 3.0* [0c 0q 0f 0s 34p], Windows 95 49.7 day bug 3.0* [0c 0q 0f 0s 1p], 2018 TSB IT migration failure 3.0 [0c 0q 0f 0s 0p], BlueKeep 2.8 [0c 0q 0f 0s 1p], Zune 30GB leap year bug 2.7 [0c 0q 0f 0s 0p], Knight Capital 2012 trading loss 2.6 [0c 0q 0f 0s 0p], Knight Capital 2.6 [0c 0q 0f 0s 0p], GPS week number rollover 2.6 [0c 0q 0f 0s 6p], Knight Capital Group 2.6 [0c 0q 0f 0s 0p], 2010 McAfee faulty update incident 2.6 [0c 0q 0f 0s 0p], Cover Oregon 2.5 [0c 0q 0f 0s 1p], Dirty Pipe 2.4 [0c 0q 0f 0s 0p], Y2K22 Exchange bug 2.4 [0c 0q 0f 0s 0p], 2012 leap second bug 2.3 [0c 0q 0f 0s 0p], Mars Pathfinder priority inversion 2.3 [0c 0q 0f 0s 0p], Corrupted Blood incident 2.3 [0c 0q 0f 0s 0p], Zerologon 2.3 [0c 0q 0f 0s 0p], Cloudbleed 2.3 [267c 0q 0f 0s 22p], Horizon Post Office scandal 2.3 [0c 0q 0f 0s 0p], Donkey Kong kill screen 2.3 [0c 0q 0f 0s 1p], Windows Metafile vulnerability 2.2 [0c 0q 0f 0s 0p], Stagefright 2.2 [0c 153q 0f 0s 0p], Pentium F00F bug 2.1 [0c 0q 0f 0s 15p], 2009 Sidekick data loss 2.1 [0c 0q 0f 0s 0p], The DAO 2.0 [0c 0q 0f 0s 0p], POODLE 2.0 [0c 0q 0f 0s 0p], Post Office Horizon scandal 2.0 [0c 0q 0f 0s 0p], Therac-25 2.0* [25066c 0q 0f 0s 209p], KRACK 2.0* [0c 0q 1f 0s 0p], Denver International Airport baggage system 2.0* [0c 0q 0f 0s 0p], Mars Polar Lander 2.0* [0c 0q 0f 0s 3p], Patriot missile Dhahran failure 2.0* [0c 0q 0f 0s 0p], Apollo 1202 alarm 2.0* [0c 0q 0f 0s 2p], Dhahran Patriot failure 2.0* [0c 0q 0f 0s 0p], Moth in the machine 2.0* [0c 0q 0f 0s 0p], 2022 Southwest Airlines scheduling meltdown 2.0* [0c 0q 0f 0s 0p], Pac-Man kill screen 2.0* [0c 0q 0f 0s 0p], iPhone 1 January 1970 bug 2.0* [0c 0q 0f 0s 0p], Cloudflare leap second bug 2.0* [0c 0q 0f 0s 0p], Toyota unintended acceleration 2.0* [0c 0q 0f 0s 10p], Red Ring of Death 2.0* [0c 0q 0f 0s 0p], Sudden unintended acceleration 2.0* [0c 0q 0f 0s 0p], Windows Genuine Advantage 2.0* [0c 28q 0f 0s 2p], Excel COVID-19 case loss 2.0* [0c 0q 0f 0s 0p]

## Memory leak (4)

Rowhammer 1.4 [0c 0q 0f 0s 143p], TAURUS 1.0 [0c 172q 1f 0s 0p], Qantas Flight 72 1.0* [10660c 0q 0f 0s 1p], MissingNo. 1.0* [9555c 3q 0f 0s 9p]

## Race condition (1)

2010 Flash Crash 1.0* [0c 0q 0f 0s 25p]

## Heisenbug (83)

Robodebt 1.9 [0c 0q 0f 0s 14p], Mariner 1 1.9 [823c 0q 0f 0s 0p], Vancouver Stock Exchange index rounding error 1.9 [0c 0q 0f 0s 4p], DROWN attack 1.8 [0c 0q 0f 0s 0p], 2012 Microsoft Azure leap day outage 1.8 [0c 0q 0f 0s 0p], London Ambulance Service CAD failure 1.8 [0c 0q 0f 0s 0p], PlayStation 3 leap year bug 1.8 [0c 0q 0f 0s 0p], Schiaparelli Mars lander 1.8 [0c 0q 0f 0s 0p], Mars Global Surveyor 1.7 [0c 0q 0f 0s 2p], Chrysler Comprehensive Compensation System 1.7 [0c 0q 0f 0s 2p], 1983 Soviet nuclear false alarm incident 1.7 [0c 0q 0f 0s 0p], Oko early-warning false alarm 1.7 [0c 0q 0f 0s 0p], Foreshadow 1.7 [0c 0q 0f 0s 7p], Zombieload 1.7 [0c 0q 0f 0s 0p], Intel Cougar Point SATA bug 1.6 [0c 0q 0f 0s 0p], Intel Raptor Lake instability 1.6 [0c 0q 0f 0s 0p], London Ambulance Service CAD system failure 1.6 [0c 0q 0f 0s 0p], Skylake hyperthreading bug 1.5 [0c 0q 0f 0s 0p], USS Yorktown smart ship incident 1.5 [0c 0q 0f 0s 0p], AS 7007 incident 1.4 [0c 0q 0f 0s 1p], 2012 RBS Group IT failure 1.4 [0c 0q 0f 0s 0p], NHS Connecting for Health 1.4 [0c 0q 0f 0s 5p], Ripple20 1.3 [0c 0q 0f 0s 0p], eHealth Ontario 1.3 [0c 0q 0f 0s 0p], Airbus A400M Seville crash 1.2 [0c 0q 0f 0s 0p], Parity multisig wallet freeze 1.2 [0c 0q 0f 0s 0p], e-Borders 1.2 [0c 0q 0f 0s 0p], Boeing Starliner OFT 1.2 [0c 0q 0f 0s 0p], Phobos-Grunt 1.2 [0c 0q 0f 0s 1p], Retbleed 1.2 [0c 0q 0f 0s 5p], AMD Barcelona TLB bug 1.2 [0c 0q 0f 0s 0p], Bitcoin value overflow incident 1.1 [0c 0q 0f 0s 0p], Queensland Health Payroll System 1.1 [0c 0q 0f 0s 1p], 1980 ARPANET collapse 1.0 [0c 0q 0f 0s 0p], Wessex Health Authority 1.0 [0c 0q 0f 0s 0p], Sleipner A platform collapse 1.0 [0c 0q 0f 0s 0p], F-22 International Date Line 1.0 [0c 0q 0f 0s 0p], Ghost glibc vulnerability 1.0* [0c 0q 0f 0s 0p], Far Lands 1.0* [0c 0q 1f 0s 0p], Facebook IPO Nasdaq glitch 1.0* [0c 0q 0f 0s 0p], Phoenix pay system 1.0* [0c 0q 0f 0s 0p], 2018 Hawaii false missile alert 1.0* [0c 0q 0f 0s 0p], Northeast blackout of 2003 1.0* [0c 0q 0f 0s 0p], Debian OpenSSL weak key bug 1.0* [0c 0q 0f 0s 16p], Death of Elaine Herzberg 1.0* [0c 0q 0f 0s 2p], USS Yorktown smart ship failure 1.0* [0c 0q 0f 0s 0p], Spirit rover flash memory anomaly 1.0 [0c 0q 0f 0s 0p], Boeing 787 248-day bug 1.0 [0c 0q 0f 0s 0p], Zenbleed 1.0 [0c 0q 0f 0s 2p], BATS IPO failure 1.0 [0c 0q 0f 0s 0p], Expeditionary Combat Support System 1.0 [0c 0q 0f 0s 0p], Virtual Case File 0.9 [0c 0q 0f 0s 0p], Haswell TSX bug 0.9 [0c 0q 0f 0s 0p], A2LL 0.9 [0c 0q 0f 0s 0p], ROCA vulnerability 0.9 [0c 0q 0f 0s 0p], Bitcoin March 2013 chain fork 0.9 [0c 0q 0f 0s 0p], Novopay 0.9 [0c 0q 0f 0s 1p], Panama radiation therapy overdoses 0.9 [0c 0q 0f 0s 0p], INCIS 0.9 [0c 0q 0f 0s 0p], 2024 Commercial Bank of Ethiopia glitch incident 0.9 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
