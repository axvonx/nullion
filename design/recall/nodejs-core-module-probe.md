# Head-recall probe: nodejs-core-module (Name a Node.js core module)

Head (17 probe answers with >= 1000 monthly Wikipedia views; probe written by claude-sonnet-5-5): 100% playable, bar 80%. All depths: 51 of 59 real probe answers are playable (86%); 0 only in the Inbox; 8 new ones added to the Inbox; 0 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- deprecated or legacy modules: _stream_readable, _stream_writable, _stream_duplex, _stream_transform, _stream_passthrough, _stream_wrap, _tls_common, _tls_wrap

## Inbox only (rejected in play until promoted)

## Judged
- _stream_readable (×1): **to the Inbox** as _stream_readable (heisenbug): Deprecated legacy alias module for stream's Readable, named in the scope's In list and examples.
- _stream_writable (×1): **to the Inbox** as _stream_writable (heisenbug): Deprecated legacy _stream_* module, explicitly In scope.
- _stream_duplex (×1): **to the Inbox** as _stream_duplex (heisenbug): Deprecated legacy _stream_* module, explicitly In scope.
- _stream_transform (×1): **to the Inbox** as _stream_transform (heisenbug): Deprecated legacy _stream_* module, explicitly In scope.
- _stream_passthrough (×1): **to the Inbox** as _stream_passthrough (heisenbug): Deprecated legacy _stream_* module, explicitly In scope.
- _stream_wrap (×1): **to the Inbox** as _stream_wrap (heisenbug): Deprecated legacy _stream_* module (DEP0125), still loadable via require.
- _tls_common (×1): **to the Inbox** as _tls_common (heisenbug): Deprecated public legacy TLS module (DEP0192), loadable via require, so it counts as a deprecated module.
- _tls_wrap (×1): **to the Inbox** as _tls_wrap (heisenbug): Deprecated public legacy TLS module (DEP0192), loadable via require, so it counts as a deprecated module.

## Covered
- fs
- path
- os
- stream
- buffer
- zlib
- readline
- tty
- http
- https
- net
- dns
- tls
- dgram
- http2
- child_process
- worker_threads
- process
- cluster
- vm
- wasi
- crypto
- url
- querystring
- string_decoder
- events
- util
- assert
- console
- timers
- perf_hooks
- async_hooks
- v8
- repl
- module
- diagnostics_channel
- inspector
- trace_events
- node:test
- node:sqlite
- node:sea
- punycode
- sys
- domain
- constants
- _http_agent
- _http_client
- _http_common
- _http_incoming
- _http_outgoing
- _http_server
