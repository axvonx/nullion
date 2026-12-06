# Scope: Name a JavaScript built-in
id: javascript-builtin · by: claude (draft: the owner may veto any line)

A built-in object, function, method or value that the ECMAScript specification (ECMA-262, and its Intl companion ECMA-402) defines, available in any conforming engine without importing anything. Constructors, namespace objects, global functions, global value properties, and static and prototype methods all count, including deprecated Annex B legacy items. Anything supplied by a host environment (browser, DOM, Node.js) does not count, even when it is a global in every engine. Keywords, operators and literals are not built-ins.

## Sub-kinds
- global constructors: the spec's constructor objects such as Object, Function, Array, String, Number, Boolean, BigInt, Symbol, Date, RegExp, Map, Set, WeakMap, WeakRef, Promise, Proxy, ArrayBuffer, DataView, and typed arrays like Uint8Array
- namespace objects: non-constructor global objects such as Math, JSON, Reflect, Atomics and Intl
- error types: Error, TypeError, RangeError, SyntaxError, ReferenceError, EvalError, URIError, AggregateError
- global functions: parseInt, parseFloat, isNaN, isFinite, eval, encodeURIComponent, decodeURI
- global value properties: NaN, Infinity, undefined, globalThis
- static methods: methods on a built-in itself, such as Array.from, Object.keys, Promise.all, Math.max, JSON.stringify
- prototype methods: methods on built-in instances, such as Array.prototype.flat, push, map, toString, String.prototype.padStart
- Annex B legacy items: escape, unescape, substr, getYear, String.prototype.anchor, __proto__

## In
- Qualified method names (Array.prototype.flat, Array.from) and bare unambiguous names (flat, push, map, toString). A bare name matches if it exists on any spec built-in.
- Function, Object and TypeError: they are spec built-ins.
- undefined, NaN, Infinity and globalThis: they are global value properties of the global object, not keywords or literals.
- Lowercase primitive type names (string, number, boolean, bigint, symbol) only as aliases for their constructors (String, Number, Boolean, BigInt, Symbol).
- Intl and its members (Intl.DateTimeFormat, Intl.Segmenter).
- Annex B legacy items, even though deprecated.

## Out
- console and console.log: defined by the WHATWG Console Standard, not ECMAScript. This stays Out unless the owner widens the Accepts line.
- setTimeout, setInterval, queueMicrotask, structuredClone: host-defined (HTML or Node), not in ECMA-262. Same ruling as console.
- Browser, DOM and web platform APIs: document, window, alert, fetch, localStorage, URL, TextEncoder, WebAssembly.
- Node.js globals and modules: process, Buffer, require, fs, path.
- Keywords, operators and literals: typeof, let, new, async, await, class, null, true, false. null is a literal, not a global property, so it is Out, whereas undefined is In.
- Lowercase type names as standalone concepts, such as "string" meaning the type rather than String.
- User-defined or library names: lodash's map, jQuery's $, a custom Stack class.
- Proposal-stage features not yet in the spec, unless an engine ships them as part of ECMA-262 or ECMA-402.

## Examples
- off-by-one: Array, Object, String, Math, JSON
- npe: undefined, parseInt, Promise, Map, push, Date
- leak: WeakRef, Proxy, Reflect, Array.prototype.flat, toString, FinalizationRegistry
- race: Atomics, SharedArrayBuffer, Atomics.waitAsync, Promise.allSettled, queueMicrotask-free async iterators, globalThis
- heisenbug: escape, getYear, substr, AggregateError, Intl.Segmenter, copyWithin
