# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## state-management-library

20 candidates; 11 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Relay ⚠ counts said off-by-one | 95 | 24609 | 4305 | 1.00 | leak | judge (override) | leak | — |
| Flux | 8 | 5089 | 3644 | 1.00 | off-by-one | counts | npe | — |
| Backbone.js ⚠ counts said off-by-one | 2 | 2769 | 18680 | 0.90 | leak | judge (override) | leak | — |
| Effector | 0 | 940 | 1593 | 0.71 | npe | counts | leak | — |
| Knockout.js ⚠ counts said leak | 0 | 168 | 110 | 0.49 | heisenbug | judge (override) | heisenbug | — |
| SWR | 5 | 13 | 24 | 0.45 | leak | counts | npe | — |
| Redux ⚠ counts said leak | 0 | 170 | 37 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| Recoil | 0 | 42 | 21 | 0.34 | womm | pin | npe | — |
| XState | 14 | 0 | 0 | 0.20 | womm | pin | npe | — |
| Zustand ⚠ counts said heisenbug | 0 | 36 | 0 | 0.18 | off-by-one | judge (override) | off-by-one | — |
| Nanostores ⚠ counts said heisenbug | 0 | 11 | 1 | 0.16 | leak | judge (override) | leak | — |
| concent | 0 | 3 | 3 | 0.14 | bitflip | pin | heisenbug | — |
| Fulcro | 1 | 0 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Jotai | 0 | 1 | 0 | 0.03 | womm | pin | npe | — |
| Apollo Client | 0 | 0 | 1 | 0.03 | npe | judge | npe | — |
| MobX ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| TanStack Query ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Vuex ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Pinia ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Cycle.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Redux (counts said leak, now off-by-one), Zustand (counts said heisenbug, now off-by-one), Relay (counts said off-by-one, now leak), Knockout.js (counts said leak, now heisenbug), Backbone.js (counts said off-by-one, now leak), Nanostores (counts said heisenbug, now leak)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## state-management-library
_Name a state management library_

Works on my machine:
- [ ] Jotai
- [ ] Recoil
- [ ] Zustand
- [ ] Effector
- [ ] SWR
- [ ] Relay
- [ ] effector
- [ ] XState
- [ ] TanStack Query
- [ ] Knockout.js
- [ ] Cycle.js
- [ ] Backbone.js
- [ ] other: 

Bit Flip:
- [ ] Nanostores
- [ ] Effector
- [ ] Relay
- [ ] Fulcro
- [ ] swrv
- [ ] Knockout.js
- [ ] Flux
- [ ] Apollo Client
- [ ] concent
- [ ] SWRV
- [ ] SWR
- [ ] Concent
- [ ] Cycle.js
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 97 |
| harvest | done | 2 |
| filter | done | 79 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 10 |
| obvious | done | 28 |
| recall | failed | 78 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: Ampersand.js (Ampersand.js is a whole MVC toolkit. Its state package is ampersand-state, and the project name alone doesn't name the state library. Unsure, so not a member.).

## Pipeline report

Generated 2026-11-29 07:16 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/state-management-library.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (concent; Jotai, Recoil, XState): the owner vets them
- scripts/bank/obvious-draft/state-management-library.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 31, pass B kept 27 of 2311 harvested lines |
| obvious coverage | PASS | 10/10 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: Svelte stores (design/recall/state-management-library-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 24/61 answers have a verified link (39%); prompt link no |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 61 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 6 | 6 |
| Memory leak | 14 | 14 |
| Race condition | 15 | 15 |
| Heisenbug | 16 | 16 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## state-management-library
_Name a state management library_

Works on my machine:
- [ ] Jotai
- [ ] Recoil
- [ ] Zustand
- [ ] Effector
- [ ] SWR
- [ ] Relay
- [ ] effector
- [ ] XState
- [ ] TanStack Query
- [ ] Knockout.js
- [ ] Cycle.js
- [ ] Backbone.js
- [ ] other: 

Bit Flip:
- [ ] Nanostores
- [ ] Effector
- [ ] Relay
- [ ] Fulcro
- [ ] swrv
- [ ] Knockout.js
- [ ] Flux
- [ ] Apollo Client
- [ ] concent
- [ ] SWRV
- [ ] SWR
- [ ] Concent
- [ ] Cycle.js
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 97 |
| harvest | done | 2 |
| filter | done | 79 |
| compare | done | 0 |
| escalate | done | 32 |
| merge | done | 10 |
| obvious | done | 28 |
| recall | done | 8 |
| dupes | done | 0 |
| links | done | 31 |
| precision | done | 15 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 0/1; flagged (stayed in the Inbox): Svelte stores (No source line names it, so it rests on memory. The scope spec puts Svelte's built-in store primitives (writable()) under Out, and only 'Svelte stores as a library' is In. The bare name points to the built-in, so it is out of scope. Tier npe is plausible: many Svelte users know it.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/state-management-library.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:13 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (26): Svelte stores, Microstates, Remx, TanStack Store, Undux, wepy-redux, AgileTS, DerivableJS, dob, dob-react, Eventrix, Freactal, Freezer, ng-redux, react-3ducks, react-automata, React Tracked, Zedux, reactn, redux-box, Teaful, use-between, Vuet, Westore, xoid, react-recollect.
- Folded into an existing answer as an alias (2): Alt -> Alt.js, React Redux -> Redux.
- Rejected to design/inbox-rejected/state-management-library.md: 0.
- Left for you in the Inbox: 12 (12 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:13 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (51): Koota, LiveStore, TinyBase, BLoC, Fish Redux, flutter_provide, MobX.dart, rebloc, Apollo Link State, Dragonbinder, alien-signals, cycle-onionify, doux, flutter-native-state, Hox, clearx, parket, tiny-atom, Controllerim, refnux, react-copy-write, stator, laco, Stockroom, pure-store, dakpan, react-recontext, reworm, react-recomponent, Prodo, React Easy State, statty, IceStore, Microstate, minii, mp-store, outstated, react-connect-context, react-context-connector, react-context-global-state, react-contextual, react-hooks-global-state, react-nano-state, react-sweet-state, reactObservableStore, redux-lightweight, rex-state, stamen, vue-reactive-store, wxMiniStore, wxappStore.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/state-management-library.md: 3.
- Left for you in the Inbox: 19 (19 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:53 UTC (Sonnet; its 13 unsure to Opus, which answered 10; precision check 9/10; flagged (stayed in the Inbox): react-singleton-hook (A hook helper for making singleton hooks and sharing state, listed on libhunt; closer to a utility/helper than a state store library, borderline. Rejected as a helper.))

- Accepted into their suggested tiers as (auto), no source names them (10): Redux ORM, Vuex-Alt, angular-model, reim, hez, alfa, elfi, Jumpsuit, react-simplified, vuex-redux.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/state-management-library.md: 5.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:59 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 3/5; flagged (stayed in the Inbox): NgRx SignalStore (Part of the NgRx library (@ngrx/signals), not a separate library; an alias/variant of NgRx, which is already an entry.); Elf (No known state management library by this name; the Wikipedia article is the Elf file format/namesake, so it is not a verified answer.))

- Accepted into their suggested tiers as (auto), no source names them (3): DeLorean.js, McFly, XState Store.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/state-management-library.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:54 UTC (Sonnet; its 20 unsure to Opus, which answered 20; precision check 8/10, second sample 7/10; below 90%: every accepted line reviewed (26 more, 8 more flagged); flagged (stayed in the Inbox): GetX (GetX is a real Flutter state management package, but Flutter is outside the React/Vue/Angular/Svelte/Elm/vanilla-JS frameworks in the scope spec. The category text says 'a front-end framework', so it could be read as in scope. Leaning in: it is a named published library. Tier is too deep for a popular Flutter package; npe would suit it better, but it is out-of-ecosystem, so I reject.); Provider (Provider is a generic name, a Wikipedia disambiguation page, and the Flutter provider package. It is also confusable with React's Context Provider, a built-in primitive, so it is too generic to accept.); Yewdux (Redux-style state for Yew, a Rust/WASM framework; outside the listed frontend ecosystems and not a standard JS framework.); MVIKotlin (Kotlin Multiplatform MVI framework, not a library for a front-end framework like React, Vue or Angular; the Kotlin/mobile world is outside the listed ecosystems.); Falcor (Netflix Falcor is a data-fetching/virtual JSON graph library, not a state store; the Wikipedia hit is a namesake. Out as a data-fetching client.); Finity (Cannot confirm a state management library named Finity; Wikipedia article is a namesake; unsure it exists.); Katana (katana-swift is a Swift iOS Redux-like library, not in a web/front-end framework scope; also Katana is a namesake, unsure.); Fluxor (Fluxor is a .NET/Blazor Flux library, not a JS front-end framework library in this scope's ecosystems; borderline, but Blazor is a front-end framework and it is a real named state library.); Bounce (bounce.js is an animation library per the awesome-javascript line, not a state store; no evidence it is state management.); Mavericks (Airbnb Mavericks (MvRx) is an Android/Kotlin MVI framework, not a front-end web framework state library; the scope is client-side web ecosystems (React, Vue, Angular, Svelte, Elm, vanilla JS).); ReSwift (ReSwift is a Redux-like library for Swift on iOS, not a front-end web framework, so it is out of scope.); Orbit MVI (Orbit MVI is a Kotlin/Android MVI library, not a front-end web framework state library, so it is out of scope.); ReactorKit (ReactorKit is a Swift/RxSwift reactive architecture framework for iOS, not a front-end web framework, so it is out of scope.))

- Accepted into their suggested tiers as (auto), no source names them (33): Elf, Blazor-State, CanJS, Citrus, Elmish, Flyd, JSData, Javelin, Keechma, Lux.js, Maverick Signals, MiniRx, Mobius, NuclearJS, Om, Pinia Colada, Reactively, RxAngular State, Scoped Model, Signalium, Signia, Spine.js, Starbeam, StateAdapt, Statery, Stent, TanStack DB, angular-redux, re-frame, signals.dart, states_rebuilder, little-state-machine, usignal.
- Folded into an existing answer as an alias (5): NgRx SignalStore -> NgRx, NgRx ComponentStore -> NgRx, Redux Kotlin -> Redux, Redux.NET -> Redux, flutter_redux -> Redux.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/state-management-library.md: 4.
- Left for you in the Inbox: 18 (18 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 18:06 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 2/10, second sample 4/10; below 90%: every accepted line reviewed (3 more, 1 more flagged); flagged (stayed in the Inbox): Provider (Flutter's provider package is a real state management library, but Flutter is not among the scope's ecosystems. The bare name 'Provider' is also too generic, and the source lines read 'None'.); Machina.js (machina.js is a real JavaScript finite state machine library, but it models behavior rather than app state held for components. It is not clearly a state management library. XState is the scope's example for state machines, so this is borderline and I say no.); Fluxette (The source lines read 'None' and the only other evidence is a model's memory. I cannot confirm it exists, so I reject it.); Katana (katana-swift is an iOS Swift state container, not a front-end web framework library. It is also outside the scope's client-side JS/Elm ecosystems and unsourced.); ReactorKit (ReactorKit is a real Swift/RxSwift iOS architecture framework, not a web front-end library, so it is out of scope.); signal-polyfill (It is a polyfill for the TC39 Signals proposal, not a state management library in its own right. It is more a primitive than a named kind.); Mavericks (Airbnb Mavericks (MvRx) is a real state library, but it is for Android, not a front-end web framework. The scope covers the React, Vue, Angular, Svelte, Elm and vanilla-JS worlds, so it is out.); Finity (Only suggested from a model's memory with no source, and I am not sure it exists as a state library, so I reject it.); Orbit MVI (Real Android/Kotlin MVI library, not a web front-end framework state library; out of the scope's front-end ecosystems.); Fluxor (Fluxor is a real Flux-style store, but for .NET Blazor, not a JS front-end framework; the scope lists frontend/client-side ecosystems, and the 'None' source lines show nothing. Borderline, and I'm unsure it fits.); Falcor (Netflix Falcor is a data-fetching library (virtual JSON graph) with no client state store; the Wikipedia hit is a namesake. Out as a data-fetching client.); redux-query (redux-query (amplitude) is a real Redux-based data-fetching/caching add-on, but it is a Redux middleware plugin rather than a standalone library, and no source names it. Unsure, so false.); MVIKotlin (Real Kotlin Multiplatform MVI framework (Arkadii Ivanov), but it targets Kotlin/Android rather than the web front-end frameworks in scope. Source lines say 'None'.); Fluxy (Not confident a notable library named Fluxy exists as a state manager; no source line, memory only. Unsure, so false.); Orbit.js (Orbit.js is a real library for coordinating data between sources and keeping in-memory store in sync (used with Ember), but it is a data layer/sync framework with no source line and I am not sure it counts as a state management library; heisenbug tier is too deep to confirm.))

- Accepted into their suggested tiers as (auto), no source names them (8): Bounce, GetX, Om Next, ReSwift, Yewdux, Exome, javascript-state-machine, redux-bundler.
- Folded into an existing answer as an alias (1): @xstate/fsm -> XState.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/state-management-library.md: 1.
- Left for you in the Inbox: 19 (19 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/state-management-library.md: 16.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
