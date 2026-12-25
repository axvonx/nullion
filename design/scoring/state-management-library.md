# Scoring: state-management-library (Name a state management library)

192 answers (Bit Flip and Works on my machine left out); 11 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 15 (8%) | 16 | 0 |
| leak | 21 (11%) | 21 | 0 |
| race | 13 (7%) | 12 | 0 |
| heisenbug | 142 (74%) | 142 | 0 |

Same tier as today: 191/192 (99%).

## Off-by-one (1)

Redux 5.0 [0c 23291q 1f 0s 0p]

## Null pointer exception (15)

Redux Toolkit 4.0* [0c 3650q 0f 0s 32p], Vuex 3.0* [0c 7767q 0f 0s 17p], MobX 3.0 [0c 1894q 0f 0s 79p], Zustand 2.8 [0c 311q 0f 0s 184p], TanStack Query 2.7 [0c 1737q 0f 0s 100p], NgRx 2.6 [0c 4546q 0f 0s 18p], Pinia 2.6 [0c 804q 0f 0s 0p], Reflux 2.5 [0c 0q 0f 0s 0p], BLoC 2.5 [0c 0q 0f 0s 0p], Recoil 2.3 [0c 267q 3f 0s 0p], Flux 2.3 [0c 0q 3f 0s 0p], GetX 2.2 [0c 1600q 0f 0s 0p], RTK Query 2.1 [0c 1059q 0f 0s 10p], Apollo Client 2.0 [0c 3390q 0f 0s 20p], rebloc 2.0 [0c 0q 0f 0s 0p]

## Memory leak (21)

Riverpod 1.9 [0c 1349q 0f 0s 17p], Knockout.js 1.8 [0c 20272q 0f 0s 21p], Backbone.js 1.8 [543c 20615q 0f 0s 31p], XState 1.8 [0c 151q 0f 0s 59p], Jotai 1.8 [0c 37q 0f 0s 43p], MobX State Tree 1.7 [0c 207q 0f 0s 1p], Relay 1.5 [0c 145q 2f 0s 0p], re-frame 1.4 [0c 142q 0f 0s 0p], NGXS 1.2 [0c 548q 0f 0s 0p], Ember Data 1.1 [0c 5483q 0f 0s 0p], Elmish 1.1 [0c 65q 0f 0s 8p], Akita 1.0 [0c 44q 1f 0s 0p], Scoped Model 1.0 [0c 47q 0f 0s 0p], Ampersand.js 0.9 [0c 52q 0f 0s 0p], CanJS 0.9 [0c 225q 0f 0s 0p], Cycle.js 0.9 [0c 117q 0f 0s 3p], Easy Peasy 0.8 [0c 50q 0f 0s 0p], angular-redux 0.8 [0c 67q 0f 0s 0p], Spine.js 0.7 [0c 181q 1f 0s 0p], Mobius 0.6 [0c 35q 0f 0s 0p], JSData 0.4 [0c 58q 0f 0s 25p]

## Race condition (13)

The Elm Architecture 1.5 [0c 25q 0f 0s 0p], ng-redux 1.2 [0c 14q 0f 0s 0p], Preact Signals 1.2 [0c 0q 0f 0s 19p], ReSwift 1.0 [0c 25q 0f 0s 0p], Om Next 1.0 [0c 14q 0f 0s 0p], TanStack DB 0.9 [0c 0q 0f 0s 23p], Apollo Link State 0.8 [0c 24q 0f 0s 0p], Alt.js 0.7 [0c 28q 0f 3s 0p], Redux ORM 0.7 [0c 26q 0f 0s 0p], use-between 0.6 [0c 0q 0f 0s 70p], Overmind 0.6 [0c 0q 4f 3767s 0p], LiveStore 0.5 [0c 0q 0f 0s 26p], Baobab 0.5 [0c 0q 33f 0s 0p]

## Heisenbug (142)

Svelte stores 1.9 [0c 0q 0f 0s 5p], SWR 1.8 [0c 0q 0f 0s 0p], Valtio 1.6 [0c 5q 0f 0s 9p], react-context-global-state 1.6 [0c 0q 0f 0s 0p], Pinia Colada 1.6 [0c 0q 0f 0s 2p], Om 1.6 [0c 0q 0f 0s 0p], xoid 1.5 [0c 0q 0f 0s 1p], Westore 1.5 [0c 0q 0f 0s 0p], Reactively 1.4 [0c 0q 0f 0s 0p], Rematch 1.4 [0c 0q 0f 0s 0p], flutter_provide 1.4 [0c 0q 0f 0s 0p], TanStack Store 1.4 [0c 0q 0f 0s 0p], Fluxible 1.3 [0c 0q 0f 0s 0p], Effector 1.3 [0c 0q 0f 0s 0p], Hookstate 1.2 [0c 5q 0f 0s 0p], concent 1.2 [0c 0q 0f 0s 0p], react-sweet-state 1.2 [0c 0q 0f 0s 0p], react-recollect 1.2 [0c 0q 0f 0s 0p], Koota 1.2 [0c 0q 0f 0s 0p], states_rebuilder 1.2 [0c 0q 0f 0s 0p], Unstated Next 1.1 [0c 0q 0f 0s 0p], dob-react 1.1 [0c 0q 0f 0s 0p], Nanostores 1.1 [0c 7q 0f 0s 10p], signals.dart 1.1 [0c 0q 0f 0s 0p], MobX.dart 1.1 [0c 0q 0f 0s 0p], react-contextual 1.1 [0c 0q 0f 0s 0p], Satcheljs 1.1 [0c 0q 0f 0s 0p], Teaful 1.1 [0c 0q 0f 0s 0p], Exome 1.1 [0c 0q 0f 0s 0p], MiniRx 1.1 [0c 0q 0f 0s 0p], Hox 1.1 [0c 0q 0f 0s 0p], Fish Redux 1.0 [0c 0q 0f 0s 0p], react-3ducks 1.0 [0c 0q 0f 0s 0p], reactObservableStore 1.0 [0c 0q 0f 0s 0p], Vuet 1.0 [0c 0q 0f 0s 0p], Unistore 1.0 [0c 0q 0f 0s 5p], Undux 1.0* [0c 0q 0f 0s 0p], Elf 1.0* [0c 0q 0f 0s 0p], reactn 1.0* [0c 8q 0f 0s 1p], Cerebral 1.0 [0c 0q 0f 0s 0p], little-state-machine 1.0 [0c 0q 0f 0s 0p], Storeon 0.9 [0c 0q 0f 0s 0p], Vuex-Alt 0.9 [0c 0q 0f 0s 0p], angular-model 0.9 [0c 0q 0f 0s 0p], S.js 0.9 [0c 0q 0f 0s 0p], Microstates 0.9 [0c 0q 0f 0s 0p], Microstate 0.8 [0c 0q 0f 0s 0p], Robot 0.8 [0c 0q 0f 0s 0p], Fluxxor 0.8 [0c 0q 0f 0s 0p], Kea 0.8 [0c 0q 0f 0s 1p], NuclearJS 0.8 [0c 0q 0f 0s 0p], wxappStore 0.8 [0c 0q 0f 0s 0p], cycle-onionify 0.8 [0c 0q 0f 0s 0p], javascript-state-machine 0.8 [0c 0q 0f 0s 0p], React Tracked 0.8 [0c 0q 0f 0s 0p], Marty.js 0.8 [0c 8q 0f 0s 0p], react-context-connector 0.8 [0c 0q 0f 0s 0p], IceStore 0.8 [0c 0q 1f 0s 0p], usignal 0.8 [0c 0q 0f 0s 0p], TinyBase 0.7 [0c 0q 0f 0s 16p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
