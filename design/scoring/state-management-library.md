# Scoring: state-management-library (Name a state management library)

60 answers (Bit Flip and Works on my machine left out); 4 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 12 (20%) | 13 | 0 |
| leak | 12 (20%) | 11 | 0 |
| race | 4 (7%) | 4 | 0 |
| heisenbug | 31 (52%) | 31 | 0 |

Same tier as today: 59/60 (98%).

## Off-by-one (1)

Redux 5.0 [0c 0q 1f 0s]

## Null pointer exception (12)

Redux Toolkit 4.0* [0c 3650q 0f 0s], Vuex 3.0* [0c 7767q 0f 0s], MobX 3.0 [0c 1894q 0f 0s], Zustand 2.8 [0c 311q 0f 0s], TanStack Query 2.7 [0c 1737q 0f 0s], NgRx 2.6 [0c 4546q 0f 0s], Pinia 2.6 [0c 804q 0f 0s], Reflux 2.5 [0c 0q 0f 0s], Recoil 2.3 [0c 267q 3f 0s], Flux 2.3 [0c 0q 3f 0s], RTK Query 2.1 [0c 1059q 0f 0s], Apollo Client 2.0 [0c 3390q 0f 0s]

## Memory leak (12)

Knockout.js 1.8 [0c 20272q 0f 0s], Backbone.js 1.8 [543c 20615q 0f 0s], XState 1.8 [0c 151q 0f 0s], Jotai 1.8 [0c 37q 0f 0s], MobX State Tree 1.7 [0c 207q 0f 0s], Relay 1.5 [0c 145q 2f 0s], NGXS 1.2 [0c 548q 0f 0s], Ember Data 1.1 [0c 5483q 0f 0s], Akita 1.0 [0c 44q 1f 0s], Ampersand.js 0.9 [0c 52q 0f 0s], Cycle.js 0.9 [0c 117q 0f 0s], Easy Peasy 0.8 [0c 50q 0f 0s]

## Race condition (4)

The Elm Architecture 1.5 [0c 25q 0f 0s], Alt.js 0.7 [0c 28q 0f 0s], Overmind 0.6 [0c 0q 4f 3767s], Baobab 0.5 [0c 0q 33f 0s]

## Heisenbug (31)

SWR 1.8 [0c 0q 0f 0s], Valtio 1.6 [0c 5q 0f 0s], Rematch 1.4 [0c 0q 0f 0s], Fluxible 1.3 [0c 0q 0f 0s], Effector 1.3 [0c 0q 0f 0s], Hookstate 1.2 [0c 5q 0f 0s], Preact Signals 1.2 [0c 0q 0f 0s], Unstated Next 1.1 [0c 0q 0f 0s], Nanostores 1.1 [0c 7q 0f 0s], Satcheljs 1.1 [0c 0q 0f 0s], Unistore 1.0 [0c 0q 0f 0s], Cerebral 1.0 [0c 0q 0f 0s], Storeon 0.9 [0c 0q 0f 0s], S.js 0.9 [0c 0q 0f 0s], Robot 0.8 [0c 0q 0f 0s], Fluxxor 0.8 [0c 0q 0f 0s], Kea 0.8 [0c 0q 0f 0s], Marty.js 0.8 [0c 8q 0f 0s], Unstated 0.7 [0c 0q 0f 0s], Redux-zero 0.7 [0c 0q 0f 0s], Fulcro 0.7 [0c 5q 0f 0s], Pullstate 0.6 [0c 0q 0f 0s], Reatom 0.6 [0c 0q 0f 0s], Stencil Store 0.6 [0c 0q 0f 0s], Freezer.js 0.5 [0c 0q 0f 0s], @cycle/state 0.4 [0c 0q 0f 0s], Legend-State 0.4 [0c 0q 0f 0s], mobx-keystone 0.4 [0c 0q 0f 0s], Flummox 0.3 [0c 0q 1f 6s], Constate 0.0* [0c 0q 0f 0s], dva 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
