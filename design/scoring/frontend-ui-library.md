# Scoring: frontend-ui-library (Name a front-end UI library)

76 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (7%) | 5 | 0 |
| npe | 15 (20%) | 15 | 0 |
| leak | 42 (55%) | 42 | 0 |
| race | 5 (7%) | 2 | 0 |
| heisenbug | 9 (12%) | 12 | 0 |

Same tier as today: 73/76 (96%).

## Off-by-one (5)

jQuery 6.0* [2493c 1034835q 0f 0s 1058p], Bootstrap 5.5 [4405c 103106q 4f 0s 0p], React 5.4 [13686c 476755q 2f 0s 255p], Vue 4.7 [3817c 107354q 2f 212493s 308p], Tailwind CSS 4.5 [2433c 9518q 4f 0s 677p]

## Null pointer exception (15)

Material UI 4.3 [0c 22630q 0f 0s 128p], AngularJS 4.3 [2058c 304119q 3f 0s 112p], Ant Design 3.4 [0c 5249q 0f 0s 0p], Angular Material 2.9 [0c 19707q 0f 0s 0p], shadcn/ui 2.8 [0c 100q 2f 0s 766p], Svelte 2.7 [3123c 5858q 0f 0s 6p], jQuery UI 2.7 [238c 39751q 4f 11331s 18p], Chakra UI 2.7 [0c 756q 0f 0s 22p], styled-components 2.6 [0c 4599q 0f 0s 99p], Next.js 2.3 [9298c 40766q 0f 0s 4083p], Backbone 2.3 [543c 20615q 0f 0s 31p], Redux 2.3 [656c 0q 1f 0s 0p], Bulma 2.2 [0c 937q 0f 0s 2p], Foundation 2.1 [0c 5129q 0f 0s 0p], Blazor 1.7 [1851c 13805q 0f 0s 285p]^

## Memory leak (42)

AG Grid 1.9 [0c 4962q 0f 0s 41p], Carbon 1.9 [0c 70q 2f 0s 7p], Alpine.js 1.9 [0c 1051q 31f 0s 115p], Ember 1.9 [661c 23979q 0f 0s 29p], SolidJS 1.8 [0c 276q 0f 0s 215p], Semantic UI 1.8 [0c 2749q 0f 0s 8p], Nuxt 1.8 [856c 12684q 0f 0s 336p], Radix UI 1.7 [0c 68q 0f 0s 37p], Vuex 1.7 [0c 7767q 0f 0s 17p], Knockout 1.7 [0c 20272q 0f 0s 21p], SvelteKit 1.7 [0c 2738q 0f 0s 447p], Gatsby 1.7 [309c 5966q 0f 0s 7p], Kendo UI 1.7 [0c 16832q 0f 0s 2p], Angular UI Bootstrap 1.6 [0c 4653q 0f 0s 0p], Bootstrap Select 1.4 [0c 593q 0f 0s 0p], ExtJS 1.4 [597c 24889q 0f 0s 25p], Recoil 1.4 [0c 267q 3f 0s 2p], Pure.css 1.4 [0c 62q 0f 0s 4p], Stencil 1.3 [0c 772q 2f 0s 4p], htmx 1.3 [1687c 500q 1f 0s 1474p], Bootbox 1.3 [0c 459q 0f 0s 0p], Prototype.js 1.2 [0c 2767q 3f 0s 10p], Riot 1.2 [0c 226q 0f 0s 4p], App Framework 1.2 [0c 101q 2f 0s 0p], Dojo Toolkit 1.2 [0c 9225q 6f 0s 0p], script.aculo.us 1.2 [0c 366q 4f 0s 3p], Backbone.Marionette 1.1 [0c 2383q 0f 0s 0p], Zepto 1.1 [0c 319q 1f 0s 17p], Atlaskit 1.1 [0c 34q 0f 0s 1p], Zustand 1.0 [0c 311q 0f 0s 184p], Pinia 1.0 [0c 804q 0f 0s 36p], MobX 1.0 [0c 1894q 0f 0s 79p], Stimulus 1.0 [0c 410q 0f 0s 5p], AngularStrap 0.9 [0c 378q 0f 0s 0p], Mithril 0.9 [0c 260q 3f 0s 25p], Sencha Touch 0.9 [50c 4730q 0f 0s 0p], AlertifyJS 0.9 [0c 95q 1f 0s 0p], Marko 0.9 [0c 64q 2f 0s 1p], Ractive.js 0.8 [0c 433q 0f 0s 0p], Angular Formly 0.8 [0c 454q 0f 0s 0p], Backgrid 0.8 [0c 150q 0f 0s 0p], Backbone.LayoutManager 0.5 [0c 33q 0f 0s 0p]

## Race condition (5)

Astro 1.4 [0c 1q 2f 0s 79p], Emotion 1.4 [0c 29q 2f 0s 0p], Lit 1.3 [0c 0q 0f 0s 34p], Remix 1.1 [0c 0q 0f 0s 20p], Inferno 0.8 [0c 22q 7f 0s 2p]

## Heisenbug (9)

Preact 1.9 [0c 0q 0f 0s 16p], Polymer 1.5 [313c 0q 0f 0s 0p], Chosen 1.3 [0c 0q 0f 0s 0p], YUI 1.2 [299c 0q 0f 0s 3p], Shoelace 1.1 [0c 0q 0f 0s 0p], CHUI 0.8 [0c 3q 1f 0s 0p], Awesomplete 0.7 [0c 0q 1f 0s 0p], ChocolateChip-JS 0.6 [0c 0q 0f 0s 0p], Angular Gridster 0.5 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
