# Scoring: open-source-developer (Name a person who created or leads a well-known free or open-source software project)

523 answers (Bit Flip and Works on my machine left out); 149 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 13 (2%) | 13 | 0 |
| npe | 171 (33%) | 147 | 0 |
| leak | 4 (1%) | 8 | 0 |
| race | 11 (2%) | 38 | 0 |
| heisenbug | 324 (62%) | 317 | 0 |

Same tier as today: 484/523 (93%).

## Off-by-one (13)

Linus Torvalds 6.2 [55017c 0q 0f 0s 0p], Guido van Rossum 5.7 [18326c 0q 0f 0s 0p], Richard Stallman 5.5 [20476c 0q 0f 0s 0p], Dennis Ritchie 5.0* [18273c 0q 0f 0s 0p], Ken Thompson 5.0* [15211c 0q 0f 0s 0p], Bjarne Stroustrup 5.0* [8846c 0q 0f 0s 0p], Andy Rubin 5.0* [5454c 0q 0f 0s 0p], James Gosling 5.0* [5330c 0q 1f 0s 0p], Bram Moolenaar 5.0* [1968c 0q 0f 0s 0p], Ryan Dahl 5.0* [0c 0q 0f 0s 0p], Evan You 5.0* [0c 0q 0f 0s 0p], Daniel Stenberg 4.4 [1345c 0q 0f 0s 0p], Yukihiro Matsumoto 4.4 [2409c 0q 0f 0s 0p]

## Null pointer exception (171)

Brendan Eich 4.4 [10807c 0q 0f 0s 0p], Larry Wall 4.3 [1873c 0q 0f 0s 0p], David Heinemeier Hansson 4.2 [34177c 0q 0f 0s 0p], Tom Preston-Werner 4.2 [4029c 0q 0f 0s 0p], Wes McKinney 4.2 [986c 0q 0f 0s 0p], Bram Cohen 4.1 [1748c 0q 0f 0s 0p], Tim Berners-Lee 4.0* [46109c 0q 0f 0s 0p], John Carmack 4.0* [18866c 0q 0f 0s 0p], Rasmus Lerdorf 4.0* [18668c 0q 0f 0s 0p], Donald Knuth 4.0* [14351c 91q 0f 0s 0p], Vitalik Buterin 4.0* [11809c 0q 0f 0s 0p], Brian Kernighan 4.0* [8575c 0q 0f 0s 0p], Mark Shuttleworth 4.0* [7777c 0q 0f 0s 0p], Anders Hejlsberg 4.0* [3862c 0q 0f 0s 0p], Michael Stonebraker 4.0* [2090c 0q 0f 0s 0p], François Chollet 4.0* [1542c 0q 0f 0s 0p], John Resig 4.0* [397c 11q 0f 0s 0p], Dan Abramov 4.0* [0c 0q 0f 0s 0p], Matt Mullenweg 4.0 [3661c 0q 0f 0s 0p], Eric S. Raymond 3.6 [5401c 0q 0f 0s 0p], Graydon Hoare 3.5 [91223c 0q 0f 0s 0p], Andrew S. Tanenbaum 3.4 [3995c 0q 0f 0s 0p], Greg Kroah-Hartman 3.4 [3386c 0q 0f 0s 0p], Doug Cutting 3.4 [0c 0q 0f 0s 0p], Chris Lattner 3.3 [4046c 0q 0f 0s 0p], Mitchell Hashimoto 3.3 [0c 0q 0f 0s 0p], Tatu Ylönen 3.3 [0c 0q 0f 0s 0p], Brad Fitzpatrick 3.2 [1238c 0q 0f 0s 0p], John Ousterhout 3.2 [2012c 0q 0f 0s 0p], D. Richard Hipp 3.2 [1331c 0q 0f 0s 0p], Matei Zaharia 3.2 [0c 0q 0f 0s 0p], Rob Pike 3.2 [3421c 0q 7f 0s 0p], Theodore Ts'o 3.2 [883c 0q 0f 0s 0p], Miguel de Icaza 3.1 [2389c 0q 0f 0s 0p], Daniel J. Bernstein 3.1 [0c 0q 0f 0s 0p], Joe Armstrong 3.1 [663c 0q 0f 0s 0p], Salvatore Sanfilippo 3.0 [2544c 0q 0f 0s 0p], Eric Allman 3.0 [405c 0q 0f 0s 0p], Gordon Lyon 3.0 [562c 0q 0f 0s 0p], Satoshi Nakamoto 3.0* [72044c 0q 0f 0s 0p], Aaron Swartz 3.0* [44019c 0q 0f 0s 0p], George Hotz 3.0* [10179c 0q 0f 0s 0p], Peter Steinberger 3.0* [7640c 0q 0f 0s 0p], Niklaus Wirth 3.0* [2941c 0q 0f 0s 0p], Michael Widenius 3.0* [1811c 0q 0f 0s 0p], Phil Zimmermann 3.0* [1640c 0q 0f 0s 0p], Hadley Wickham 3.0* [977c 0q 0f 0s 0p], Rod Johnson 3.0* [404c 0q 0f 0s 0p], Andrej Karpathy 3.0* [0c 0q 0f 0s 0p], Armin Ronacher 3.0* [0c 0q 0f 0s 0p], John D. Hunter 3.0* [0c 0q 0f 0s 0p], Taylor Otwell 3.0* [0c 0q 0f 0s 0p], Fabrice Bellard 3.0 [8054c 0q 0f 0s 0p], Dries Buytaert 3.0 [495c 0q 0f 0s 0p], Bill Joy 3.0 [4356c 0q 0f 0s 0p], Andrew Tridgell 3.0 [837c 0q 0f 0s 0p], Nick Mathewson 2.9 [463c 0q 0f 0s 0p], Theo de Raadt 2.9 [3509c 0q 0f 0s 0p], Lennart Poettering 2.9 [2301c 0q 0f 0s 0p], Mike Bostock 2.9 [0c 0q 0f 0s 0p] ...

## Memory leak (4)

Bruce Momjian 1.9 [21237c 0q 0f 0s 0p], Avie Tevanian 1.5 [12786c 0q 0f 0s 0p], Paul Graham 1.4 [13883c 0q 0f 0s 0p], Stephen Tweedie 1.0* [47c 42q 0f 0s 0p]

## Race condition (11)

Larry Ewing 2.0 [2199c 0q 0f 0s 0p], Hans Reiser 1.9 [4744c 0q 0f 0s 0p], Douglas McIlroy 1.8 [1675c 0q 0f 0s 0p], Audrey Tang 1.8 [3856c 0q 0f 0s 0p], Matthew Garrett 1.8 [1840c 0q 0f 0s 0p], Glyph Lefkowitz 1.7 [3218c 0q 4f 0s 0p], Peter Norvig 1.6 [1986c 0q 0f 0s 0p], Leslie Lamport 1.6 [4986c 0q 0f 0s 0p], Andy Hertzfeld 1.5 [3590c 0q 0f 0s 0p], Near 1.2 [4678c 0q 2f 0s 0p], Stuart Cheshire 1.0* [102c 17q 0f 0s 0p]

## Heisenbug (324)

Bruce Perens 2.0 [765c 0q 0f 0s 0p], David M. Beazley 2.0 [122c 0q 0f 0s 0p], Raymond Hettinger 2.0 [0c 0q 0f 0s 0p], Jarkko Oikarinen 2.0 [537c 0q 0f 0s 0p], Dag-Erling Smørgrav 2.0 [0c 0q 0f 0s 0p], Brett Cannon 1.9 [0c 0q 0f 0s 0p], Daniel Robbins 1.9 [525c 0q 0f 0s 0p], Dirk Eddelbuettel 1.9 [0c 0q 0f 0s 0p], Walter Bright 1.9 [403c 0q 0f 0s 0p], Keith Packard 1.9 [270c 0q 0f 0s 0p], Philip Hazel 1.9 [133c 0q 1f 0s 0p], Keith Bostic 1.9 [0c 0q 0f 0s 0p], Joe Hewitt 1.9 [172c 0q 0f 0s 0p], Brian D. Ripley 1.9 [0c 0q 0f 0s 0p], Marc Lehmann 1.9 [0c 0q 0f 0s 0p], Con Kolivas 1.9 [302c 0q 0f 0s 0p], Havoc Pennington 1.9 [355c 0q 0f 0s 0p], Michał Zalewski 1.9 [611c 0q 0f 0s 0p], Henry Spencer 1.9 [255c 0q 0f 0s 0p], John Gilmore 1.9 [0c 0q 0f 0s 0p], Aza Raskin 1.9 [0c 0q 0f 0s 0p], Evan Czaplicki 1.8 [0c 0q 0f 0s 0p], Spencer Kimball 1.8 [769c 0q 0f 0s 0p], Ryan C. Gordon 1.8 [277c 0q 0f 0s 0p], James Clark 1.8 [189c 0q 0f 0s 0p], Jeffrey Heer 1.8 [0c 0q 0f 0s 0p], Randal L. Schwartz 1.8 [0c 0q 0f 0s 0p], Kent Beck 1.8 [0c 0q 0f 0s 0p], Hal Finney 1.8 [0c 0q 0f 0s 0p], why the lucky stiff 1.8 [1169c 0q 0f 0s 0p], Ian Jackson 1.8 [220c 0q 0f 0s 0p], Jono Bacon 1.8 [172c 0q 0f 0s 0p], Mike Little 1.8 [718c 0q 0f 0s 0p], Donald Becker 1.8 [137c 0q 0f 0s 0p], Martin Maechler 1.8 [0c 0q 0f 0s 0p], Dan Farmer 1.8 [181c 0q 0f 0s 0p], David Korn 1.8 [0c 0q 0f 0s 0p], Theo Schlossnagle 1.8 [0c 0q 0f 0s 0p], Jonathan Corbet 1.8 [0c 0q 0f 0s 0p], Simon Marlow 1.8 [0c 0q 0f 0s 0p], Alex Martelli 1.7 [102c 0q 0f 0s 0p], Greg Stein 1.7 [45c 0q 0f 0s 0p], Bernhard Rosenkränzer 1.7 [16c 0q 0f 0s 0p], J. J. Allaire 1.7 [0c 0q 0f 0s 0p], Bob Scheifler 1.7 [58c 0q 0f 0s 0p], Lars Knoll 1.7 [0c 0q 0f 0s 0p], Aaron Seigo 1.7 [0c 0q 0f 0s 0p], Damien Doligez 1.7 [164c 0q 0f 0s 0p], Miško Hevery 1.7 [0c 0q 0f 0s 0p], Michael Kerrisk 1.7 [312c 0q 0f 0s 0p], Vladimir Vukićević 1.7 [80c 0q 0f 0s 0p], John Baldwin 1.7 [0c 0q 0f 0s 0p], Lars Bak 1.7 [623c 0q 0f 0s 0p], Allison Randal 1.7 [0c 0q 0f 0s 0p], Adam Back 1.7 [0c 0q 0f 0s 0p], Daniel Colascione 1.7 [0c 0q 0f 0s 0p], Kailash Nadh 1.7 [535c 0q 0f 0s 0p], Magnus Manske 1.7 [231c 0q 0f 0s 0p], Jochen Liedtke 1.7 [202c 0q 0f 0s 0p], Dave Winer 1.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
