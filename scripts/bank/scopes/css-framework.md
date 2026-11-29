# Scope: Name a CSS framework
id: css-framework · by: claude (draft: the owner may veto any line)

A named stylesheet or toolkit that styles and lays out web pages without the author writing CSS from scratch, on any era of the web: component kits, grid systems, utility-class sets, classless defaults, and the CSS of a company's design system when it has a name of its own. The question means the framework as a whole, not one of its classes, properties or config files.

## Sub-kinds
- component kits: Bootstrap, Bulma, Foundation, Semantic UI, UIkit, Materialize, Spectre.css
- utility-first: Tailwind CSS, Tachyons, Basscss, Windi CSS
- grid systems: Skeleton, Pure, 960 Grid System, YUI CSS
- minimal and small kits: Milligram, Mini.css, Chota, Halfmoon
- classless defaults: Sakura, Tacit, Concrete, Picnic CSS, Water.css
- design-system CSS: Primer CSS (GitHub), Carbon (IBM)
- historical: Blueprint CSS, YUI CSS, Compass (as a Sass-based kit)

## In
- Any CSS framework or toolkit with its own name, current or historical, counted the same whether it is famous or obscure.
- Its project name and the short form people say (Bootstrap, Tailwind, Materialize), and its major versions as aliases of that name.
- Design-system CSS that ships as a usable stylesheet under its own name (Primer CSS, Carbon).

## Out
- React, Vue and Angular component libraries (MUI, Chakra UI, Ant Design, Element): they are JavaScript component sets, not stylesheets players would call a CSS framework. Ruled by the owner's rule for framework-only answers, not yet approved.
- Preprocessors and build tools (Sass, Less, Stylus, PostCSS): they compile CSS, they don't style pages.
- CSS-in-JS libraries (styled-components, Emotion).
- Resets and normalizers (normalize.css, Reset CSS): one job, not a framework.
- Individual CSS specs and layout modes (Flexbox, CSS Grid, "the grid system" as a concept).
- Class names, config files and plugins (`.container`, `.btn-primary`, `tailwind.config.js`, `@tailwindcss/forms`).

## Examples
- off-by-one: Bootstrap, Tailwind CSS, Bulma, Foundation, Materialize
- npe: Pure, Milligram, Skeleton, Semantic UI, UIkit
- leak: Tachyons, Spectre.css, Primer CSS
- race: Basscss, Mini.css, Halfmoon, Chota
- heisenbug: Tacit, Concrete, Picnic CSS, Sakura
