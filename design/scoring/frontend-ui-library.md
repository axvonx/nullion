# Scoring: frontend-ui-library (Name a front-end UI library)

262 answers (Bit Flip and Works on my machine left out); 1 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (2%) | 5 | 0 |
| npe | 21 (8%) | 22 | 0 |
| leak | 96 (37%) | 95 | 0 |
| race | 15 (6%) | 15 | 0 |
| heisenbug | 125 (48%) | 125 | 0 |

Same tier as today: 261/262 (100%).

## Off-by-one (5)

jQuery 6.0* [2493c 1034835q 0f 0s 1058p], Bootstrap 5.5 [4405c 103106q 4f 0s 0p], React 5.4 [13686c 476755q 2f 0s 255p], Vue 4.7 [3817c 107354q 2f 212493s 308p], Tailwind CSS 4.5 [2433c 9518q 4f 0s 677p]

## Null pointer exception (21)

Material UI 4.3 [0c 22630q 0f 0s 128p], AngularJS 4.3 [2058c 304119q 3f 0s 112p], Ant Design 3.4 [0c 5249q 0f 0s 0p], Angular Material 2.9 [0c 19707q 0f 0s 0p], shadcn/ui 2.8 [0c 100q 2f 0s 766p], Svelte 2.7 [3123c 5858q 0f 0s 6p], jQuery UI 2.7 [238c 39751q 4f 11331s 18p], Element UI 2.7 [0c 622q 0f 0s 2p], Chakra UI 2.7 [0c 756q 0f 0s 22p], styled-components 2.6 [0c 4599q 0f 0s 99p], Vuetify 2.6 [0c 9141q 0f 0s 18p], Ionic 2.5 [0c 48676q 0f 0s 0p], Next.js 2.3 [9298c 40766q 0f 0s 4083p], Backbone 2.3 [543c 20615q 0f 0s 31p], Redux 2.3 [656c 0q 1f 0s 0p], Bulma 2.2 [0c 937q 0f 0s 2p], Foundation 2.1 [0c 5129q 0f 0s 0p], Mantine 2.0 [0c 169q 0f 0s 49p], Element Plus 2.0 [0c 135q 0f 0s 0p], Semi Design 2.0 [0c 0q 0f 0s 0p], Blazor 1.7 [1851c 13805q 0f 0s 285p]^

## Memory leak (96)

Materialize 2.0 [0c 3568q 0f 0s 0p], AG Grid 1.9 [0c 4962q 0f 0s 41p], Ant Design Vue 1.9 [0c 51q 0f 0s 0p], Carbon 1.9 [0c 70q 2f 0s 7p], Alpine.js 1.9 [0c 1051q 31f 0s 115p], Ember 1.9 [661c 23979q 0f 0s 29p], DaisyUI 1.8 [0c 143q 0f 0s 152p], Fluent UI 1.8 [0c 431q 0f 0s 7p], Blueprint.js 1.8 [0c 141q 0f 0s 5p], BootstrapVue 1.8 [0c 1654q 0f 0s 1p], SolidJS 1.8 [0c 276q 0f 0s 215p], Semantic UI 1.8 [0c 2749q 0f 0s 8p], Nuxt 1.8 [856c 12684q 0f 0s 336p], Radix UI 1.7 [0c 68q 2f 0s 37p], Vuex 1.7 [0c 7767q 0f 0s 17p], NextUI 1.7 [0c 84q 0f 0s 11p], Knockout 1.7 [0c 20272q 0f 0s 21p], SvelteKit 1.7 [0c 2738q 0f 0s 447p], UIkit 1.7 [0c 12123q 0f 0s 0p], Gatsby 1.7 [309c 5966q 0f 0s 7p], Kendo UI 1.7 [0c 16832q 0f 0s 2p], Lightbox 1.6 [0c 2451q 1f 0s 0p], Angular UI Bootstrap 1.6 [0c 4653q 0f 0s 0p], Quasar 1.6 [0c 1445q 1f 0s 3p], Headless UI 1.6 [0c 169q 0f 0s 22p], Flowbite 1.5 [0c 177q 0f 0s 19p], jQuery Mobile 1.5 [0c 22550q 2f 0s 2p], Buefy 1.5 [0c 256q 0f 0s 1p], PrimeNG 1.5 [0c 4606q 0f 0s 9p], Astro 1.4 [0c 594q 2f 0s 79p], Bootstrap Select 1.4 [0c 593q 0f 0s 0p], PrimeVue 1.4 [0c 311q 0f 0s 18p], ExtJS 1.4 [597c 24889q 0f 0s 25p], Recoil 1.4 [0c 267q 3f 0s 2p], PrimeReact 1.4 [0c 346q 0f 0s 7p], Pure.css 1.4 [0c 62q 5f 0s 4p], Stencil 1.3 [0c 772q 2f 0s 4p], Vaadin 1.3 [0c 6974q 0f 0s 28p], Lit 1.3 [0c 680q 0f 0s 34p], htmx 1.3 [1687c 500q 1f 0s 1474p], Bootbox 1.3 [0c 459q 0f 0s 0p], Framework7 1.2 [0c 874q 0f 0s 3p], Prototype.js 1.2 [0c 2767q 3f 0s 10p], Meteor 1.2 [0c 29106q 2f 0s 15p], Riot 1.2 [0c 226q 0f 0s 4p], MooTools 1.2 [334c 2579q 2f 0s 0p], App Framework 1.2 [0c 101q 2f 0s 0p], Dojo Toolkit 1.2 [0c 9225q 6f 0s 0p], Polaris 1.2 [0c 100q 0f 0s 6p], script.aculo.us 1.2 [0c 366q 4f 0s 3p], Backbone.Marionette 1.1 [0c 2383q 0f 0s 0p], Zepto 1.1 [0c 319q 1f 0s 17p], UI5 Web Components 1.1 [0c 30q 0f 0s 0p], OpenUI5 1.1 [95c 7057q 1f 0s 3p], React-Admin 1.1 [0c 1825q 0f 0s 0p], Atlaskit 1.1 [0c 34q 0f 0s 1p], Google Closure Library 1.1 [0c 531q 0f 0s 6p], Google Web Toolkit 1.0 [696c 20823q 0f 0s 9p], Webix 1.0 [57c 315q 0f 0s 1p], Zustand 1.0 [0c 311q 0f 0s 184p] ...

## Race condition (15)

PatternFly 1.6 [0c 22q 0f 0s 1p], Alpine AJAX 1.5 [0c 0q 0f 0s 22p], Emotion 1.4 [0c 29q 2f 0s 0p], USWDS 1.3 [0c 5q 0f 0s 22p], Base Web 1.2 [0c 19q 0f 0s 0p], Remix 1.1 [0c 0q 0f 0s 20p], Skeleton 1.1 [0c 21q 2f 0s 3p], SolidStart 0.9 [0c 10q 0f 0s 27p], petite-vue 0.8 [0c 18q 0f 0s 10p], Bento DS 0.8 [0c 15q 3f 0s 0p], Inferno 0.8 [0c 22q 7f 0s 2p], Mojito 0.8 [0c 10q 0f 0s 0p], Glow 0.7 [0c 0q 28f 0s 0p], Stitches 0.5 [0c 11q 0f 0s 0p], Unpoly 0.5 [0c 11q 0f 0s 33p]

## Heisenbug (125)

NG-ZORRO 1.9 [0c 0q 0f 0s 0p], Preact 1.9 [0c 0q 0f 0s 16p], Vant 1.7 [0c 2q 0f 0s 0p], Polymer 1.5 [313c 0q 0f 0s 0p], Primer 1.5 [0c 0q 1f 0s 3p], React Spectrum 1.5 [0c 0q 0f 0s 0p], Clarity 1.5 [0c 0q 0f 0s 0p], Atlassian Design System 1.4 [0c 0q 0f 0s 1p], Arco Design 1.4 [0c 0q 0f 0s 0p], GOV.UK Design System 1.4 [0c 0q 0f 0s 9p], Grommet 1.4 [0c 0q 0f 0s 0p], Chosen 1.3 [0c 0q 0f 0s 0p], VanJS 1.3 [0c 1q 0f 0s 7p], Elm 1.3 [0c 0q 0f 0s 0p], jQWidgets 1.3 [57c 0q 0f 0s 1p], Salesforce Lightning Design System 1.3 [0c 0q 0f 0s 7p], Amplify UI 1.3 [0c 0q 0f 0s 0p], TDesign 1.3 [0c 0q 0f 0s 0p], YUI 1.2 [299c 0q 0f 0s 3p], MUI Base UI 1.2 [0c 3q 0f 0s 3p], Vue Design System 1.1 [0c 0q 0f 0s 0p], Untitled UI 1.1 [0c 0q 0f 0s 3p], Closure Library 1.1 [0c 0q 0f 0s 0p], Evergreen 1.1 [252c 0q 0f 0s 0p], Shoelace 1.1 [0c 0q 0f 0s 0p], Aurelia 1.1 [0c 0q 1f 0s 0p], Marvel Styleguide 1.1 [0c 0q 0f 0s 0p], Bolt Design System 1.1 [0c 0q 0f 0s 0p], GOV.UK Frontend 1.1 [0c 0q 0f 0s 1p], Naive UI 1.0 [0c 6q 0f 0s 1p], Elastic UI Framework 1.0 [0c 0q 0f 0s 0p], SAP Fundamental 1.0 [0c 0q 0f 0s 0p], Turbo 1.0 [158c 0q 9f 0s 0p], Blaze 0.9 [0c 0q 13f 0s 0p], Zendesk Garden 0.9 [0c 0q 0f 0s 0p], Workday Canvas Kit 0.9 [0c 0q 0f 0s 0p], Twilio Paste 0.9 [0c 0q 2f 0s 0p], Grafana UI 0.8 [0c 0q 1f 0s 5p], Duet Design System 0.8 [0c 0q 1f 0s 0p], CHUI 0.8 [0c 3q 1f 0s 0p], Système de design de l'État (DSFR) 0.8 [0c 0q 0f 0s 2p], Ring UI 0.8 [0c 0q 0f 0s 0p], Vanilla Framework 0.8 [0c 0q 0f 0s 0p], Forma 36 0.8 [0c 0q 0f 0s 0p], Braid Design System 0.8 [0c 0q 1f 0s 0p], Oracle Redwood 0.7 [0c 0q 1f 0s 0p], Wix Style React 0.7 [0c 0q 0f 0s 0p], Rico 0.7 [0c 0q 0f 0s 0p], Coinbase Design System 0.7 [0c 0q 0f 0s 0p], Bootstrap Italia 0.7 [0c 0q 0f 0s 0p], AWS Cloudscape Design System 0.7 [0c 0q 0f 0s 0p], Awesomplete 0.7 [0c 0q 1f 0s 0p], Basis Design System 0.7 [0c 0q 0f 0s 0p], Mineral UI 0.6 [0c 0q 0f 0s 0p], Fresh 0.6 [0c 0q 0f 0s 0p], Fluid Design System 0.6 [0c 0q 0f 0s 0p], Pinterest Gestalt 0.6 [0c 0q 0f 0s 0p], U.S. CMS.gov Design System 0.6 [0c 0q 0f 0s 0p], ChocolateChip-JS 0.6 [0c 0q 0f 0s 0p], Ontario Design System 0.6 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
