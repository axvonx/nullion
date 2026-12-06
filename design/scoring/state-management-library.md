# Scoring: state-management-library (Name a state management library)

59 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 12 (20%) | 12 | 0 |
| leak | 12 (20%) | 12 | 0 |
| race | 4 (7%) | 3 | 0 |
| heisenbug | 30 (51%) | 31 | 0 |

Same tier as today: 58/59 (98%).

## Off-by-one (1)

Redux 5.0 [0c 0q 1f 0s 0p]

## Null pointer exception (12)

Redux Toolkit 4.0* [0c 3650q 0f 0s 32p], Vuex 3.0* [0c 7767q 0f 0s 17p], MobX 3.0 [0c 1894q 0f 0s 79p], Zustand 2.8 [0c 311q 0f 0s 184p], TanStack Query 2.7 [0c 1737q 0f 0s 100p], NgRx 2.6 [0c 4546q 0f 0s 18p], Pinia 2.6 [0c 804q 0f 0s 0p], Reflux 2.5 [0c 0q 0f 0s 0p], Recoil 2.3 [0c 267q 3f 0s 0p], Flux 2.3 [0c 0q 3f 0s 0p], RTK Query 2.1 [0c 1059q 0f 0s 10p], Apollo Client 2.0 [0c 3390q 0f 0s 20p]

## Memory leak (12)

Knockout.js 1.8 [0c 20272q 0f 0s 21p], Backbone.js 1.8 [543c 20615q 0f 0s 31p], XState 1.8 [0c 151q 0f 0s 59p], Jotai 1.8 [0c 37q 0f 0s 43p], MobX State Tree 1.7 [0c 207q 0f 0s 1p], Relay 1.5 [0c 145q 2f 0s 0p], NGXS 1.2 [0c 548q 0f 0s 0p], Ember Data 1.1 [0c 5483q 0f 0s 0p], Akita 1.0 [0c 44q 1f 0s 0p], Ampersand.js 0.9 [0c 52q 0f 0s 0p], Cycle.js 0.9 [0c 117q 0f 0s 3p], Easy Peasy 0.8 [0c 50q 0f 0s 0p]

## Race condition (4)

Preact Signals 1.2 [0c 0q 0f 0s 19p], Alt.js 0.7 [0c 28q 0f 0s 0p], Overmind 0.6 [0c 0q 4f 3767s 0p], Baobab 0.5 [0c 0q 33f 0s 0p]

## Heisenbug (30)

SWR 1.8 [0c 0q 0f 0s 0p], Valtio 1.6 [0c 5q 0f 0s 9p], Rematch 1.4 [0c 0q 0f 0s 0p], Fluxible 1.3 [0c 0q 0f 0s 0p], Effector 1.3 [0c 0q 0f 0s 0p], Hookstate 1.2 [0c 5q 0f 0s 0p], concent 1.2 [0c 0q 0f 0s 0p], Unstated Next 1.1 [0c 0q 0f 0s 0p], Nanostores 1.1 [0c 7q 0f 0s 10p], Satcheljs 1.1 [0c 0q 0f 0s 0p], Unistore 1.0 [0c 0q 0f 0s 5p], Cerebral 1.0 [0c 0q 0f 0s 0p], Storeon 0.9 [0c 0q 0f 0s 0p], S.js 0.9 [0c 0q 0f 0s 0p], Robot 0.8 [0c 0q 0f 0s 0p], Fluxxor 0.8 [0c 0q 0f 0s 0p], Kea 0.8 [0c 0q 0f 0s 1p], Marty.js 0.8 [0c 8q 0f 0s 0p], Unstated 0.7 [0c 0q 0f 0s 0p], Redux-zero 0.7 [0c 0q 0f 0s 0p], Fulcro 0.7 [0c 5q 0f 0s 4p], Pullstate 0.6 [0c 0q 0f 0s 0p], Reatom 0.6 [0c 0q 0f 0s 1p], Stencil Store 0.6 [0c 0q 0f 0s 0p], Freezer.js 0.5 [0c 0q 0f 0s 0p], @cycle/state 0.4 [0c 0q 0f 0s 0p], Legend-State 0.4 [0c 0q 0f 0s 0p], mobx-keystone 0.4 [0c 0q 0f 0s 0p], Constate 0.0* [0c 0q 0f 0s 0p], dva 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
