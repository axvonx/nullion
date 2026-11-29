# Scope: Name a state management library
id: state-management-library · by: claude (draft: the owner may veto any line)

A library or named architecture that holds an app's client-side state and lets components read and update it, across the React, Vue, Angular, Svelte, Elm and vanilla-JS worlds, current or historical. Built-in framework primitives (React's useState, Vue's reactive(), Svelte's writable()) are not libraries. Both library names (Redux, MobX) and the named designs experts use for them (Flux, the Elm Architecture) count.

## Sub-kinds
- Flux-style stores: Redux, Redux Toolkit, Flux (Facebook's architecture), Reflux, Alt.js, Fluxxor, Flummox
- Observable and proxy stores: MobX, MobX State Tree, Valtio, Legend-State, Knockout.js observables
- Atomic and signal stores: Recoil, Jotai, Nanostores, Hookstate, Preact Signals, S.js
- Minimal hook stores: Zustand, Easy Peasy, Effector, Akita
- Framework-bound stores: Vuex and Pinia (Vue), NgRx (Angular), Svelte stores as a library, Ember's data layer
- State machines: XState, Robot, Cycle.js (its streams model app state)
- Server-state caches: TanStack Query (React Query), SWR, Apollo Client, RTK Query, Relay's store
- Historical: Backbone.js models and collections, the Elm Architecture (Elm 0.16 onward)

## In
- Libraries and named architectures from any frontend or client-side ecosystem, current or retired.
- A design when experts name it as a kind of state management (Flux, the Elm Architecture, the Redux pattern).
- A library by its package or project name when that is how people say it (Redux, Pinia, Zustand).

## Out
- Built-in framework APIs and their calls: React's useState and useReducer, Vue's reactive() and ref(), Svelte's writable(), Angular's BehaviorSubject.
- Single API calls and helpers: createSlice, useStore, defineStore, connect, mapState.
- Data-fetching clients with no state store: axios, ky, superagent, fetch wrappers.
- Form, router and validation libraries (Formik, React Hook Form, VeeValidate, react-router, vue-router), even though they hold state.
- Immutability and utility libraries (Immer, Immutable.js, lodash, Ramda), even when Redux uses them.
- Persistence and storage (redux-persist, localforage, IndexedDB wrappers) and databases (Redis, PostgreSQL).
- Generic patterns with no library behind them ("singleton", "global variable", "observer pattern").
- One team's own store module or hook.

## Examples
- off-by-one: Redux, Zustand, MobX, Vuex, Pinia
- npe: Recoil, Jotai, XState, NgRx, Valtio
- leak: Akita, Nanostores, Hookstate, Effector, Legend-State
- race: Reflux, Alt.js, Robot, the Elm Architecture, Preact Signals
- heisenbug: Knockout.js, Cycle.js, S.js, Flummox, Fluxxor
