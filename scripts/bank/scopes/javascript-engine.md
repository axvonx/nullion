# Scope: Name a JavaScript engine
id: javascript-engine · by: claude (draft: the owner may veto any line)

A JavaScript engine is the program that parses and runs JavaScript, known by its own name: a browser engine, an embedded interpreter, a server-side or research implementation, or a historical one. Count an engine by the name its project or its users give it, and only when that name appears in a real codebase, its docs or a paper. The language, the spec, browsers, runtimes built on an engine, and the engine's internal parts are not engines.

## Sub-kinds
- Browser engines: V8 (Chrome, Edge, Node.js), SpiderMonkey (Firefox), JavaScriptCore (Safari, WebKit), Chakra and ChakraCore (Edge, IE9+), KJS (Konqueror), Carakan and Futhark (Opera)
- Embedded and mobile: Hermes (React Native), JerryScript (IoT), XS (Moddable), Duktape, Espruino, QuickJS (Fabrice Bellard)
- Java and .NET hosts: Rhino (Mozilla), Nashorn (JDK 8 to 14), GraalJS (GraalVM), Jint (.NET)
- Go and Rust implementations: Goja and Otto (Go), Boa (Rust)
- Reference and research: Engine262 (spec-based JavaScript engine), Kiesel
- Legacy Windows: JScript (Windows Script Host, IE)

## In
- Any engine, current or historical, in a browser, on a device, in a server, or as a standalone project.
- An engine by its project name when that is how people say it (V8, SpiderMonkey, Hermes).
- Engines embedded in a host application, such as Nashorn in the JDK or Rhino in Java.

## Out
- JavaScript and ECMAScript: the language and the specification, not an implementation.
- Runtimes built on an engine: Node.js, Deno, Bun, Electron. Their engine counts (V8, JavaScriptCore).
- Browsers: Chrome, Firefox, Safari, Edge.
- Engine internals: tiers and compilers such as Ignition, TurboFan, Sparkplug, IonMonkey, and the Baseline and FTL tiers.
- Transpilers and bundlers: Babel, TypeScript, esbuild, webpack.
- Frameworks and libraries: React, jQuery.
- Flags, API calls and version modes: `--harmony`, ES2024 mode, `process.versions.v8`.

## Examples
- off-by-one: V8, SpiderMonkey, JavaScriptCore
- npe: Hermes, QuickJS, Rhino
- leak: Duktape, KJS, JerryScript
- race: ChakraCore, Carakan, Futhark
- heisenbug: Engine262, Boa, Goja
