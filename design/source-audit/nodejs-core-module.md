# Source audit: nodejs-core-module (Name a Node.js core module)

Status draft, 51 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## deprecated or legacy modules · ~10 in bank · 8 verified missing

Missing: _stream_readable, _stream_writable, _stream_duplex, _stream_transform, _stream_passthrough, _stream_wrap, _tls_common, _tls_wrap

- ✓ github `nodejs/node lib`: 57 entries, 51 already in the bank, 6 new, 90% of it already in the tiers. New: bench, dtls, eslint.config partial, ffi, quic, vfs
- ✓ github `nodejs/node doc/api`: 70 entries, 41 already in the bank, 29 new, 59% of it already in the tiers. New: addons, async context, bench, cli, debugger, deprecations, documentation, dtls, embedding, environment variables
- ✓ url `https://nodejs.org/api/deprecations.html`: HTTP 200, 312655 bytes, naming 8 of the missing (_stream_readable, _stream_writable, _stream_duplex, _stream_transform, _stream_passthrough, _stream_wrap): needs fetching (fetch-references.py) and an extract

## I/O and filesystem · ~8 in bank · 0 verified missing

- ✓ github `nodejs/node doc/api`: 70 entries, 41 already in the bank, 29 new, 59% of it already in the tiers. New: addons, async context, bench, cli, debugger, deprecations, documentation, dtls, embedding, environment variables
- ✓ github `nodejs/node lib`: 57 entries, 51 already in the bank, 6 new, 90% of it already in the tiers. New: bench, dtls, eslint.config partial, ffi, quic, vfs
- ✓ url `https://nodejs.org/api/index.html`: HTTP 200, 18743 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## networking · ~7 in bank · 0 verified missing

- ✓ github `nodejs/node doc/api`: 70 entries, 41 already in the bank, 29 new, 59% of it already in the tiers. New: addons, async context, bench, cli, debugger, deprecations, documentation, dtls, embedding, environment variables
- ✓ github `nodejs/node lib`: 57 entries, 51 already in the bank, 6 new, 90% of it already in the tiers. New: bench, dtls, eslint.config partial, ffi, quic, vfs
- ✓ url `https://nodejs.org/api/index.html`: HTTP 200, 18743 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## processes and threads · ~6 in bank · 0 verified missing

- ✓ github `nodejs/node doc/api`: 70 entries, 41 already in the bank, 29 new, 59% of it already in the tiers. New: addons, async context, bench, cli, debugger, deprecations, documentation, dtls, embedding, environment variables
- ✓ github `nodejs/node lib`: 57 entries, 51 already in the bank, 6 new, 90% of it already in the tiers. New: bench, dtls, eslint.config partial, ffi, quic, vfs
- ✓ url `https://nodejs.org/api/index.html`: HTTP 200, 18743 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## security and encoding · ~4 in bank · 0 verified missing

- ✓ github `nodejs/node doc/api`: 70 entries, 41 already in the bank, 29 new, 59% of it already in the tiers. New: addons, async context, bench, cli, debugger, deprecations, documentation, dtls, embedding, environment variables
- ✓ github `nodejs/node lib`: 57 entries, 51 already in the bank, 6 new, 90% of it already in the tiers. New: bench, dtls, eslint.config partial, ffi, quic, vfs
- ✓ url `https://nodejs.org/api/index.html`: HTTP 200, 18743 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## utilities and diagnostics · ~13 in bank · 0 verified missing

- ✓ github `nodejs/node doc/api`: 70 entries, 41 already in the bank, 29 new, 59% of it already in the tiers. New: addons, async context, bench, cli, debugger, deprecations, documentation, dtls, embedding, environment variables
- ✓ github `nodejs/node lib`: 57 entries, 51 already in the bank, 6 new, 90% of it already in the tiers. New: bench, dtls, eslint.config partial, ffi, quic, vfs
- ✓ url `https://nodejs.org/api/index.html`: HTTP 200, 18743 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## node:-only modules · ~3 in bank · 0 verified missing

- ✓ github `nodejs/node doc/api`: 70 entries, 41 already in the bank, 29 new, 59% of it already in the tiers. New: addons, async context, bench, cli, debugger, deprecations, documentation, dtls, embedding, environment variables
- ✓ github `nodejs/node lib`: 57 entries, 51 already in the bank, 6 new, 90% of it already in the tiers. New: bench, dtls, eslint.config partial, ffi, quic, vfs
- ✓ url `https://nodejs.org/api/index.html`: HTTP 200, 18743 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
