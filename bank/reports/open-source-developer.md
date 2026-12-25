# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## open-source-developer

471 candidates; 319 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Roy Fielding ⚠ counts said off-by-one | 3548 | 67969 | 83100 | 1.00 | race | judge (override) | race | — |
| Near ⚠ counts said off-by-one | 94 | 18889 | 27535 | 0.99 | heisenbug | judge (override) | heisenbug | — |
| chromatic ⚠ counts said off-by-one | 34 | 3453 | 1219 | 0.95 | heisenbug | judge (override) | heisenbug | — |
| Daniel J. Bernstein ⚠ counts said npe | 1 | 1018 | 760 | 0.74 | race | judge (override) | race | — |
| Andries Brouwer ⚠ counts said npe | 4 | 127 | 141 | 0.59 | heisenbug | judge (override) | heisenbug | — |
| Brian Kernighan | 32 | 64 | 42 | 0.57 | npe | counts | npe | — |
| Stephen Tweedie ⚠ counts said leak | 5 | 75 | 107 | 0.55 | heisenbug | judge (override) | heisenbug | — |
| Sam Leffler ⚠ counts said leak | 0 | 344 | 74 | 0.53 | heisenbug | judge (override) | heisenbug | — |
| Leslie Lamport | 3 | 67 | 80 | 0.51 | leak | counts | leak | — |
| Satoshi Nakamoto | 0 | 79 | 132 | 0.49 | leak | counts | npe | — |
| Keith Packard | 11 | 56 | 12 | 0.45 | leak | counts | race | — |
| Evan Prodromou ⚠ counts said leak | 0 | 54 | 48 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| Konstantin Belousov | 0 | 47 | 21 | 0.36 | leak | counts | race | — |
| Peter Steinberger | 0 | 24 | 35 | 0.36 | leak | counts | leak | — |
| Yukihiro Matsumoto | 0 | 25 | 33 | 0.36 | leak | counts | npe | — |
| Jim Gettys ⚠ counts said leak | 4 | 12 | 13 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| Andi Gutmans ⚠ counts said leak | 0 | 27 | 22 | 0.34 | heisenbug | judge (override) | heisenbug | — |
| Dennis Ritchie | 23 | 11 | 3 | 0.34 | leak | counts | npe | — |
| Donald Knuth | 2 | 21 | 10 | 0.33 | leak | counts | npe | — |
| David Heinemeier Hansson | 7 | 7 | 11 | 0.33 | leak | counts | npe | — |
| Ingo Molnár | 42 | 2 | 6 | 0.32 | leak | counts | race | — |
| Alexander Stepanov | 4 | 12 | 8 | 0.32 | race | counts | race | — |
| Stuart Cheshire | 0 | 40 | 7 | 0.30 | race | counts | heisenbug | — |
| John Romero | 0 | 11 | 12 | 0.27 | race | counts | leak | — |
| Tim Berners-Lee ⚠ counts said race | 0 | 12 | 8 | 0.25 | npe | judge (override) | npe | — |
| Linus Torvalds ⚠ counts said race | 205 | 1 | 0 | 0.23 | off-by-one | judge (override) | off-by-one | — |
| Niels Provos | 0 | 9 | 5 | 0.21 | heisenbug | judge | heisenbug | — |
| Andrej Karpathy ⚠ counts said heisenbug | 0 | 0 | 42 | 0.21 | npe | judge (override) | npe | — |
| Wietse Venema | 0 | 6 | 6 | 0.21 | race | judge | race | — |
| Peter Rousseeuw | 0 | 7 | 5 | 0.20 | heisenbug | judge | heisenbug | — |
| Michael Stonebraker | 0 | 16 | 2 | 0.20 | heisenbug | counts | race | — |
| Simon Marlow | 0 | 11 | 3 | 0.20 | heisenbug | counts | heisenbug | — |
| Greg Kroah-Hartman ⚠ counts said heisenbug | 109 | 0 | 0 | 0.20 | leak | judge (override) | leak | — |
| Peter Norvig | 0 | 10 | 3 | 0.20 | heisenbug | counts | race | — |
| Peter O'Hearn | 0 | 1 | 16 | 0.19 | heisenbug | counts | heisenbug | — |
| Peter Mattis | 0 | 3 | 8 | 0.19 | heisenbug | judge | heisenbug | — |
| Andrew Morton ⚠ counts said heisenbug | 87 | 0 | 0 | 0.19 | leak | judge (override) | leak | — |
| Daniel Stenberg ⚠ counts said heisenbug | 0 | 2 | 10 | 0.19 | leak | judge (override) | leak | — |
| Gerald Jay Sussman | 0 | 5 | 5 | 0.19 | race | judge | race | — |
| Kohsuke Kawaguchi | 0 | 4 | 6 | 0.19 | race | judge | race | — |
| Niklaus Wirth ⚠ counts said heisenbug | 0 | 11 | 2 | 0.18 | leak | judge (override) | leak | — |
| François Chollet | 0 | 1 | 13 | 0.18 | heisenbug | counts | race | — |
| Kay Sievers | 19 | 2 | 0 | 0.18 | heisenbug | counts | heisenbug | — |
| Ken Thompson | 0 | 5 | 4 | 0.18 | npe | judge | npe | — |
| Julian Seward | 0 | 5 | 4 | 0.18 | heisenbug | judge | heisenbug | — |
| Léon Bottou | 0 | 2 | 8 | 0.18 | heisenbug | judge | heisenbug | — |
| Theodore Ts'o | 22 | 1 | 0 | 0.17 | heisenbug | counts | race | — |
| Eric Allman | 0 | 5 | 3 | 0.17 | race | judge | race | — |
| Joshua Tauberer | 0 | 6 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| Ted Kaehler | 0 | 6 | 2 | 0.16 | heisenbug | judge | heisenbug | — |
| Hal Abelson | 0 | 4 | 3 | 0.16 | race | judge | race | — |
| Aaron Swartz | 0 | 4 | 3 | 0.16 | leak | judge | leak | — |
| Andrew S. Tanenbaum ⚠ counts said heisenbug | 0 | 10 | 1 | 0.16 | npe | judge (override) | npe | — |
| Alan Cox ⚠ counts said heisenbug | 38 | 0 | 0 | 0.16 | leak | judge (override) | leak | — |
| Richard Stallman | 2 | 3 | 1 | 0.15 | off-by-one | judge | off-by-one | — |
| James Gosling | 0 | 5 | 2 | 0.15 | npe | judge | npe | — |
| Lennart Poettering | 4 | 0 | 3 | 0.15 | leak | judge | leak | — |
| Guido van Rossum | 0 | 3 | 3 | 0.15 | off-by-one | judge | off-by-one | — |
| Ian Murdock | 0 | 2 | 4 | 0.14 | leak | judge | leak | — |
| Robert Love | 27 | 0 | 0 | 0.14 | heisenbug | counts | race | — |
| Eric S. Raymond | 0 | 4 | 2 | 0.14 | npe | judge | npe | — |
| Mark Crispin | 2 | 2 | 1 | 0.14 | heisenbug | judge | heisenbug | — |
| Alex Martelli | 0 | 3 | 2 | 0.13 | race | judge | race | — |
| David S. Miller | 18 | 0 | 0 | 0.13 | heisenbug | counts | race | — |
| Herb Sutter | 0 | 1 | 4 | 0.12 | race | judge | race | — |
| Yann LeCun | 0 | 0 | 8 | 0.12 | race | judge | race | — |
| Jens Axboe | 17 | 0 | 0 | 0.12 | heisenbug | counts | race | — |
| Michael Kerrisk | 15 | 0 | 0 | 0.12 | heisenbug | counts | heisenbug | — |
| Hans Reiser | 1 | 5 | 0 | 0.12 | leak | judge | leak | — |
| Vitalik Buterin | 0 | 2 | 2 | 0.12 | npe | judge | npe | — |
| Adam Dunkels | 0 | 2 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| Rusty Russell | 13 | 0 | 0 | 0.11 | heisenbug | counts | race | — |
| Rob Pike ⚠ counts said heisenbug | 10 | 0 | 0 | 0.10 | leak | judge (override) | leak | — |
| Shirley Wu | 0 | 0 | 5 | 0.10 | heisenbug | judge | heisenbug | — |
| H. Peter Anvin | 9 | 0 | 0 | 0.10 | race | judge | race | — |
| Harald Welte | 9 | 0 | 0 | 0.10 | race | judge | race | — |
| Shuah Khan | 9 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| Bjarne Stroustrup | 0 | 1 | 2 | 0.10 | npe | judge | npe | — |
| Jason Rohrer | 0 | 1 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Simon Peyton Jones | 0 | 1 | 2 | 0.10 | race | judge | race | — |
| Junio Hamano | 8 | 0 | 0 | 0.09 | race | judge | race | — |
| Rich Hickey | 0 | 2 | 1 | 0.09 | leak | judge | leak | — |
| Maciej Stachowiak | 0 | 0 | 4 | 0.09 | heisenbug | judge | heisenbug | — |
| Donald Becker | 7 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Glauber Costa | 7 | 0 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| Chris Wright | 6 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Matthew Garrett | 6 | 0 | 0 | 0.08 | race | judge | race | — |
| Paul Graham | 0 | 4 | 0 | 0.08 | race | judge | race | — |
| Werner Almesberger | 5 | 0 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Salvatore Sanfilippo | 0 | 1 | 1 | 0.07 | race | judge | race | — |
| James Clark | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Simon Tatham | 0 | 1 | 1 | 0.07 | race | judge | race | — |
| Gernot Heiser | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Ward Cunningham | 0 | 1 | 1 | 0.07 | race | judge | race | — |
| Jorge Stolfi | 0 | 1 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| Douglas McIlroy | 0 | 1 | 1 | 0.07 | race | judge | race | — |
| Angela Byron | 4 | 0 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Larry Wall | 0 | 3 | 0 | 0.07 | npe | judge | npe | — |
| Kent Beck | 0 | 3 | 0 | 0.07 | leak | judge | leak | — |
| Randal L. Schwartz | 0 | 3 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Mia Hubert | 0 | 3 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Julian Assange | 0 | 3 | 0 | 0.07 | leak | judge | leak | — |
| John Ousterhout | 1 | 1 | 0 | 0.06 | race | judge | race | — |
| Jim Jagielski | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Richard McElreath | 0 | 0 | 2 | 0.06 | heisenbug | judge | heisenbug | — |
| Robert Griesemer | 0 | 0 | 2 | 0.06 | race | judge | race | — |
| Andrew Tridgell | 3 | 0 | 0 | 0.06 | race | judge | race | — |
| Con Kolivas | 3 | 0 | 0 | 0.06 | race | judge | race | — |
| Roger Pau Monné | 3 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| John Resig | 0 | 2 | 0 | 0.05 | leak | judge | leak | — |
| D. Richard Hipp | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| Hadley Wickham | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| Mike Bostock | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| Hal Finney | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| Avi Kivity | 2 | 0 | 0 | 0.05 | race | judge | race | — |
| Ian Jackson | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Stefan Esser | 2 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| Daniel Glazman | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Nick Mathewson | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Norman Matloff | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Damien Doligez | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Gérard Huet | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Roberto Ierusalimschy | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Xavier Leroy | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Jean-Loup Gailly | 0 | 0 | 1 | 0.04 | heisenbug | judge | heisenbug | — |
| Bruce Perens | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Grant Sanderson | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Simon Willison | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Matei Zaharia | 0 | 0 | 1 | 0.04 | race | judge | race | — |
| Brian Behlendorf | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Brian D. Ripley | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| David Robinson | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| David M. Beazley | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Erich Neuwirth | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Fernando Pérez | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Gordon Lyon | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Jeff Bonwick | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Joe Armstrong | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| Julia Silge | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Markus Neteler | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Marshall Kirk McKusick | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| Paul Zimmermann | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Rafael Irizarry | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Robert Watson | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Valerie Aurora | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| William Stein | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Andy Hertzfeld | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Peter J. Weinberger | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Ralph Griswold | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Ben Laurie | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Jeff Dean | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| Michał Zalewski | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Tim Bray | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Dan Farmer | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Brendan Gregg | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Bill Joy | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| Phil Zimmermann | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Aza Raskin | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Charles H. Moore | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Stephen C. Johnson | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| David R. Hanson | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Michael Lesk | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Harald Hoyer | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Larry Ewing | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Matthew Dillon | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| Suparna Bhattacharya | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Werner Koch | 1 | 0 | 0 | 0.03 | race | judge | race | — |
| Jeremy Allison | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Avie Tevanian | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Richard Rashid | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Dimitry Andric | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Bram Moolenaar ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rasmus Lerdorf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Ryan Dahl ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Brendan Eich ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| John Carmack ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Fabrice Bellard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Theo de Raadt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Chris Lattner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Igor Sysoev ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Michael Widenius ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Miguel de Icaza ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Matthias Ettrich ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Matt Mullenweg ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Patrick Volkerding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ton Roosendaal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Terry A. Davis ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| A. Murat Eren ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adam Leventhal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adrian Holovaty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Agner Fog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alexandre Julliard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allison Randal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andreas Gal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andrei Alexandrescu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Armin Ronacher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Audrey Tang ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bassel Khartabil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bastiaan Quast ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Behdad Esfahbod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ben Baumer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ben Goodger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Benjamin Mako Hill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Benoît Minisini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bernhard Rosenkränzer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Blake Ross ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bob Scheifler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brandon Nozaki Miller ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brian Fox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Brian Paul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| C. V. Radhakrishnan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chih-Wei Huang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Christine Lemmer-Webber ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Christophe de Dinechin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Damian Conway ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Damien Sandras ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dan Sugalski ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daniel Robbins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dave Hyatt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dave Täht ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Abrahams ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Axmark ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Baron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dianne Cook ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dirk Eddelbuettel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dries Buytaert ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eric Abrahamsen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ettore Perazzoli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Felix von Leitner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frank Karlitschek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Frédéric Lepied ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Glyph Lefkowitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greg Stein ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hampton Catlin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Havoc Pennington ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Heike Hofmann ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Henry Spencer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Holden Karau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ignacio Rodríguez ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ilya Zhitomirskiy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jamie Zawinski ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jan-Christoph Borchardt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeff Waugh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeffrey Heer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jenny Bryan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jeremy Ashkenas ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jesse Vincent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jim Hall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Chambers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| John D. Hunter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Gilmore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Graham-Cumming ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Johnny Stenbäck ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jono Bacon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joost de Valk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jordan Hubbard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| J. J. Allaire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Justin Mason ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kailash Nadh ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karl Broman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karl Lehenbauer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Karthik Ram ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Keith Bostic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ken Coar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| L. Peter Deutsch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lars Eilebrecht ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lea Verou ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lee Daniel Crocker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leonard H. Tower Jr. ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lincoln Stein ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luis Falcón ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Luke Tierney ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lynne Jolitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magdalen Berns ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Magnus Manske ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marc Fleury ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mark Galassi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mark Pilgrim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mark Spencer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martin Maechler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michael Meeks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michael Sweet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michael Tiemann ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mike Cowlishaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mike Little ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mike Pinkerton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mike Shaver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mine Çetinkaya-Rundel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Moshe Bar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nassib Nassar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Nat Friedman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nicholas Horton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Olivier Fourdan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pat Villani ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Patrick Ball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Paul Vixie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peter Dalgaard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Peter MacDonald ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Philip Hazel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Poul-Henning Kamp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Raph Levien ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ricardo Galli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rick Adams ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robert Dewar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robert Gentleman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Robert McCool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roger Bivand ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Roger Dingledine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roger Peng ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ross Ihaka ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Russ Nelson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ryan C. Gordon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rémy Card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sam Lantinga ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Schuyler Erle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scott James Remnant ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sean Egan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sean M. Burke ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spencer Kimball ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stefano Zacchiroli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stuart Langridge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thomas Bushnell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Thomas Sterling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tim Peters ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tom Lane ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Travis Oliphant ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vladimir Vukićević ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walter Bender ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wes McKinney ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| why the lucky stiff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| William Jolitz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wim Taymans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yihui Xie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jochen Liedtke ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| David H. Munro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Don Syme ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Guy L. Steele Jr. ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jeff Bezanson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lennart Augustsson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martin Odersky ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Roger Hui ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Walter Bright ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alfred Aho ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Andrew Appel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vikram Adve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ben Darnell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brad Fitzpatrick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| David Korn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| George Hotz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jarkko Oikarinen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kelsey Hightower ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Lars Bak ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sanjay Ghemawat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| T. V. Raman ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adam Back ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Doug Cutting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wei Dai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martin Dougiamas ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marc Ewing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ian Goldberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joe Hewitt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Craig McClanahan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mike Muuss | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Tom Preston-Werner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bill Schelter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zed Shaw ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jacek Sieka ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quentin Stafford-Fraser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ludvig Strigeus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zeev Suraski ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Amir Taaki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Chris Wanstrath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pei-Yuan Wei ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jim Weirich ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zooko Wilcox-O'Hearn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dave Winer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Adriaan de Groot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Adrian Chadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Alexander Motin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alexander Chernikov ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Alfred Perlstein ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Allan Jude ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Andrew Gallatin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andrey Chernov ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andriy Gapon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Baptiste Daroussin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ben Widawsky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bill Fenner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brooks Davis ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Colin Percival ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cy Schubert ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dag-Erling Smørgrav ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Damjan Marion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| David Greenman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Diomidis Spinellis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Doug Rabson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ed Schouten ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eric Anholt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gleb Smirnoff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Greg Lehey ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hans Petter Selasky ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hye-Shik Chang ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jason Evans ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| John Baldwin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Julio Merino ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Justin Gibbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kris Kennaway ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kristof Provost ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kyle Evans ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Warner Losh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Maho Nakata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Marcel Moolenaar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mark Johnston ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mateusz Guzik ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Matthew Ahrens ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Maxim Sobolev ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Michael Tüxen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Olivier Cochard-Labbé ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pawel Jakub Dawidek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Peter Wemm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ralf S. Engelschall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Randall Stewart ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rick Macklem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sepherosa Ziehau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Søren Schmidt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tony Finch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Toomas Soome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ville Skyttä ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wilfredo Sánchez ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Anders Hejlsberg ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Arun Mehta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Christopher Blizzard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Geoffrey Knauth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Henri Bal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| John Bridges ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joseph N. Hall ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Liz Henry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pablo Machón ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simon Phipps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ýmir Vigfússon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Carl Sassenrath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dong Yu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Andy Rubin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Denny Vrandečić ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stuart Feldman ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Joshua Bloch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Bert Bos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bram Cohen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Neil J. Gunther ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dan Ingalls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Rod Johnson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Laxmikant Kale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Graham Nelson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brian Dean ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Devin Teske ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dmitry Marakasov ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Emmanuel Vadot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gregory Neil Shapiro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jake Burkholder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Joerg Wunsch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Julian Elischer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mark Murray ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Martin Matuska ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Max Laier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pierre Pronchery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scott Long ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Brian Somers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bryan Drewery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daniel Eischen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Eric Turgeon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| James Gritton ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Linus Torvalds (counts said race, now off-by-one), Greg Kroah-Hartman (counts said heisenbug, now leak), Daniel Stenberg (counts said heisenbug, now leak), Andrew S. Tanenbaum (counts said heisenbug, now npe), Alan Cox (counts said heisenbug, now leak), Andrew Morton (counts said heisenbug, now leak), Andries Brouwer (counts said npe, now heisenbug), chromatic (counts said off-by-one, now heisenbug), Evan Prodromou (counts said leak, now heisenbug), Jim Gettys (counts said leak, now heisenbug), Near (counts said off-by-one, now heisenbug), Roy Fielding (counts said off-by-one, now race), Sam Leffler (counts said leak, now heisenbug), Stephen Tweedie (counts said leak, now heisenbug), Niklaus Wirth (counts said heisenbug, now leak), Rob Pike (counts said heisenbug, now leak), Daniel J. Bernstein (counts said npe, now race), Andi Gutmans (counts said leak, now heisenbug), Tim Berners-Lee (counts said race, now npe), Andrej Karpathy (counts said heisenbug, now npe)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: Herb Sutter (C++ standards committee chair and Microsoft architect, known for language standardization and talks, not for authoring a notable free software project; category listing is weak.), Richard McElreath (Evolutionary anthropologist and statistics author (Statistical Rethinking, rethinking R package); not known as a maintainer of a notable free software project, so weak despite the category listing.).

## Pipeline report

Generated 2026-12-25 07:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/open-source-developer.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Mike Muuss; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/open-source-developer.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 473, pass B kept 420 of 1868 harvested lines |
| obvious coverage | PASS | 34/34 obvious answers accepted |
| head recall | PASS | head 49/60 well-known probe answers playable (82%, bar 80% for claude-sonnet-5-5); all depths 83/144 (58%); 1 Inbox-only, 60 added to the Inbox; misses: Alan Cox, Mark Shuttleworth, Rob Landley, Linus Walleij, Thomas Gleixner, Jonathan Corbet, Christoph Hellwig, Stephen Rothwell, José Valim, Andrew Kelley, Brett Cannon, Raymond Hettinger ... (design/recall/open-source-developer-probe.md) |
| link coverage | PASS | 245/452 answers have an article (245 found now) (54%); score.py looks up the rest itself |
| precision | PASS | 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 452 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | language-designer: 62/452 (14%) already score there, e.g. guido van rossum, bjarne stroustrup, larry wall, rasmus lerdorf, brendan eich |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 20 | 20 |
| Memory leak | 38 | 38 |
| Race condition | 116 | 116 |
| Heisenbug | 274 | 274 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 83.

Source gaps (report only, adopting a source is the owner's call): 63 listed answers the bank lacks; 18 proposed sources exist (design/source-audit/open-source-developer.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Mike Muuss**: first: Mike Muuss wrote the original ping utility in December 1983, naming it after the sound of sonar.
- **Works on my machine: none**: This is a people category, where naming someone shows knowledge rather than making a clever move, so no pick is made.

Contenders:

- Bit Flip: Jarkko Oikarinen: first: Jarkko Oikarinen created Internet Relay Chat in August 1988 at the University of Oulu in Finland.
- Bit Flip: Near: feat: Near's bsnes pursued cycle-accurate SNES emulation, and the project funded the decapping of SNES chips to reproduce them exactly.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## open-source-developer
_Name a person who created or leads a well-known free or open-source software project_

Works on my machine:
- [ ] Fabrice Bellard
- [ ] Terry A. Davis
- [ ] Hans Reiser
- [ ] Poul-Henning Kamp
- [ ] Marshall Kirk McKusick
- [ ] Matthew Dillon
- [ ] Jordan Hubbard
- [ ] other: 

Bit Flip:
- [ ] why the lucky stiff
- [ ] Mike Muuss
- [ ] Jean-Loup Gailly
- [ ] Julian Seward
- [ ] Philip Hazel
- [ ] Jean-loup Gailly
- [ ] Jason Evans
- [ ] Joerg Wunsch
- [ ] Rick Macklem
- [ ] Poul-Henning Kamp
- [ ] Colin Percival
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 0 |
| filter | done | 153 |
| compare | done | 0 |
| escalate | done | 44 |
| merge | done | 36 |
| aliases | done | 91 |
| recall | done | 67 |
| links | done | 1 |
| precision | done | 11 |
| search | done | 8 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-25 13:19 UTC (Sonnet; its 26 unsure to Opus, which answered 25; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (72): Alan Cox, Arun Mehta, Christopher Blizzard, Geoffrey Knauth, Henri Bal, Jorge Stolfi, Mia Hubert, Peter Norvig, Peter Rousseeuw, Dong Yu, Bert Bos, Michael Lesk, Douglas McIlroy, Peter O'Hearn, John Romero, Mark Shuttleworth, Rob Landley, Linus Walleij, Thomas Gleixner, Jonathan Corbet, Christoph Hellwig, Stephen Rothwell, José Valim, Andrew Kelley, Brett Cannon, Raymond Hettinger, Evan Czaplicki, Mitchell Hashimoto, Sindre Sorhus, Daniel Colascione, Stefan Monnier, Ian Lance Taylor, Ulrich Drepper, Jim Meyering, Chet Ramey, Bruno Haible, Lasse Collin, Mark Adler, Igor Pavlov, Jordan Walke, Miško Hevery, Adam Wathan, Taylor Otwell, TJ Holowaychuk, Rich Harris, Sebastian Markbåge, Andrew Clark, Guillermo Rauch, Ryan Florence, Michael Jackson, Yehuda Katz, Jordan Sissel, Jeff Atwood, Gerald Combs, Theo Schlossnagle, Willy Tarreau, Damien Miller, Tatu Ylönen, Van Jacobson, Bruce Momjian, Marc Lehmann, Lain Bailey, Juan Linietsky, Lars Knoll, Federico Mena-Quintero, Owen Taylor, Gerald Pfeifer, Jon Lech Johansen, Lars Gustäbel, Eelco Dolstra, Mike Pall, Aaron Seigo.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/open-source-developer.md: 10.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
