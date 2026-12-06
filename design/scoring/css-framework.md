# Scoring: css-framework (Name a CSS framework)

67 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 5 (7%) | 5 | 0 |
| leak | 12 (18%) | 11 | 0 |
| race | 6 (9%) | 4 | 0 |
| heisenbug | 42 (63%) | 45 | 0 |

Same tier as today: 64/67 (96%).

## Off-by-one (2)

Bootstrap 5.8 [4405c 103106q 4f 175111s 0p], Tailwind CSS 4.8 [2433c 9518q 4f 98869s 677p]

## Null pointer exception (5)

Bulma 2.6 [0c 937q 0f 0s 2p], Foundation 2.6 [258c 5129q 0f 0s 0p], Kickstart 2.4 [0c 495q 2f 0s 0p], Bootstrap Material Design 2.3 [0c 106q 0f 0s 0p], Materialize 2.1 [0c 3568q 0f 0s 1p]

## Memory leak (12)

UIkit 1.9 [0c 0q 0f 0s 279p], Semantic UI 1.8 [0c 2749q 1f 0s 8p], Material Design Lite 1.8 [0c 640q 0f 0s 0p], Carbon 1.8 [0c 70q 2f 0s 7p], 960 Grid System 1.7 [0c 296q 0f 0s 1p], Pure 1.6 [0c 62q 5f 0s 4p], Fomantic UI 1.1 [0c 44q 0f 0s 1p], Blueprint CSS 1.1 [0c 214q 0f 0s 0p], Metro UI CSS 0.9 [0c 83q 0f 0s 0p], Flexboxgrid 0.9 [0c 54q 0f 0s 0p], Susy 0.9 [0c 206q 0f 0s 0p], Gumby Framework 0.5 [0c 33q 0f 0s 0p]

## Race condition (6)

PatternFly 1.6 [0c 22q 0f 0s 1p], Windi CSS 1.6 [0c 12q 0f 0s 0p], Pico CSS 1.4 [0c 0q 0f 0s 40p], Tachyons 1.3 [0c 0q 1f 0s 23p], Sakura 0.8 [0c 6q 28f 0s 1p], Phonon 0.4 [0c 0q 40f 0s 0p]

## Heisenbug (42)

Less Framework 1.9 [0c 0q 0f 0s 0p], Tabler 1.6 [0c 0q 1f 0s 2p], Primer CSS 1.5 [0c 0q 1f 0s 1p], Skeleton 1.4 [0c 0q 2f 0s 0p], Lightning Design System 1.2 [0c 0q 0f 0s 7p], Spectre.css 1.2 [0c 7q 1f 0s 0p], Compass 1.2 [0c 0q 2f 0s 0p], YUI CSS 1.2 [299c 0q 0f 0s 0p], Siimple 1.2 [0c 0q 0f 0s 0p], Simple.css 1.1 [0c 0q 0f 0s 4p], GOV.UK Frontend 1.1 [0c 0q 0f 0s 1p], Photon 1.1 [0c 0q 5f 0s 0p], Bootflat 1.0 [0c 3q 0f 0s 0p], Milligram 1.0 [0c 0q 0f 0s 1p], Boosted 1.0* [0c 0q 0f 0s 0p], Mini.css 1.0 [0c 4q 0f 0s 0p], MVP.css 1.0 [0c 0q 0f 0s 0p], 1140 1.0 [0c 0q 0f 0s 0p], Basscss 1.0 [0c 0q 0f 0s 1p], Spectrum CSS 0.9 [0c 0q 0f 0s 3p], Chota 0.9 [0c 0q 0f 0s 1p], Vanilla Framework 0.9 [0c 0q 0f 0s 0p], Golden Grid System 0.9 [0c 2q 0f 0s 0p], Amaze UI 0.9 [0c 0q 0f 0s 0p], Kube CSS 0.8 [0c 5q 3f 0s 0p], Water.css 0.8 [0c 0q 0f 0s 5p], Backpack.css 0.8 [0c 0q 0f 0s 0p], Halfmoon 0.8 [0c 4q 0f 0s 0p], Oat 0.7 [0c 0q 0f 0s 0p], Tacit 0.7 [0c 0q 0f 0s 0p], Gridlex 0.7 [0c 0q 0f 0s 0p], Ink 0.7 [0c 0q 0f 0s 0p], Unsemantic 0.7 [0c 0q 0f 0s 6p], Picnic CSS 0.7 [0c 0q 0f 0s 0p], Concrete 0.7 [0c 0q 0f 0s 0p], FrozenUI 0.7 [0c 0q 0f 0s 0p], BeerCSS 0.6 [0c 0q 0f 0s 7p], new.css 0.6 [0c 0q 0f 0s 2p], Neat 0.6 [0c 0q 4f 0s 0p], Repaintless.css 0.3 [0c 0q 0f 0s 0p], Absurd 0.2 [0c 0q 0f 0s 0p], Bootcards 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
