# Misaligned rows from align's full run (2026-12-27-reroute)

`scripts/bank/align-misaligned.py` (owner, 2026-12-09: "yes" to step 3). Two Sonnet calls per category judged each guess (alias / widen / subtitle / redirect); where they disagreed, Opus decided (the doc's route for a split). **Veto any line**: strike it or tell Claude the name.

1 alias, 8 redirect, 17 subtitle, 4 widened (dry run: nothing written).

## amd-microarchitecture: Name an AMD CPU microarchitecture

Subtitle: ~~(none)~~ → **Core designs like Zen or Bulldozer, not product lines like Ryzen or EPYC**

- Vermeer: **subtitle** — Vermeer is a product-line codename on shared Zen 3 dies; the line is principled but not inferable.

## architectural-pattern: Name an architectural pattern

Subtitle: ~~System-level styles, not class-level patterns like Singleton~~ → **System-level styles, not class-level patterns like Singleton or other GoF patterns**

- singleton: **subtitle** — The subtitle already names Singleton as excluded; the rule is right, so state it more generally.

## arm-core: Name an ARM core

Subtitle: ~~(none)~~ → **Core names only, like Cortex-A78; chips built on ARM like Apple M1 don't count**

- Apple M1 ★: **redirect (other)** — Opus tie-break: M1 is a chip with Firestorm and Icestorm cores; maps to several. (Sonnet: alias, then redirect)

## bluetooth-profile: Name a Bluetooth profile

- GATT ★: **alias of Generic Attribute Profile** — Opus tie-break: Acronym of the listed Generic Attribute Profile; subtitle should stop citing GATT. (Sonnet: alias, then widen)

## calculator: Name a calculator model (a physical one, not an app)

Subtitle: ~~(none)~~ → **Physical devices only; no abacuses or counting boards**

- abacus: **subtitle** — Prompt says physical calculator model; abacus is a device, not a model or line.

## classic-ai-program: Name an AI program from before 2012

Subtitle: ~~Named systems and toolkits, not techniques or assistant characters~~ → **Named systems and toolkits, not techniques, assistant characters or app features**

- Clippy: **subtitle** — Clippy is an Office feature; the subtitle's 'assistant characters' doesn't clearly cover it.

## collision-detection-algorithm: Name a collision detection algorithm

Subtitle: ~~(none)~~ → **Name a specific algorithm, not a technique; raycasting and similar names don't count**

- raycasting: **redirect (other)** — Ray queries are a different problem; subtitle already excludes rays, and it matches no listed answer.

## computational-geometry-algorithm: Name a computational geometry algorithm

Subtitle: ~~(none)~~ → **Algorithms only, not data structures (e.g. Graham scan, not a k-d tree)**

- k-d tree: **subtitle** — Player sees 'algorithm' prompt; a structure isn't a method, line is right but unstated.

## computer-port: Name a computer port or connector

Subtitle: ~~Physical plugs only; not Ethernet, PCIe or wireless~~ → **Physical external plugs only; not Ethernet, PCIe, internal slots or wireless**

- PCIe: **subtitle** — Prompt says 'connector'; subtitle already names PCIe, but internal bus slots need stating.

## cpu-side-channel-attack: Name a CPU side-channel attack

Subtitle: ~~A specific named attack, not a general technique or a fix~~ → **A specific named attack, not a family like cache attack, a general technique or a fix**

- cache attack: **redirect (family)** — Generic category covering many answers (Flush+Reload, Prime+Probe); subtitle already excludes general techniques.

## css-framework: Name a CSS framework

Subtitle: ~~Stylesheet kits, not React component libraries or build tools~~ → **Stylesheet kits, not React or other JS component libraries, or build tools**

- Material UI: **subtitle** — Subtitle names only React; MUI is a JS component set, so state it plainly.
- jQuery UI: **subtitle** — JS widget library with a theme; subtitle must exclude non-React JS sets too.

## documentation-generator: Name a documentation generator

- GitBook: **widened: new answer** — Opus tie-break: Legacy open-source GitBook CLI built docs from Markdown; mdBook was modeled on it. (Sonnet: subtitle, then redirect)

## domain-specific-language: Name a domain-specific language

Subtitle: ~~(none)~~ → **Data and config formats don't count**

- YAML: **subtitle** — YAML carries data, not instructions; players read it as config language.

## electronic-component: Name a component on a circuit board (e.g. a resistor), not PC hardware

Subtitle: ~~(none)~~ → **Single parts only, like a capacitor; no chips, PC hardware, or whole boards**

- GPU: **subtitle** — Complex chip and PC hardware; prompt only hints at PC exclusion, subtitle should state chips excluded.
- motherboard: **subtitle** — Prompt says not PC hardware, but whole boards rule needs stating.

## fuzzer: Name a fuzzer

Subtitle: ~~(none)~~ → **(none) Tools only, not programs: Burp Suite and OWASP ZAP don't count**

- Burp Suite ★: **redirect (program)** — Proxy/scanner suite, not a fuzzer; subtitle already excludes it
- OWASP ZAP: **redirect (program)** — Proxy/scanner suite, not a fuzzer; subtitle already excludes it

## ide: Name an IDE

Subtitle: ~~Not plain text editors or game engine editors~~ → **Not plain text editors or game engine editors; brand names like Unity don't count**

- unity: **redirect (brand)** — Unity is an engine brand; its editor is excluded and the subtitle already says so.

## instruction-set-architecture: Name an instruction set architecture

Subtitle: ~~(none)~~ → **Family names such as Apple Silicon don't count, only the architecture itself**

- Apple Silicon: **redirect (family)** — Family of SoCs implementing AArch64; maps to no single answer in particular.

## macos-command: Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux)

- dtrace: **widened: new answer** — Ships with macOS and isn't standard on Linux, so it fits the prompt's parenthetical.

## microprocessor: Name a microprocessor

Subtitle: ~~A chip or design, not a brand like Ryzen or Core i7~~ → **A chip or design, not a brand like Ryzen, Core i7 or Snapdragon**

- Snapdragon: **redirect (brand)** — Product line spanning many chips; Snapdragon X Elite already an answer, none in particular.
- Snapdragon 8 Gen 3: **widened: new answer** — Specific application-class SoC, like accepted Kirin, Exynos 2100, Dimensity 9000.

## storage-engine: Name a storage engine

Subtitle: ~~Engine under a database, not the server, a file system or a B-tree~~ → **Engine under a database, not a whole server like MySQL, a file system or a B-tree**

- Redis: **subtitle** — Redis is a server; subtitle should say servers excluded
- MongoDB: **subtitle** — MongoDB is a server; subtitle should say servers excluded

## stream-cipher: Name a stream cipher

Subtitle: ~~A named keystream cipher, not a block cipher or mode like AES-CTR~~ → **A named keystream cipher, not a block cipher or mode like AES-CTR or CTR/GCM**

- AES-CTR: **subtitle** — The subtitle already names AES-CTR as excluded, so the player can infer the rule.

## template-engine: Name a template engine

Subtitle: ~~Text-templating libraries, not CMSs, site builders or macro tools~~ → **Text-templating libraries, not CMSs, site builders, macro tools or macro processors**

- m4: **subtitle** — Opus tie-break: Macro processor; the subtitle already excludes macro tools, so keep that wording. (Sonnet: redirect, then subtitle)

## timekeeping-bug: Name a timekeeping bug

Subtitle: ~~Date, leap or rollover bugs, not time zones, DST or clock drift~~ → **Date, leap or rollover bugs only, not time zone, DST or clock drift bugs**

- timezone bug: **subtitle** — Subtitle already says 'not time zones', so the exclusion is inferable; but the guess is a fair miss.

## web-framework: Name a web framework

Subtitle: ~~Frameworks for building web apps, not CSS kits or CMSs~~ → **Frameworks for building web apps, not CSS kits (Bootstrap) or CMSs**

- Bootstrap: **subtitle** — Subtitle already says CSS kits excluded; Bootstrap is a CSS/UI kit, so rule stays

## windows-command: Name a Windows command

- regedit: **widened: new answer** — Typed at the prompt and has CLI switches; the bank already counts GUI-launched mstsc and cleanmgr.

★ named by both reader families unprompted, or missed by a real player.
