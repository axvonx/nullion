# Scoring: software-license (Name a software license)

500 answers (Bit Flip and Works on my machine left out); 24 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (1%) | 3 | 0 |
| npe | 23 (5%) | 23 | 0 |
| leak | 33 (7%) | 32 | 0 |
| race | 25 (5%) | 19 | 0 |
| heisenbug | 416 (83%) | 423 | 0 |

Same tier as today: 493/500 (99%).

## Off-by-one (3)

GPL 5.6 [16392c 0q 0f 0s 489p], MIT 5.5 [0c 0q 0f 0s 1697p], Apache License 4.6 [6515c 0q 49f 0s 1072p]

## Null pointer exception (23)

BSD 4.0 [0c 0q 0f 0s 145p], LGPL 4.0* [3975c 62q 0f 0s 439p], BSD 3-Clause 3.0 [0c 0q 0f 0s 37p], CC BY 3.0* [0c 0q 0f 0s 364p], CC BY-SA 3.0* [0c 0q 0f 0s 117p], AGPL 2.9 [4808c 0q 0f 0s 1411p], CC0 2.7 [0c 0q 0f 0s 8p], CC BY-NC 2.6 [0c 0q 0f 0s 128p], GFDL 2.5 [4001c 0q 0f 0s 17p], BSD 2-Clause 2.5 [0c 0q 0f 0s 15p], CC BY-NC-ND 2.5 [0c 0q 0f 0s 29p], Beerware 2.5 [0c 0q 0f 0s 11p], CC BY-NC-SA 2.4 [0c 0q 0f 0s 55p], Creative Commons Attribution 4.0 International 2.4 [0c 0q 0f 0s 81p], OpenSSL License 2.2 [0c 19787q 63f 0s 2p], Vim License 2.2 [0c 0q 0f 0s 0p], PostgreSQL License 2.2 [0c 178880q 54f 0s 12p], MPL 2.1 [2038c 0q 0f 0s 30p], BSD 3-Clause Clear License 2.1 [0c 0q 0f 0s 1p], zlib 2.1 [959c 2394q 56f 0s 4p], Eclipse Public License 2.1 [562c 0q 0f 0s 0p], ImageMagick 1.2 [0c 10227q 58f 17961s 0p]^, InnoSetup 1.1 [888c 4859q 5f 5788s 6p]^

## Memory leak (33)

Server Side Public License 1.6 [1057c 0q 0f 0s 113p], UnRAR 1.5 [0c 118q 45f 0s 0p], JSON 1.2 [0c 361184q 5f 0s 5p], gnuplot 1.2 [0c 6991q 51f 0s 0p], WordNet 1.1 [1420c 935q 27f 0s 0p], NUnit 1.1 [93c 7488q 9f 0s 0p], Intel 1.1 [0c 4385q 0f 0s 0p], libpng 1.0 [0c 617q 63f 0s 1p], BitTorrent Open Source License 0.9 [20c 1719q 4f 0s 0p], Net-SNMP 0.8 [131c 753q 41f 0s 0p], libtiff 0.7 [228c 318q 0f 0s 0p], Sendmail 0.7 [0c 4826q 32f 0s 0p], NetCDF 0.7 [0c 2339q 42f 0s 0p], checkmk 0.7 [906c 145q 4f 0s 0p], FreeImage 0.7 [0c 174q 38f 0s 0p], HTMLTIDY 0.7 [0c 167q 0f 0s 2p], lsof 0.6 [0c 624q 44f 0s 0p], Zimbra 0.6 [0c 209q 0f 0s 0p], Noweb 0.6 [0c 35q 11f 0s 0p], HDF5 0.5 [0c 2620q 47f 0s 0p], Informatica 0.5 [0c 1818q 0f 0s 0p], Boehm-Demers-Weiser GC License 0.5 [0c 50q 55f 0s 27p], HIDAPI 0.5 [0c 98q 42f 0s 0p], Nokia 0.4 [45290c 726q 0f 0s 0p], Leptonica 0.4 [0c 153q 48f 2109s 0p], SML/NJ License 0.4 [0c 872q 13f 0s 0p], Qhull 0.4 [0c 77q 44f 0s 0p], hdparm 0.3 [355c 214q 36f 0s 0p], python-ldap 0.3 [0c 241q 0f 0s 0p], xinetd 0.3 [0c 130q 27f 0s 0p], CryptoSwift 0.2 [0c 81q 0f 0s 0p], Soundex 0.2 [0c 159q 0f 0s 0p], radvd 0.2 [0c 57q 25f 0s 0p]

## Race condition (25)

ISC 1.8 [1982c 0q 0f 0s 10p], Artistic License 1.7 [393c 0q 0f 0s 51p], curl License 1.6 [0c 0q 68f 0s 0p], Business Source License 1.6 [1243c 0q 0f 0s 26p], Boost Software License 1.6 [0c 0q 58f 0s 0p], Elastic License 1.6 [0c 0q 0f 0s 41p], EUPL 1.3 [711c 0q 0f 0s 77p], CDDL 1.2 [642c 0q 1f 0s 71p], Ruby License 1.1 [81c 0q 54f 0s 0p], Commons Clause 1.0 [0c 0q 0f 0s 21p], Xnet 0.9 [0c 17q 0f 0s 0p], FDK-AAC 0.9 [0c 0q 43f 0s 0p], Xfig 0.9 [0c 5q 26f 0s 0p], TMate 0.6 [0c 1q 20f 0s 0p], DocBook-XML 0.6 [0c 0q 26f 0s 8p], ngrep 0.6 [164c 22q 26f 0s 0p], Symlinks 0.5 [0c 0q 20f 0s 0p], Imlib2 0.5 [453c 8q 47f 0s 0p], TCP-wrappers 0.4 [0c 16q 23f 0s 1p], CFITSIO 0.4 [0c 0q 41f 0s 0p], XSkat 0.3 [0c 0q 20f 0s 0p], pkgconf 0.3 [0c 0q 52f 0s 0p], Aspell-RU 0.2 [0c 0q 28f 0s 0p], GL2PS 0.2 [0c 0q 36f 0s 0p], SGP4 0.2 [0c 14q 8f 0s 0p]

## Heisenbug (416)

Python Software Foundation License 2.0 [425c 0q 0f 0s 4p], Creative Commons Attribution 3.0 Unported 2.0 [0c 0q 0f 0s 1p], X11 License 1.9 [0c 0q 0f 0s 3p], CC BY-ND 1.8 [0c 0q 0f 0s 5p], NPOSL-3.0 1.8 [0c 0q 0f 0s 0p], BSD Source Code Attribution 1.8 [0c 0q 0f 0s 1p], Apache License 1.0 1.8 [0c 0q 0f 0s 0p], Microsoft Public License 1.6 [0c 0q 0f 0s 3p], SIL Open Font License 1.6 [1293c 0q 0f 0s 0p], Creative Commons Attribution 1.0 Generic 1.6 [0c 0q 0f 0s 0p], Creative Commons Attribution 2.0 Generic 1.6 [0c 0q 0f 0s 0p], BSD-3-Clause-Modification 1.5 [0c 0q 0f 0s 0p], Unlicense 1.5 [1125c 0q 0f 0s 17p], Creative Commons Attribution 2.5 Generic 1.5 [0c 0q 0f 0s 0p], Info-ZIP 1.5 [235c 0q 1f 0s 9p], NGPL 1.5 [0c 0q 0f 0s 0p], BSD 4-Clause 1.5 [0c 0q 0f 0s 5p], Artistic License 1.0 1.5 [0c 0q 0f 0s 0p], BSD Mark Modifications License 1.5 [0c 0q 0f 0s 0p], Common Development and Distribution License 1.0 1.4 [0c 0q 0f 0s 0p], NTP 1.4 [0c 0q 0f 0s 0p], CC-SA-1.0 1.4 [0c 0q 0f 0s 0p], TPL-1.0 1.3 [0c 0q 0f 0s 0p], Tcl/Tk License 1.3 [0c 0q 0f 0s 0p], ODbL-1.0 1.3 [518c 0q 0f 0s 16p], Common Development and Distribution License 1.1 1.3 [0c 0q 0f 0s 1p], Apple Public Source License 1.2 [510c 0q 0f 0s 0p], BSD Protection License 1.2 [0c 0q 0f 0s 0p], CPOL-1.02 1.2 [0c 0q 0f 0s 0p], bzip2 License 1.2 [0c 0q 0f 0s 1p], OAR 1.2 [0c 0q 0f 0s 0p], Boost Software License 1.0 1.2 [0c 0q 0f 0s 0p], W3C Software Notice and License 1.2 [0c 0q 0f 0s 0p], Fair 1.2 [0c 0q 1f 0s 0p], Microsoft Reciprocal License 1.1 [0c 0q 0f 0s 1p], ICU 1.1 [0c 0q 0f 0s 0p], Rdisc 1.1 [0c 0q 0f 0s 0p], magaz 1.1 [0c 0q 0f 0s 0p], BSD Zero Clause License 1.1 [0c 0q 0f 0s 13p], LaTeX Project Public License 1.1 [485c 0q 0f 0s 1p], NRL 1.1 [0c 0q 0f 0s 0p], OSC-1.0 1.1 [0c 0q 0f 0s 0p], Ubuntu Font Licence 1.1 [0c 0q 0f 0s 0p], Unicode License 1.1 [0c 0q 0f 0s 1p], BSD 1-Clause 1.1 [0c 0q 0f 0s 1p], Sleepycat 1.0 [0c 0q 0f 0s 2p], Pixar 1.0 [0c 0q 0f 0s 0p], MIT-0 1.0 [0c 0q 0f 0s 15p], CPL-1.0 1.0 [58c 0q 0f 0s 1p], UCL-1.0 1.0* [0c 0q 0f 0s 0p], MIT-CMU 1.0* [0c 0q 0f 0s 6p], MIT-open-group 1.0* [0c 0q 0f 0s 0p], SOFA 1.0 [0c 0q 0f 0s 0p], SSH-OpenSSH 1.0* [0c 0q 0f 0s 4p], jove 1.0 [0c 0q 14f 0s 0p], Jam 1.0 [0c 0q 0f 0s 0p], PHP License 1.0 [515c 0q 0f 0s 15p], Bahyph License 1.0 [0c 0q 0f 0s 0p], FreeType License 1.0 [0c 0q 0f 0s 0p], Apple Public Source License 2.0 1.0 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
