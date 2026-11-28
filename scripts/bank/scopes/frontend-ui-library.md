# Scope: Name a front-end UI library
id: frontend-ui-library · by: claude (draft: the owner may veto any line)

A library that gives front-end code its building blocks: components, rendering, state, or styling for web interfaces. Counts for any JavaScript, TypeScript, or browser-side framework or component kit, whether it is a view layer, a component collection, a styling system, or a state-management layer used for UI. Covers current and historical libraries, and the named design systems that ship as libraries.

## Sub-kinds
- view and component libraries: React, Vue, Svelte, Preact, Inferno, Mithril, Ember, Angular
- meta-frameworks and rendering layers built on them: Next.js, Nuxt, Remix, SvelteKit, Gatsby, Astro
- component kits and design systems: Material UI, Bootstrap, Ant Design, Chakra UI, Carbon, Radix UI, shadcn/ui
- CSS and styling libraries: Tailwind CSS, Bulma, Foundation, Semantic UI, styled-components, Emotion
- state and data-binding libraries used for UI: Redux, MobX, Zustand, Knockout, Backbone
- DOM and utility libraries for UI work: jQuery, Zepto, Alpine.js, htmx, Stimulus, Lit
- widget and grid libraries: jQuery UI, ExtJS, Kendo UI, AG Grid, Dojo Toolkit, YUI
- historical and browser-era kits: Prototype.js, MooTools, Dojo, script.aculo.us, Scriptaculous

## In
- Any named JavaScript, TypeScript, or browser framework, library, or component collection used to build interfaces, whether or not it is still maintained.
- A library by its project name when that is how people say it (React, Bootstrap, jQuery).
- Named design systems that ship as a library a front-end developer installs (Material Design as Material UI, Carbon).
- Named web component standards and libraries (Lit, Stencil).

## Out
- A single API call, hook, directive, or function (useState, v-model, $.ajax, document.querySelector).
- Config files, build tools, and bundlers (Webpack, Vite, Parcel, Rollup, esbuild, Babel).
- Language or runtime names (JavaScript, TypeScript, Node.js, Deno, WebAssembly).
- Browser engines and standards (Blink, Gecko, WebKit, CSS Grid, HTML5).
- Native mobile, desktop, or game UI toolkits (SwiftUI, Jetpack Compose, Qt, Flutter, Unity UI).
- Design tools and handoff platforms (Figma, Sketch, Storybook, Zeplin).
- Icon sets and fonts (Font Awesome, Material Icons, Google Fonts) unless they ship as a component library.
- Generic words that are not a library name ("component library", "UI framework" alone).

## Examples
- off-by-one: jQuery, Bootstrap, React, Vue, Tailwind CSS
- npe: Backbone, Knockout, Ember, Svelte, Preact
- leak: Dojo Toolkit, ExtJS, MooTools, Redux, MobX
- race: Mithril, Inferno, Alpine.js, htmx, Stimulus
- heisenbug: Prototype.js, script.aculo.us, YUI, Semantic UI, Lit
