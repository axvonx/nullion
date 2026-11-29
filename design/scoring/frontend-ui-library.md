# Scoring: frontend-ui-library (Name a front-end UI library)

77 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (6%) | 5 | 0 |
| npe | 15 (19%) | 16 | 0 |
| leak | 43 (56%) | 42 | 0 |
| race | 3 (4%) | 3 | 0 |
| heisenbug | 11 (14%) | 11 | 0 |

Same tier as today: 76/77 (99%).

## Off-by-one (5)

jQuery 6.0* [2493c 1034835q 0f 0s], Bootstrap 5.5 [4405c 103106q 4f 0s], React 5.4 [13686c 476755q 2f 0s], Vue 4.7 [3817c 107354q 2f 212493s], Tailwind CSS 4.5 [2433c 9518q 4f 0s]

## Null pointer exception (15)

Material UI 4.3 [0c 22630q 0f 0s], AngularJS 4.3 [2058c 304119q 3f 0s], Ant Design 3.4 [0c 5249q 0f 0s], Angular Material 2.9 [0c 19707q 0f 0s], shadcn/ui 2.8 [0c 100q 2f 0s], Svelte 2.7 [3123c 5858q 0f 0s], jQuery UI 2.7 [238c 39751q 4f 11331s], Chakra UI 2.7 [0c 756q 0f 0s], styled-components 2.6 [0c 4599q 0f 0s], Next.js 2.3 [9298c 40766q 0f 0s], Backbone 2.3 [543c 20615q 0f 0s], Redux 2.3 [656c 0q 1f 0s], Bulma 2.2 [0c 937q 0f 0s], Foundation 2.1 [0c 5129q 0f 0s], Blazor 1.7 [1851c 13805q 0f 0s]^

## Memory leak (43)

AG Grid 1.9 [0c 4962q 0f 0s], Carbon 1.9 [0c 70q 2f 0s], Alpine.js 1.9 [0c 1051q 31f 0s], Ember 1.9 [661c 23979q 0f 0s], SolidJS 1.8 [0c 276q 0f 0s], Semantic UI 1.8 [0c 2749q 0f 0s], Nuxt 1.8 [856c 12684q 0f 0s], Radix UI 1.7 [0c 68q 0f 0s], Vuex 1.7 [0c 7767q 0f 0s], Knockout 1.7 [0c 20272q 0f 0s], SvelteKit 1.7 [0c 2738q 0f 0s], Gatsby 1.7 [309c 5966q 0f 0s], Kendo UI 1.7 [0c 16832q 0f 0s], Angular UI Bootstrap 1.6 [0c 4653q 0f 0s], Bootstrap Select 1.4 [0c 593q 0f 0s], ExtJS 1.4 [597c 24889q 0f 0s], Recoil 1.4 [0c 267q 3f 0s], Pure.css 1.4 [0c 62q 0f 0s], Stencil 1.3 [0c 772q 2f 0s], htmx 1.3 [1687c 500q 1f 0s], Bootbox 1.3 [0c 459q 0f 0s], Prototype.js 1.2 [0c 2767q 3f 0s], Riot 1.2 [0c 226q 0f 0s], MooTools 1.2 [334c 2579q 2f 0s], App Framework 1.2 [0c 101q 2f 0s], Dojo Toolkit 1.2 [0c 9225q 6f 0s], script.aculo.us 1.2 [0c 366q 4f 0s], Backbone.Marionette 1.1 [0c 2383q 0f 0s], Zepto 1.1 [0c 319q 1f 0s], Atlaskit 1.1 [0c 34q 0f 0s], Zustand 1.0 [0c 311q 0f 0s], Pinia 1.0 [0c 804q 0f 0s], MobX 1.0 [0c 1894q 0f 0s], Stimulus 1.0 [0c 410q 0f 0s], AngularStrap 0.9 [0c 378q 0f 0s], Mithril 0.9 [0c 260q 3f 0s], Sencha Touch 0.9 [50c 4730q 0f 0s], AlertifyJS 0.9 [0c 95q 1f 0s], Marko 0.9 [0c 64q 2f 0s], Ractive.js 0.8 [0c 433q 0f 0s], Angular Formly 0.8 [0c 454q 0f 0s], Backgrid 0.8 [0c 150q 0f 0s], Backbone.LayoutManager 0.5 [0c 33q 0f 0s]

## Race condition (3)

Emotion 1.4 [0c 29q 2f 0s], Inferno 0.8 [0c 22q 7f 0s], Hyperapp 0.6 [0c 15q 0f 0s]

## Heisenbug (11)

Preact 1.9 [0c 0q 0f 0s], Polymer 1.5 [313c 0q 0f 0s], Astro 1.4 [0c 1q 2f 0s], Chosen 1.3 [0c 0q 0f 0s], Lit 1.3 [0c 0q 0f 0s], YUI 1.2 [299c 0q 0f 0s], Remix 1.1 [0c 0q 0f 0s], Shoelace 1.1 [0c 0q 0f 0s], CHUI 0.8 [0c 3q 1f 0s], Awesomplete 0.7 [0c 0q 1f 0s], Angular Gridster 0.5 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
