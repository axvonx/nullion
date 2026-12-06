# Scope: Name a Node.js core module
id: nodejs-core-module · by: claude (draft: the owner may veto any line)

A module built into the Node.js runtime and documented in the nodejs.org/api index, loadable with require() or import, with or without the node: prefix. Current, deprecated and node:-only modules all count. Third-party npm packages, tools and internal modules do not.

## Sub-kinds
- I/O and filesystem: fs, path, os, stream, readline, zlib, buffer
- networking: net, http, https, http2, dgram, dns, tls
- processes and threads: child_process, cluster, worker_threads, process, vm
- security and encoding: crypto, string_decoder, url, querystring
- utilities and diagnostics: util, events, assert, console, timers, perf_hooks, async_hooks, diagnostics_channel, inspector, v8, trace_events, repl, readline
- node:-only modules: node:test, node:sqlite, node:sea
- deprecated or legacy modules: punycode, sys, domain, _stream_readable and the other _stream_* modules

## In
- Every module in the nodejs.org/api index that can be loaded with require or import, including net, util, zlib, url, readline and tls, even if absent from the lists above.
- Deprecated or legacy modules such as punycode, sys, domain and _stream_*.
- node:-only modules (test, sqlite, sea), with the node: prefix required for them.
- Globals that are also loadable modules (buffer, process, console, timers).
- Submodule paths (fs/promises, stream/web, path/posix) as aliases of their parent module, not as separate answers.
- The name with or without the node: prefix (fs and node:fs are the same answer).

## Out
- Third-party npm packages (express, lodash, react).
- Tools such as npm, npx and corepack.
- Module systems (CommonJS, ESM).
- Globals with no module of their own (URL, fetch, setTimeout), unless the index lists them as a module.
- Internal or private modules (internal/*, V8 bindings).
- Submodule paths counted as separate answers (fs/promises and fs are one answer).
- Individual API calls, classes or methods (fs.readFile, EventEmitter, Buffer.from).

## Examples
- off-by-one: fs, path, http, os, events
- npe: crypto, util, stream, child_process, url
- leak: zlib, net, buffer, readline, worker_threads
- race: dns, perf_hooks, async_hooks, cluster, tls
- heisenbug: punycode, domain, diagnostics_channel, node:sqlite, _stream_readable
