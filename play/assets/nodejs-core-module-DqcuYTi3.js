var e=`# Name a Node.js core module
id: nodejs-core-module · domain: languages-tools · status: approved
> A built-in module of Node.js (fs, http, path, crypto, child_process, worker_threads), with or without the node: prefix, deprecated ones like punycode included, but not npm packages or globals like process.

## Off-by-one
- fs | node:fs | fs/promises | file system (auto)
- process | node:process (auto)
- http | node:http (auto)
- events | node:events (auto)
- https | node:https (auto)
- console | node:console (auto)

## Works on my machine
- punycode | node:punycode
  note: deprecated, yet you still see its name every time some dependency of a dependency prints a warning.

## Null pointer exception
- path | node:path | path/posix | path/win32 (auto)
- util | node:util | util/types (auto)
- stream | node:stream | stream/promises | stream/web | stream/consumers | streams (auto)
- child_process | node:child_process (auto)
- buffer | node:buffer | buffers (auto)
- net | node:net (auto)
- querystring | node:querystring (auto)
- os | node:os (auto)
- crypto | node:crypto | cryptography (auto)
- url | node:url (auto)
- assert | node:assert | assert/strict (auto)
- timers | node:timers | timers/promises (auto)
- http2 | node:http2 (auto)
- zlib | node:zlib (auto)
- readline | node:readline | readline/promises (auto)
- dns | node:dns | dns/promises (auto)
- tls | node:tls (auto)
- cluster | node:cluster (auto)
- _stream_transform (auto)

## Memory leak
- worker_threads | node:worker_threads (auto)
- async_hooks | node:async_hooks (auto)
- inspector | node:inspector | inspector/promises (auto)
- repl | node:repl (auto)
- wasi | node:wasi (auto)
- sqlite | node:sqlite (auto)
- constants | node:constants (auto)
- _http_client (auto)
- _http_server (auto)
- quic | node:quic (auto)

## Race condition
- vm | node:vm (auto)

## Heisenbug
- tty | node:tty (auto)
- trace_events | node:trace_events (auto)
- sea | node:sea (auto)
- domain | node:domain (auto)
- sys | node:sys (auto)
- diagnostics_channel | node:diagnostics_channel (auto)
- _http_agent (auto)
- _http_common (auto)
- _http_incoming (auto)
- _http_outgoing (auto)
- module | node:module (auto)
- v8 | node:v8 (auto)
- dgram | node:dgram (auto)
- string_decoder | node:string_decoder (auto)
- perf_hooks | node:perf_hooks (auto)
- _stream_readable (auto)
- _stream_writable (auto)
- _stream_duplex (auto)
- _stream_passthrough (auto)
- _stream_wrap (auto)
- _tls_common (auto)
- _tls_wrap (auto)
- smalloc (auto)
- _linklist (auto)
- freelist (auto)

## Bit Flip
- test | node:test | test/reporters
  note: Added in Node.js 18 as the first core module that loads only with the node: prefix, because plain require('test') already belonged to an npm package.
`;export{e as default};