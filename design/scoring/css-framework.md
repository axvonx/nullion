# Scoring: css-framework (Name a CSS framework)

67 answers (Bit Flip and Works on my machine left out); 2 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (3%) | 2 | 0 |
| npe | 5 (7%) | 5 | 0 |
| leak | 14 (21%) | 14 | 0 |
| race | 3 (4%) | 4 | 0 |
| heisenbug | 43 (64%) | 42 | 0 |

Same tier as today: 66/67 (99%).

## Off-by-one (2)

Bootstrap 5.8 [4405c 103106q 4f 175111s], Tailwind CSS 4.8 [2433c 9518q 4f 98869s]

## Null pointer exception (5)

Bulma 2.6 [0c 937q 0f 0s], Foundation 2.6 [258c 5129q 0f 0s], Kickstart 2.4 [0c 495q 2f 0s], Bootstrap Material Design 2.3 [0c 106q 0f 0s], Materialize 2.1 [0c 3568q 0f 0s]

## Memory leak (14)

UIkit 1.9 [0c 12123q 0f 0s], Semantic UI 1.8 [0c 2749q 1f 0s], Material Design Lite 1.8 [0c 640q 0f 0s], Carbon 1.8 [0c 70q 2f 0s], 960 Grid System 1.7 [0c 296q 0f 0s], Pure 1.6 [0c 62q 5f 0s], Spectre.css 1.2 [0c 79q 1f 0s], Fomantic UI 1.1 [0c 44q 0f 0s], Blueprint CSS 1.1 [0c 214q 0f 0s], Metro UI CSS 0.9 [0c 4267q 0f 0s], Flexboxgrid 0.9 [0c 54q 0f 0s], Susy 0.9 [0c 206q 0f 0s], Gumby Framework 0.5 [0c 33q 0f 0s], Phonon 0.4 [0c 182q 40f 0s]

## Race condition (3)

PatternFly 1.6 [0c 22q 0f 0s], Windi CSS 1.6 [0c 12q 0f 0s], Sakura 0.8 [0c 6q 28f 0s]

## Heisenbug (43)

Less Framework 1.9 [0c 0q 0f 0s], Tabler 1.6 [0c 0q 1f 0s], Primer CSS 1.5 [0c 0q 1f 0s], Skeleton 1.4 [0c 0q 2f 0s], Pico CSS 1.4 [0c 0q 0f 0s], Tachyons 1.3 [0c 0q 1f 0s], Lightning Design System 1.2 [0c 0q 0f 0s], Compass 1.2 [0c 0q 2f 0s], YUI CSS 1.2 [299c 0q 0f 0s], Siimple 1.2 [0c 0q 0f 0s], Simple.css 1.1 [0c 0q 0f 0s], GOV.UK Frontend 1.1 [0c 0q 0f 0s], Photon 1.1 [0c 0q 5f 0s], Bootflat 1.0 [0c 3q 0f 0s], Milligram 1.0 [0c 0q 0f 0s], Boosted 1.0* [0c 0q 0f 0s], Mini.css 1.0 [0c 4q 0f 0s], MVP.css 1.0 [0c 0q 0f 0s], 1140 1.0 [0c 0q 0f 0s], Basscss 1.0 [0c 0q 0f 0s], Spectrum CSS 0.9 [0c 0q 0f 0s], Chota 0.9 [0c 0q 0f 0s], Vanilla Framework 0.9 [0c 0q 0f 0s], Golden Grid System 0.9 [0c 2q 0f 0s], Amaze UI 0.9 [0c 0q 0f 0s], Kube CSS 0.8 [0c 5q 3f 0s], Water.css 0.8 [0c 0q 0f 0s], Backpack.css 0.8 [0c 0q 0f 0s], Halfmoon 0.8 [0c 4q 0f 0s], Oat 0.7 [0c 0q 0f 0s], Tacit 0.7 [0c 0q 0f 0s], Gridlex 0.7 [0c 0q 0f 0s], Ink 0.7 [0c 0q 0f 0s], Unsemantic 0.7 [0c 0q 0f 0s], Picnic CSS 0.7 [0c 0q 0f 0s], Concrete 0.7 [0c 0q 0f 0s], FrozenUI 0.7 [0c 0q 0f 0s], BeerCSS 0.6 [0c 0q 0f 0s], new.css 0.6 [0c 0q 0f 0s], Neat 0.6 [0c 0q 4f 0s], Repaintless.css 0.3 [0c 0q 0f 0s], Absurd 0.2 [0c 0q 0f 0s], Bootcards 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
