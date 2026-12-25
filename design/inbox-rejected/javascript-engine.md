# Rejected from the javascript-engine Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Mocha (suggested: race) — Mocha is a test framework, not an engine (the original Mocha was Netscape's engine, but this line is the framework).
- ActionScript (suggested: leak) — ActionScript is a language, not an engine.
- Bun (suggested: leak) — Bun is a runtime built on JavaScriptCore; runtimes are out of scope.
- J2V8 (suggested: race) — J2V8 is Java bindings for V8, not an engine itself.
- Jaxer (suggested: race) — Jaxer is a server-side platform built on SpiderMonkey, not an engine.
- JaegerMonkey | JägerMonkey (suggested: race) — JaegerMonkey was a SpiderMonkey JIT compiler, an engine internal part.
- Nitro (suggested: race) — Nitro is the name of JavaScriptCore's JIT, an internal part.
- Spiderfire (suggested: heisenbug) — Spiderfire is a runtime built on SpiderMonkey, not an engine.
- StarlingMonkey (suggested: race) — StarlingMonkey is a WebAssembly component runtime built on SpiderMonkey.
- TraceMonkey (suggested: heisenbug) — TraceMonkey was a SpiderMonkey tracing JIT, an engine internal part.
- LLRT (suggested: leak) — LLRT is an AWS Lambda runtime built on QuickJS, not an engine.
- txiki.js (suggested: leak) — txiki.js is a runtime built on QuickJS, not an engine.
- WinterJS | wasmer/winterjs (suggested: race) — WinterJS is a server runtime built on SpiderMonkey, not an engine.
- workerd (suggested: leak) — workerd is Cloudflare's runtime built on V8, not an engine.

## 2026-12-07

- akakist (suggested: heisenbug) — GitHub user handle, not an engine name.
- bga (suggested: heisenbug) — Author handle, not an engine.
- bkil (suggested: heisenbug) — Author handle, not an engine.
- J2V8 | https://github.com/eclipsesource/J2V8 (suggested: heisenbug) — J2V8 is Java bindings for V8, not an engine itself.
- https://github.com/ferus-web/bali (suggested: heisenbug) — A URL, not a typeable name; the engine would be Bali.
- https://github.com/vercel-labs/scriptc (suggested: heisenbug) — A URL, not a typeable engine name.
- zoo.js.org (suggested: heisenbug) — A website domain, not an engine.

## 2026-12-18

- QJSEngine | https://doc.qt.io/qt-6/qjsengine.html (suggested: race) — Qt API class for embedding; the engine underneath is Qt's V4.

## 2026-12-23

- LambdaJS (suggested: race) — λJS is a core calculus and desugaring semantics, not a named engine.
- Adobe Flash Player 9 (suggested: leak) — A product, not an engine; the engine is Tamarin.
- Deno (suggested: leak) — Deno is a runtime built on V8.
- GraalVM (suggested: leak) — GraalVM is a platform; its JS engine is GraalJS.
- KHTML (suggested: race) — KHTML is a layout engine; its JS engine is KJS.
- Kinoma (suggested: heisenbug) — Kinoma is a company/platform; its engine XS is already listed.
- Node.js (suggested: off-by-one) — Node.js is a runtime, not an engine.
- V (suggested: race) — V is a fragment, probably of V8.

## 2026-12-24

- ESMeta (suggested: race) — ESMeta extracts and analyzes the spec; it is a tool, not an engine.

## 2026-12-25

- Continuum (suggested: heisenbug) — the precision check: Continuum is a JS implementation I cannot confirm exists as an engine; the Wikipedia page is only a disambiguation. Unsure, so reject.
- Photon (suggested: heisenbug) — the precision check: No source line names it and the Wikipedia 'Photon' article is a namesake (physics). I can't confirm a JavaScript engine called Photon exists, so I reject it.
- Bali (suggested: heisenbug) — the precision check: Bali is a Wikipedia namesake (island); the engine 'Bali' (Ladybird's/another JS engine) is not something I can confirm. Source lines show only 'None'. Unsure, so reject.
- NGS JavaScript Interpreter (suggested: heisenbug) — the precision check: NGS is a separate scripting language; I cannot confirm a JavaScript interpreter by this name. Unsure, so reject.
