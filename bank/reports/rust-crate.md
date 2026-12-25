# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Rust.

## rust-crate

873 candidates; 770 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| time ⚠ counts said off-by-one | 3 | 15 | 249 | 0.88 | leak | judge (override) | leak | — |
| fixed ⚠ counts said npe | 1 | 10 | 73 | 0.79 | heisenbug | judge (override) | heisenbug | — |
| versions ⚠ counts said npe | 30 | 3 | 62 | 0.77 | race | judge (override) | race | — |
| validator ⚠ counts said npe | 0 | 6 | 139 | 0.72 | race | judge (override) | race | — |
| image | 0 | 40 | 33 | 0.69 | npe | counts | npe | — |
| combine ⚠ counts said npe | 0 | 3 | 124 | 0.62 | race | judge (override) | race | — |
| term ⚠ counts said npe | 1 | 3 | 47 | 0.58 | race | judge (override) | race | — |
| futures | 2 | 2 | 48 | 0.56 | npe | counts | npe | — |
| which | 10 | 0 | 319 | 0.54 | leak | counts | leak | — |
| tracing | 2 | 2 | 33 | 0.53 | leak | counts | npe | — |
| http | 70 | 0 | 53 | 0.52 | leak | counts | leak | — |
| derivative | 0 | 2 | 61 | 0.52 | leak | counts | race | — |
| log ⚠ counts said leak | 2 | 1 | 23 | 0.44 | off-by-one | judge (override) | off-by-one | — |
| metrics | 0 | 1 | 38 | 0.41 | leak | counts | race | — |
| bytes | 0 | 1 | 23 | 0.37 | leak | counts | leak | — |
| wild | 0 | 3 | 4 | 0.36 | heisenbug | judge | heisenbug | — |
| similar | 2 | 0 | 37 | 0.36 | leak | counts | race | — |
| wide | 0 | 0 | 72 | 0.35 | leak | counts | race | — |
| url ⚠ counts said race | 26 | 0 | 3 | 0.30 | npe | judge (override) | npe | — |
| educe | 0 | 1 | 8 | 0.29 | heisenbug | judge | heisenbug | — |
| tower | 0 | 3 | 1 | 0.29 | race | judge | race | — |
| untrusted | 0 | 1 | 7 | 0.28 | heisenbug | judge | heisenbug | — |
| colored | 0 | 1 | 6 | 0.27 | race | judge | race | — |
| signature | 0 | 0 | 27 | 0.27 | race | counts | race | — |
| cached | 0 | 0 | 20 | 0.25 | race | counts | race | — |
| cipher | 0 | 2 | 1 | 0.24 | race | judge | race | — |
| lock_api | 0 | 2 | 1 | 0.24 | race | judge | race | — |
| test-case | 0 | 0 | 17 | 0.23 | race | counts | race | — |
| want | 0 | 1 | 3 | 0.23 | race | judge | race | — |
| paste | 0 | 0 | 15 | 0.22 | race | counts | race | — |
| subtle | 0 | 0 | 14 | 0.22 | heisenbug | counts | race | — |
| directories | 2 | 0 | 5 | 0.21 | race | judge | race | — |
| hyper | 0 | 1 | 2 | 0.20 | leak | judge | leak | — |
| bindgen ⚠ counts said heisenbug | 36 | 0 | 0 | 0.20 | npe | judge (override) | npe | — |
| ring | 0 | 0 | 9 | 0.19 | race | judge | race | — |
| openssl | 4 | 0 | 2 | 0.18 | leak | judge | leak | — |
| clap | 0 | 1 | 1 | 0.17 | off-by-one | judge | off-by-one | — |
| void | 0 | 1 | 1 | 0.17 | leak | judge | leak | — |
| wast | 0 | 0 | 6 | 0.16 | race | judge | race | — |
| regex | 0 | 0 | 6 | 0.16 | off-by-one | judge | off-by-one | — |
| lexical | 0 | 0 | 6 | 0.16 | race | judge | race | — |
| valuable | 0 | 0 | 6 | 0.16 | race | judge | race | — |
| caps | 0 | 0 | 5 | 0.15 | heisenbug | judge | heisenbug | — |
| numpy | 0 | 0 | 5 | 0.15 | race | judge | race | — |
| criterion | 0 | 0 | 4 | 0.13 | npe | judge | npe | — |
| pest | 0 | 0 | 4 | 0.13 | race | judge | race | — |
| curl | 2 | 0 | 1 | 0.12 | leak | judge | leak | — |
| heapless | 0 | 1 | 0 | 0.12 | race | judge | race | — |
| nom | 0 | 1 | 0 | 0.12 | womm | pin | race | — |
| nalgebra | 0 | 1 | 0 | 0.12 | npe | judge | npe | — |
| tar | 6 | 0 | 0 | 0.11 | leak | judge | leak | — |
| levenshtein | 0 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| warp | 0 | 0 | 3 | 0.11 | leak | judge | leak | — |
| yaml | 0 | 0 | 3 | 0.11 | race | judge | race | — |
| aes | 0 | 0 | 3 | 0.11 | race | judge | race | — |
| chacha20 | 0 | 0 | 3 | 0.11 | race | judge | race | — |
| elliptic-curve | 0 | 0 | 3 | 0.11 | race | judge | race | — |
| udev | 4 | 0 | 0 | 0.09 | race | judge | race | — |
| axum | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| rayon | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| quote | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| selectors | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| toml | 0 | 0 | 2 | 0.09 | leak | judge | leak | — |
| egg | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| replace-with | 0 | 0 | 2 | 0.09 | heisenbug | judge | heisenbug | — |
| redis | 0 | 0 | 2 | 0.09 | npe | judge | npe | — |
| loom | 0 | 0 | 2 | 0.09 | race | judge | race | — |
| nix | 2 | 0 | 0 | 0.06 | leak | judge | leak | — |
| xdg | 2 | 0 | 0 | 0.06 | race | judge | race | — |
| wasm-smith | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| aho-corasick | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| aya | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| blake3 | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| capstone | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| csv | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| ed25519 | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| edit-distance | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| hashbrown | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| libc | 0 | 0 | 1 | 0.06 | off-by-one | judge | off-by-one | — |
| tokio | 0 | 0 | 1 | 0.06 | off-by-one | judge | off-by-one | — |
| petgraph | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| rustls | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| sha1 | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| sha2 | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| rocksdb | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| thread-local | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| volatile | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| zeroize | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| zip | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| zopfli | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| ratatui | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| scroll | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| semver | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| spin | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| stats_alloc | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| typeid | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| xml | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| curve25519-dalek | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| glow | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| hmac | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| icu | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| rsa | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| thread-priority | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| polling | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| prometheus | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| libbpf-rs | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| num | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| num-traits | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| unwinding | 1 | 0 | 0 | 0.04 | race | judge | race | — |
| wasmparser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wasm-encoder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wasmprinter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wit-parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wit-component ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wit-dylib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wit-encoder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasm-mutate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasm-compose ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasm-metadata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasm-wave ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| resvg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| actix-http ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| actix-rt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| actix-web ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| addr2line ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| aes-gcm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ahash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| alsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ammonia ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| anyhow ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| arc-swap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| argh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| argparse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| arraydeque ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| arrayvec | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| ashpd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| askama ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| async-executor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| async-global-executor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| async-io ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| async-lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| async-task ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| async-trait ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| async-tungstenite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| atomic-polyfill ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| atomic-refcell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| backtrace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| base64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| better-panic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bincode ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bit-vec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bitflags ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bk-tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| blake2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bstr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bumpalo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bytecount ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bytemuck ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| byteorder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| c2-chacha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cairo-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| capnp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cexpr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cgmath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| chacha20poly1305 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| chrono ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| chrono-tz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| chumsky ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ciborium ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clang-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| color-eyre ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| comrak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| concurrent-queue ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cpal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crossbeam ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| crossbeam-channel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crossbeam-deque ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crossbeam-epoch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| crossbeam-queue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crossbeam-utils ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crossterm ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| crypto-bigint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cssparser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| custom-error ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| data-encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dbus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| derive-more ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dialoguer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| digest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dirs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| displaydoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dlv-list | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| docopt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| drm-fourcc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dtoa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ego-tree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| enum-dispatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| enumflags2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| enumset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| env-logger ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| errno ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| error-chain ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| euclid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| evdev-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| event-listener ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| exacl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| expect-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fancy-regex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fastrand ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fd-lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fern ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| file-id ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| filetime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| findshlibs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| flexi-logger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flume ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| font-kit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fontdb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| framehop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| freedesktop-icons ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| freetype ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fs-err ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fs2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fsevent-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fst ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| futures-intrusive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| futures-lite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| futures-util ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fuzzy-matcher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| geo-types ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getopts ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getrandom ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getset ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gif ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gimli ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| git2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| glib ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| globset ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| glutin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| goblin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| goldenfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gpgme ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gstreamer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gtk4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gumdrop ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| h2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| handlebars ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| harfbuzz-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hashlink ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hex ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| hickory-resolver ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| histogram ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| html2text ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| html5ever ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| httparse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| httpdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| human-panic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| humantime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hyper-rustls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hyper-tls ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hyper-util ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| id-arena ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| if-addrs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagesize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| inotify ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| input-linux ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| insta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| integer-sqrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| intrusive-collections ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| io-uring ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ipnet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| isahc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| itertools ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| itoa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jiff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jpegxl-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| json5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jwalk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| k256 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| khronos-egl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kurbo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kvm-ioctls ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| la-arena ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lalrpop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lazy-static ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| lexical-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lexopt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| libgit2-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| libheif-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| libloading ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| libm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| libseccomp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| serde_json ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| serde-bytes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde-cbor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde-yaml ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| serde-with ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tokio-util ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tokio-stream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tokio-postgres ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tokio-rustls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tokio-tungstenite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tokio-uring ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rand ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| rand_chacha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rand_core ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rand_xoshiro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| reqwest ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| regex-automata ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| log4rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tracing-subscriber ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pretty-env-logger ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rayon-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| parking_lot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| parking-lot-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thiserror ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| snafu ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| miette ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pest_derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| smallvec | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| roaring ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| slotmap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| typed-arena ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tinyvec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ordered-float ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lru ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| linked-hash-map ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| num-bigint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| num-cpus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| memchr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| memmap2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| signal-hook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| socket2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| libudev-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| libz-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| openssl-probe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| native-tls ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sha3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rustc-hash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ryu ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| shlex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tempfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| scopeguard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| termcolor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| termion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| textwrap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode-width ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode-segmentation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode-normalization ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| smol ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| smol-str ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| smartstring ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uuid ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| quick-xml ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| prost ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tower-http ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tiny-http ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sqlx ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| proc-macro2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| once_cell ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| lz4-flex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lzma-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sysinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| procfs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pin-project ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pin-project-lite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tungstenite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| notify ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tiny-keccak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mockall ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| proptest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| trybuild ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| value-bag-serde1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| value-bag-sval2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| varbincode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| varint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vcpkg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vec-collections ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vec-map ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vec-strings ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vergen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| version-compare ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| version-ranges ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| version-sync ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| versionize-derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vhost ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vhost-user-backend ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vid-dup-finder-lib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| virtio-bindings ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| virtio-queue ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vm-memory ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vm-superio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vmm-sys-util ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| voca-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vsock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vsort ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vsprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vt100 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vte ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vtparse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wadl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wait-timeout ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| waker-fn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasm-bindgen ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| wasm-bindgen-backend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasm-bindgen-futures ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wasm-bindgen-macro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasm-bindgen-macro-support ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasm-bindgen-shared ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasm-bindgen-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wasm-bindgen-test-macro ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasmtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| wayland-backend ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wayland-client ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wayland-commons ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wayland-csd-frame ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wayland-cursor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wayland-egl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wayland-protocols ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wayland-protocols-misc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wayland-protocols-plasma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wayland-protocols-wlr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wayland-scanner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wayland-server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wayland-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| web-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| web-time ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| webbrowser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| webp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| webpki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| weezl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wezterm-bidi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wezterm-blob-leases ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wezterm-color-types ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wezterm-dynamic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wezterm-dynamic-derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wezterm-input-types ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| whoami ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| widestring ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wildmatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winapi ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| winapi-build ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winapi-util ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wincolor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| winit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| winnow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| winreg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| winutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wl-clipboard-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wmidi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wrapcenum-derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| write-json ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| write16 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| writeable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wu-diff ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wycheproof ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wyz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| x11 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| x11-clipboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| x11-dl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| x11rb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| x11rb-protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| x509-parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xattr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xcb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xcursor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xdg-home ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xi-unicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xkb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xkbcommon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xkbcommon-dl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xkbcommon-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xkeysym ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xml-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xml5ever ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xmlparser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xmltree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xmlwriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xor-name ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xshell-macros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xterm-query ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xxhash-c-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xxhash-rust ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xz2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| y4m ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yaml-rust2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| yamux ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| yasna ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yaxpeax-arch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yaxpeax-arm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yaxpeax-x86 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yeslogic-fontconfig-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yubico ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| z-base-32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| z85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zbar-rust ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zbus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| zbus-macros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zbus-names ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zerocopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| zerocopy-derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zerofrom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zerofrom-derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zeroize-derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zerovec-derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zmq ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| zmq-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zoneinfo-compiled ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zstd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| zstd-safe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| zstd-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| zune-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zune-inflate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zune-jpeg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zvariant ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| zvariant-derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zvariant-utils ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zxcvbn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tree-sitter ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tree-sitter-c ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tree-sitter-lua ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tree-sitter-markdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tree-sitter-query ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tree-sitter-sdml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tree-sitter-vim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tree-sitter-vimdoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| async-channel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| async-std ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clap_complete ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clap_derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clap_lex ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| diesel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eyre ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| futures-timer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| glob ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| indexmap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| indicatif ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nanorand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oorandom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pcg-mwc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rand_distr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rand_pcg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rusqlite ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rustfft ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rustfix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rusticata-macros ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rustix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rustls-native-certs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rustls-pemfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rustls-pki-types ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rustls-platform-verifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rustls-webpki ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rustversion ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ruzstd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| safe-transmute ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| safe_arch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| salsa20 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| same-file ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sanitize-filename ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| scale-info ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scan_fmt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scheduled-thread-pool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| schemars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| scoped-tls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| scoped_threadpool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scrypt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| seahash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sec1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| self_cell ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| send_wrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sequoia-openpgp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde-big-array ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde-json-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde-untagged ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde-value ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde-xml-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde_bare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde_core ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde_derive_internals ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde_ignored ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde_path_to_error ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde_repr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde_spanned ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde_stacker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde_urlencoded ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde_yaml_ng ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| servo_arc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sha1_smol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sha1collisiondetection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sharded-slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| shell-words ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| shellexpand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| signal-hook-registry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| simba ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| simdutf8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| similar-asserts ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| siphasher ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sized-chunks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| slog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| smawk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| snapbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| socketpair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| speedate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| spin_on ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| spki ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sptr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stable_deref_trait ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stacker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| static_assertions ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strength_reduce ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strict-num ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| string_cache ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stringprep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strip-ansi-escapes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strobe-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strsim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| structopt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| supports-color ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| supports-hyperlinks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| supports-unicode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| syn ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sync_wrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| synstructure ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| syslog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| system-deps ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tabwriter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tagptr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| target-lexicon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| target-triple ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| temp-env ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tendril ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| term_size ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| terminal_size ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| termtree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| test-log ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| testing_logger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| threadpool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tiff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| timeago ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tinystr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tinytemplate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tokio-macros ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tokio-native-tls ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tokio-openssl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tokio-socks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tokio-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| toml_datetime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| toml_edit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| toml_writer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tower-layer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tower-service ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tower-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracing-appender ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracing-chrome ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracing-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracing-error ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracing-log ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracing-serde ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracing-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| treebitmap ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| triomphe ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| try-lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trycmd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ttf-parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tui-react ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| twofish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| twox-hash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| typenum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| typetag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| typewit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ufmt-write ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ulid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| uluru ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unarray ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uncased ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unicase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode-bidi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode-bom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unicode-linebreak ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode-properties ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unicode-truncate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unicode-xid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unit-prefix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| universal-hash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unsafe-libyaml ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unscanny ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| urlencoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| userfaultfd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| userfaultfd-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| utf16_iter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| utf8-width ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| utf8_iter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| utf8parse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uzers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| v_frame ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| v_htmlescape ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| version_check ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| walkdir ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| webpki-roots ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| x25519-dalek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| yaml-rust ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| yansi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| yansi-term ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| yoke ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zlib-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| actix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| actix-files ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| actix-multipart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| alloca ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| argh-complete ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ariadne ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| arraystring ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| askalono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| assert2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| atomicwrites ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| aws-lc-rs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| aws-lc-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bb8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bip39 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| block-buffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| blowfish ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bpaf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| calamine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cdb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| clap-cargo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| console-subscriber ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| daft ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dtor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ecdsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ed25519-dalek ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ethnum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| expectorate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fastbloom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| garde ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| generic-array ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| glam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| governor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hdrhistogram ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hexdump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hickory-net ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hkdf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imago ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jaq-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jsonschema ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| juniper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| junit-report ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| kanal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ksni ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lasso ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| libadwaita ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| linkme ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lol-html ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lru-slab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mail-parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| maud ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| md-5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mmap-io ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mockito ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| moka ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mp4parse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| murmur3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| neli ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nonzero-ext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nutype ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| object-store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oxipng ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| p256 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pbkdf2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| portable-pty ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| prefix-trie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| puffin ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| quanta ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ratatui-widgets ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rfd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rouille ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rrule ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rstar ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| russh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rust-i18n ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| secp256k1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| serde-ini ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde-inline-default ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde-json-path ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde-pickle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| serde-wasm-bindgen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| simd-json ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sqlparser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ssh-key ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| string-interner ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| taffy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| textdistance ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tinyjson ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tls-codec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| to-shmem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tokio-retry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tokio-serial ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tower-lsp-server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tracing-flame ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tui-textarea ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode-display-width ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| utoipa ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| uuid-simd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| valgrind-requests ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| virtio-vsock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vm-fdt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vodozemac ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wasmi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wiggle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| x509-cert ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| xshell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yaml-serde ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| yazi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zerotrie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tree-sitter-bash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tree-sitter-cpp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tree-sitter-go ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tree-sitter-java ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tree-sitter-json ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tree-sitter-yaml ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cfg-if ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| dashmap ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| http-body ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oauth2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| openssl-sys ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| value-bag ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| unicode-ident ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| serde_derive ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cbindgen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| proc-macro-error ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| grass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lifeguard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lockfree-object-pool ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mimalloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| owo-colors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| phf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pollster ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| r2d2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ringbuf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| simplelog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| simd-adler32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ssh2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thin-vec ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lz4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| maplit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| markup5ever ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| matchit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| matrixmultiply ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| maxminddb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| minijinja ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lofty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lsp-types ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mac_address ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vte-generate-state-changes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Inflector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wit-smith ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mdbook ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oxigraph ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rsass ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): bindgen (counts said heisenbug, now npe), combine (counts said npe, now race), log (counts said leak, now off-by-one), url (counts said race, now npe), versions (counts said npe, now race), term (counts said npe, now race), time (counts said off-by-one, now leak), validator (counts said npe, now race), fixed (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 18/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-29 07:41 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/rust-crate.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (dlv-list; nom, arrayvec, smallvec): the owner vets them
- scripts/bank/obvious-draft/rust-crate.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 4600, pass B kept 1074 of 6072 harvested lines |
| obvious coverage | PASS | 45/45 obvious answers accepted |
| head recall | PASS | 58/60 real probe answers playable (97%); 0 Inbox-only, 2 added to the Inbox; misses: logos, postcard (design/recall/rust-crate-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 0/876 answers have a verified link (0%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 18/20 with acceptable tier |
| answer count | PASS | 876 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 10 | 10 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 34 | 34 |
| Memory leak | 77 | 77 |
| Race condition | 360 | 360 |
| Heisenbug | 391 | 391 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 3.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## rust-crate
_Name a Rust crate_

Works on my machine:
- [ ] wasmparser
- [ ] wasm-encoder
- [ ] wit-parser
- [ ] wasm-smith
- [ ] wit-dylib
- [ ] wasm-mutate
- [ ] arrayvec
- [ ] fxhash
- [ ] arc-swap
- [ ] lazy-static
- [ ] bumpalo
- [ ] petgraph
- [ ] smallvec
- [ ] parking_lot
- [ ] nom
- [ ] zerocopy
- [ ] zeroize
- [ ] wild
- [ ] winnow
- [ ] vte
- [ ] fastrand
- [ ] slab
- [ ] scopeguard
- [ ] tinyvec
- [ ] lasso
- [ ] moka
- [ ] rustc-hash
- [ ] syn
- [ ] other: 

Bit Flip:
- [ ] wasm-smith
- [ ] wit-smith
- [ ] wasm-wave
- [ ] wit-encoder
- [ ] wasm-metadata
- [ ] framehop
- [ ] kvm-ioctls
- [ ] jemalloc-sys
- [ ] dlv-list
- [ ] bk-tree
- [ ] la-arena
- [ ] roaring
- [ ] slab
- [ ] mio
- [ ] lifeguard
- [ ] lockfree-object-pool
- [ ] wycheproof
- [ ] vt100
- [ ] wadl
- [ ] z85
- [ ] y4m
- [ ] xor-name
- [ ] ouroboros
- [ ] fearless_simd
- [ ] rpds
- [ ] oorandom
- [ ] pcg-mwc
- [ ] rand_xoshiro
- [ ] userfaultfd
- [ ] strength_reduce
- [ ] twofish
- [ ] smawk
- [ ] uluru
- [ ] glidesort
- [ ] jetscii
- [ ] dmidecode
- [ ] askalono
- [ ] ksni
- [ ] cdb
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 39 |
| harvest | done | 1 |
| filter | done | 969 |
| compare | done | 0 |
| escalate | done | 51 |
| merge | done | 10 |
| obvious | done | 13 |
| recall | done | 27 |
| dupes | done | 0 |
| links | done | 68 |
| precision | done | 14 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): cbindgen, logos, postcard.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/rust-crate.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:23 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (12): ar, bv, bw, bx, by, bz, c0, c1, c2, c3, c4, db-dump.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/rust-crate.md: 1.
- Left for you in the Inbox: 43 (43 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:36 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): concat, gitignore, Polars.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/rust-crate.md: 1.
- Left for you in the Inbox: 40 (40 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:50 UTC (Sonnet; its 40 unsure to Opus, which answered 25; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (25): a0, a3, a4, a6, a7, a8, a9, a_, aa, ab, ac, ad, ae, af, ag, ah, ai, aj, ak, al, am, an, ao, ap, aq.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/rust-crate.md: 0.
- Left for you in the Inbox: 15 (15 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:52 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): Borsh, failure, fxhash, Glommio, im, Monoio, pico-args, Poem, rmp-serde, Tide, ureq.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/rust-crate.md: 0.
- Left for you in the Inbox: 15 (15 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:20 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): cortex-m, embedded-hal, ggez.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/rust-crate.md: 0.
- Left for you in the Inbox: 15 (15 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 03:56 UTC (Sonnet; its 43 unsure to Opus, which answered 43; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (960): alloy, alloy-primitives, amethyst, anchor-lang, async-stripe, aws-config, aws-sdk-dynamodb, aws-sdk-lambda, aws-sdk-s3, aws_lambda_events, azure_core, azure_storage_blobs, bevy_ecs, bevy_render, bitcoin, burn, candle-core, cocoa, conrod, cortex-m-rt, cortex-m-rtic, cosmwasm-std, datafusion, defmt, dioxus, Druid, eframe, egui, embassy-executor, esp-hal, ethers, frame-support, Fyrox, gloo, google-cloud-storage, Gotham, halo2_proofs, hecs, Iced, ink!, Iron, kube, lambda_runtime, lapin, Legion, Leptos, libp2p, linfa, loco-rs, macroquad, metal, miniquad, mongodb, near-sdk, nickel, nrf52840-hal, objc2, ort, panic-halt, parity-scale-codec, piston, probe-rs, quick-error, rapier3d, rdkafka, revm, rig-core, rp2040-hal, rtic, rusoto_core, rustc-serialize, safetensors, salvo, SeaORM, serenity, Slint, smartcore, solana-program, solana-sdk, sp-core, specs, stm32f4xx-hal, Sycamore, Tauri, tch, teloxide, tempdir, tokenizers, tokio-core, windows, windows-core, windows-service, wmi, Yew, Kobold, MoonZoon, Ohkami, Seed, Silkenweb, Thruster, UIBeam, Viz, Vizia, Xilem Web, abi_stable, abomonation, abox, acc_reader, accessor, actix-codec, actix-service, actix-utils, actix-ws, adler, adtensor, aes-ctr, aes-soft, aesni, age, alg_ds, algorithmica, aligned_box, aliyun-oss-client, alloc-cortex-m, alloy-dyn-abi, alloy-json-abi, alpm-rs, anon-vec, ansi_term, anstream, ant-releases, anymap, anymap2, aovec, apimock, apimock-server, append-only-vec, appendix, arenavec, ark-crypto-primitives, ark-r1cs-std, arone, arr, array-init-cursor, array-macro, array-queue, array-tools, arrayfire, arrayref, arrow, arrow-data, arrow2, ascii, ash, asn1_der, astral-tl, astral-tokio-tar, async-coap, async-graphql, async-h1, async-nats, atk, atk-sys, atom, atomic-option, atty, audiopus_sys, auto_vec, autorand, av-data, awc, aws-lc-fips-sys, aws-sigv4, aws-smithy-json, axum-core, azure_security_keyvault_certificates, azure_security_keyvault_keys, azure_security_keyvault_secrets, backoff, badge, bam, bare-metal, basek, basic-toml, basic_dsp_matrix, bat, bcc, bcder, bcrypt, beef, below, better-macro, bigint, binary_vec_io, binjs_io, bip322, bitchomp, bite, bitmaps, block-cipher, block-cipher-trait, blurhash, boa_engine, boxfnonce, boxlite, bra, branca, bronzedb-protocol, brotli-sys, bsr58, bsv-rs, buf_redux, buffered-reader, buffoon, build_dep, bun_collections, bunch, buttplug, byte_struct, bzip2, cache, caja, candid, cap-async-std, cap-primitives, cassandra, cassandra-cpp, cbox, cdr, cdshealpix, cell-project, cgc, cggmp21, cggmp21-keygen, cggmp24, chan, chrono-english, chrono-tz-build, chrono_anchor, chttp, chunky, circular-buffer, civet, ckb, claim, claxon, clear_on_drop, clipboard, clob-sdk, cmov, cocoon, codeq, columnar, compact_arena, compress-tools, compu-brotli-sys, concread, conduit, conduit-hyper, connectrpc, conquer-once, conqueue, conrod_core, const-cstr, containers, convec, cookie, core2, coreos-installer, cosmian_kyber, cosmwasm, cosmwasm-vm, cot, cpuid-bool, cpython, cranelift-codegen, crate-seal, crayon, crust, crypto-hash, crypto2, cryptoki, csv-sniffer, ctutils, custom_derive, cve-rs, cw0, cyfs-base, daemonize, dahl-salso, datadog-opentelemetry, dbn, dces, dcrypt-algorithms, dcrypt-api, dcrypt-sign, dcrypt-symmetric, decompress, deno, derive-com-impl, diesel-async, difference, direct_ring_buffer, disrustor, dlopen_derive, dodrio, domain, dominator, dotenv, dotenv_codegen, double-checked-cell, draco, dryoc, dumle, dyn-future, dync, Dynoxide, ease, eazip, electrumd, elf_rs, emap, encoding, endian_trait, enum-map, env-test-guard, error-stack, etherparse, eventio, evm, evm-core, evm-units, evtx, exploration, fake-static, fake_clock, fast-able, fast-float, fast-float2, fast_id_map, faster-hex, fehler, ferris-says, ffi_utils, fil-ocl, filesystem, finch-rust, fips204, flatbuffers, fltk, flumedb, frender, fruity, ftd2xx-embedded-hal, ftp, fulgur, fuser, futures-task, fyrox-core, gabby-types-sec, gcc, gdk, gdk-sys, gdkwayland, gdkwayland-sys, gdkx11, gdkx11-sys, generational-arena, generator, get-size, get-size-derive, gettext-rs, gfwx, gfx-auxil, git-delta, git-hash, git-path, gitoxide-core, gix-attributes, gix-date, gix-features, gix-fs, gix-index, gix-path, gix-ref, gix-transport, gix-worktree, gix-worktree-state, glsl-layout, google-apis-common, gotatun, graphul, grcov, greentic-setup, greentic-setup-dev, grep-cli, gtk, gtk-layer-shell, gtk-layer-shell-sys, gtk-sys, gtk3-macros, hann-rs-service, hashconsing, heifer-hevc-dec, heifer-isobmff, hesk, hickory-proto, hickory-recursor, hipstr, hivex, horrorshow, hpack, hpke-rs, hpke-rs-rust-crypto, http-types, hugepage-rs, hwloc, hydrogen, hyper-staticfile, i_tree, i_triangle, iana-time-zone, ic-cdk, ic-cipher, ic-stable-structures, iced-x86, iceoryx2-bb-container, id-map, idna, if-cfg, im-rc, imageproc, imbl-sized-chunks, inconceivable, insert_many, instant, intaglio, interfaces2, interledger-packet, internment, inventory, js-sandbox, json, jsonrpc, jsonrpc-quic, juniper_hyper, juniper_warp, jwt, jxl-grid, kamadak-exif, keccak, kekbit, kinglet, kube-client, kuchiki, kuva, latex-rust, lazy-init, lettre, lever, lexer, lfest-main, libafl, libcrux-aesgcm, libcrux-chacha20poly1305, libcrux-ecdh, libcrux-ecdsa, libcrux-ed25519, libcrux-hmac-drbg, libcrux-intrinsics, libcrux-kem, libcrux-ml-dsa, libcrux-poly1305, libcrux-psq, libcrux-secrets, libcrux-sha3, libdav1d-sys, libflate, libp2p-core, libp2p-deflate, libp2p-gossipsub, libp2p-quic, libp2p-rendezvous, libp2p-tokio-socks5, libpulse-binding, librsvg, libsbc, libsecp256k1, libsecp256k1-rs, libsqlite3-sys, libusb, libwebp-sys, libwebp-sys2, libyml, linea, linked_list_allocator, liquid, littest, lmdb, lmdb-rs, lockfree, loco, logflux, logprinter, logtrace, loopdev, lopdf, lucet-runtime, lucet-runtime-internals, lwd-uri-util, lz4-compress, lz4-sys, lzf, lzw, mach, magic-crypt, magnetic, mail-internals, maligned, manzana, mapr, marc, markdown, markup, martin-mbtiles, matrix-sdk, matrix-sdk-base, matrix-sdk-crypto, matrix-sdk-sqlite, matrix-sdk-ui, max7301, may_queue, memoffset, messagepack-rs, metacall, metrics-util, mews, mika, minitrace, miow, miscreant, ml-dsa, mmap, mnl, mod3d-base, model, mogwai, molecule, monero-api, monero-rpc-rs, mopa, mozjpeg, mozwire, mp3-metadata, ms3d, multi_mut, multihash, multipart, multiqueue, multiqueue2, mustache, mutringbuf, mykey, mysten-metrics, mz-avro, nano-id, nano_arena, natrix, nats, nb-connect, ncollide2d, ncollide3d, ncurses, negentropy, neon, net2, nftnl, nix-nar, noise_search, nostr, nostr-keyring, nostr-relay-builder, nostr-relay-pool, noyalib, nphysics2d, nphysics3d, ntex, ntru, number_prefix, numkeys, numkeys-cli, numkeys-client, numkeys-core, numkeys-crypto, numkeys-node, numkeys-types, obstack, ocipkg, odbc, odoh-rs, office, olm-sys, onering, oneringbuf, oneshot, openh264-sys2, openpgp-card-sequoia, openpgp-cert-d, openslide, openssl-src, opentelemetry-jaeger, openvpn-plugin-rs, oqs, ordnung, orion, orx-pinned-vec, orx-split-vec, os_socketaddr, os_str_bytes, ouch, ouroboros, out-reference, outer_cgi, owned-alloc, owning_ref, oxml, ozone, p521, paillier-zk, pam-bindings, pancurses, parc, pared, parity-util-mem, parity-wasm, parquet, parse_duration, partial_sort, pathfold, percy, personnummer, pest_grammars, pgp, phonenumber, pin-utils, pingora-cache, pingora-core, pingora-proxy, pkcs11, pleaser, plutonium, pnet, pnet_packet, polymarkets-rs-clob-client, portaudio, portaudio-rs, postgres-protocol, postscript, pprof, pqc_kyber, pqcrypto, pqcrypto-classicmceliece, pqcrypto-dilithium, pqcrypto-falcon, pqcrypto-hqc, pqcrypto-internals, pqcrypto-kyber, pqcrypto-mldsa, pqcrypto-mlkem, pqcrypto-sphincsplus, pqcrypto-traits, pretty-changelog-logger, prettytable-rs, proc-macro-en, proc-macro-error2, prost-types, protobuf, pty, puccinier, pulldown-cmark, PyO3, qcell, quic-p2p, quickersort, Quinn, quinn-proto, quinn-udp, qwutils, r2d2_odbc, rage, rand_os, raw-cpuid, rcu_cell, rdiff, redox_uefi_std, ref-swap, reffers, registry, registry-win, remove_dir_all, renderdoc, rental, reorder, replit_ruspty, resolve, rgb, rio, rio-vt, rkyv, rmcp, rmpv, rojo, rosenpass, routing, rpc-check, rquickjs-sys, rsa-export, rshtml, rssn, rtrb, rtvm-interpreter, ructe, ruint, rulex, rulinalg, ruma-identifiers-validation, rusb, rusoto_credential, ruspiro-singleton, russh-cryptovec, rust-crypto, rust-embed, rust-i18n-support, rust_sodium, rustdecimal, rustdx, rustful, rustless, rustls-ffi, rustpython-vm, rustsec, rustsec-example-crate, rusttype, rusty_paseto, rustybuzz, rustyscript, rutie, ruukh, s2n-quic, sad-rsa, safe-agent-rs, safe-api, safe-nd, safe_app, safe_authenticator, safe_bindgen, safe_core, safe_vault, safemem, sailfish, salsa, sappers, sass-rs, sauron, scaly, scanner, scottqueue, scratchpad, sec-gemini, secmem-proc, secure-gate, security-framework, sequoia-git, sequoia-net, serd, serde-json-wasm, serde_bencode, serde_yml, serial, servo-fontconfig, sevenz-rust, sevenz-rust2, sha-rst, sha-rust, shaman, shamir, sharks, sheets-diff, shinchina, shinchina-test, shio, signal-simple, simd-json-derive, simple-slab, simple_asn1, skiplist, slack-morphism, slice-deque, slice-ring-buffer, slock, smallstr, smithy, sn-releases, snow, sodiumoxide, solana_rbpf, solicit, sp-sized-chunks, spair, spirv_headers, spl-token-swap, sqlcipher-src, squark, sqz, srtemplate, ssdeep, stable_vec, stack, stack-graphs, stack_collections, stack_dst, stackvector, stainless_ffmpeg, static-alloc, static_cell, static_type_map, statsrelay-protobuf, stb_image, stb_truetype, stderr, stdweb, steamworks, stpl, strason, stream-cipher, streebog, sudo-rs, sui-execution-cut, suppaftp, surf, SurrealDB, surrealdb-core, surrealkv, svix, syncpool, tako, tandem, tandem_garble_interop, tandem_http_client, tandem_http_server, tanton_engine, tauri-winrt-notifications, tdx-guest, tdx_workload_attestation, tectonic_xdv, telemetry, temporary, Tera, tessera-tool, thex, threadalone, thrift, Tiberius, ticketed_lock, time-sync, time_calibrator, time_calibrators, tiny-server, tiny_future, tinymember, tk-http, tls-listener, tokio-codec, tokio-compat, tokio-current-thread, tokio-executor, tokio-fs, tokio-io, tokio-process, tokio-proto, tokio-rate-limit, tokio-reactor, tokio-signal, tokio-sync, tokio-tar, tokio-tcp, tokio-threadpool, tokio-timer, tokio-tls, tokio-udp, tokio-uds, toodee, toolshed, tor-circmgr, totally-safe-transmute, totp-rs, tough, tower-web, toxid, tracing-check, tracing-ethers, tracing_checks, tract-nnef, trailer, traitobject, transpose, tree-sitter-perl-next, tree-sitter-pkl, tree_magic, tremor-script, trillium, trillium-client, trillium-http, triton-vm, truetype, trust-dns-proto, trust-dns-server, try-mutex, tsify-next, tui, twoway, typed-html, typemap, uncbv, unic-bidi, unic-char, unic-char-basics, unic-char-property, unic-char-range, unic-cli, unic-common, unic-emoji, unic-emoji-char, unic-idna, unic-idna-mapping, unic-idna-punycode, unic-normal, unic-segment, unic-ucd, unic-ucd-age, unic-ucd-bidi, unic-ucd-block, unic-ucd-case, unic-ucd-category, unic-ucd-common, unic-ucd-core, unic-ucd-hangul, unic-ucd-ident, unic-ucd-name, unic-ucd-name_aliases, unic-ucd-normal, unic-ucd-segment, unic-ucd-version, unic-utils, websocket, willow, ws-rs, wtx, xitca-web, zino.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/rust-crate.md: 0.
- Left for you in the Inbox: 19 (19 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-24 17:58 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (28): AcceptXMR, OrbTK, ordered-hash-map, async-openai, bevy_rapier3d, deno_core, dfdx, embedded-graphics, floem, kira, leptos_router, lightningcss, napi-derive, oxc_allocator, oxc_parser, perseus, relm4, riscv-rt, rust-bert, stylist, subxt, swc_common, swc_ecma_ast, swc_ecma_parser, tract-onnx, worker, xilem, yew-router.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/rust-crate.md: 0.
- Left for you in the Inbox: 16 (16 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/rust-crate.md: 0.
- Left for you in the Inbox: 16 (16 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
