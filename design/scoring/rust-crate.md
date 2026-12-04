# Scoring: rust-crate (Name a Rust crate)

878 answers (Bit Flip and Works on my machine left out); 67 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (1%) | 5 | 0 |
| npe | 203 (23%) | 202 | 0 |
| leak | 58 (7%) | 59 | 0 |
| race | 34 (4%) | 33 | 0 |
| heisenbug | 578 (66%) | 579 | 0 |

Same tier as today: 875/878 (100%).

## Off-by-one (5)

serde 5.0 [0c 924q 0f 0s], regex 5.0 [0c 266008q 1f 0s], log 4.5 [0c 0q 0f 0s], rand 4.5 [0c 0q 4f 0s], chrono 4.5 [0c 1018q 0f 0s]

## Null pointer exception (203)

time 4.4 [0c 0q 41f 0s], serde_json 4.3 [0c 152q 0f 0s], reqwest 4.3 [0c 230q 1f 0s], clap 4.2 [0c 0q 0f 0s], tokio 4.2 [0c 0q 0f 0s], url 4.2 [0c 0q 0f 0s], uuid 4.1 [0c 3581q 7f 0s], criterion 4.0* [0c 0q 11f 0s], itertools 4.0* [0c 3113q 0f 0s], thiserror 4.0* [0c 11q 0f 0s], image 4.0* [0c 0q 2f 0s], redis 4.0* [0c 26013q 43f 0s], rocket 4.0* [0c 0q 6f 0s], bytes 4.0* [0c 7793q 0f 0s], http 4.0* [0c 71956q 0f 0s], toml 4.0* [0c 260q 0f 0s], xml 4.0* [0c 0q 0f 0s], anyhow 3.9 [0c 0q 0f 0s], libc 3.7 [0c 1114q 0f 0s], hyper 3.7 [0c 0q 0f 0s], futures 3.7 [0c 0q 1f 0s], openssl 3.5 [0c 19787q 63f 0s], csv 3.5 [0c 0q 0f 0s], diesel 3.5 [0c 0q 1f 14288s], actix 3.4 [0c 0q 0f 0s], sha2 3.4 [0c 151q 5f 0s], rayon 3.4 [0c 0q 1f 0s], actix-web 3.3 [0c 511q 0f 0s], tempfile 3.3 [0c 1055q 0f 0s], parking_lot 3.2 [0c 0q 0f 0s], rustls 3.2 [0c 0q 1f 1s], warp 3.2 [0c 0q 0f 0s], hashbrown 3.2 [0c 0q 0f 0s], tracing 3.1 [0c 0q 0f 0s], ring 3.0 [0c 0q 3f 1s], flate2 3.0 [0c 0q 0f 0s], nix 3.0 [0c 0q 0f 0s], axum 3.0 [0c 153q 0f 0s], base64 3.0* [0c 11368q 14f 0s], hex 3.0* [0c 0q 0f 0s], lazy-static 3.0* [0c 33q 0f 0s], quote 3.0* [0c 0q 0f 0s], curl 3.0* [0c 0q 68f 0s], sha1 3.0* [0c 2167q 0f 0s], once_cell 3.0* [0c 0q 0f 0s], zip 3.0* [0c 0q 0f 0s], rusqlite 3.0* [0c 34q 1f 0s], semver 3.0* [0c 672q 0f 0s], colored 3.0* [0c 0q 2f 0s], num 3.0* [0c 0q 0f 0s], yaml 3.0* [0c 15569q 0f 0s], xz 3.0* [0c 0q 0f 0s], sqlx 3.0 [0c 208q 2f 17775s], glob 3.0 [0c 4357q 2f 0s], spin 2.9 [0c 0q 0f 0s], structopt 2.9 [0c 31q 2f 0s], md-5 2.9 [0c 0q 0f 0s], nom 2.9 [0c 0q 0f 0s], rocksdb 2.9 [0c 492q 26f 0s], insta 2.9 [0c 0q 0f 0s] ...

## Memory leak (58)

urlencoding 2.0 [0c 2331q 0f 0s], dbus 2.0 [0c 1910q 54f 0s], pbkdf2 1.9 [0c 441q 0f 0s], ssh2 1.9 [0c 141q 0f 0s], alsa 1.9 [0c 2170q 0f 0s], inotify 1.9 [0c 947q 0f 0s], jsonschema 1.9 [0c 3469q 2f 0s], webbrowser 1.9 [0c 30729q 2f 0s], hexdump 1.9 [0c 490q 0f 0s], shlex 1.8 [0c 95q 0f 0s], io-uring 1.8 [0c 43q 0f 0s], sqlparser 1.8 [0c 140q 1f 0s], winreg 1.8 [0c 163q 3f 0s], gtk4 1.7 [0c 253q 0f 0s], udev 1.7 [0c 2027q 8f 0s], gstreamer 1.7 [0c 5133q 56f 0s], freetype 1.7 [0c 527q 58f 0s], thread-local 1.7 [0c 591q 0f 0s], elliptic-curve 1.7 [0c 699q 0f 0s], event-listener 1.7 [0c 2558q 0f 0s], ecdsa 1.7 [0c 710q 1f 0s], vt100 1.6 [0c 112q 1f 0s], linked-hash-map 1.6 [0c 705q 0f 0s], xattr 1.5 [0c 214q 2f 0s], async-task 1.5 [0c 14534q 0f 0s], webp 1.5 [0c 810q 0f 0s], bstr 1.5 [0c 179q 0f 0s], timeago 1.4 [0c 135q 0f 0s], mac_address 1.4 [0c 2001q 0f 0s], gix 1.4 [0c 0q 17f 12181s], concurrent-queue 1.3 [0c 96q 9f 0s], typeid 1.3 [0c 278q 1f 0s], edit-distance 1.3 [0c 259q 0f 0s], enumset 1.3 [0c 103q 0f 0s], numpy 1.1 [0c 113879q 0f 0s], xmlparser 1.1 [0c 13905q 0f 0s], simba 1.1 [0c 84q 1f 0s], handlebars 1.0* [0c 7690q 1f 0s], errno 1.0* [0c 565q 1f 0s], versions 1.0* [0c 7052q 1f 0s], selectors 1.0* [0c 15378q 0f 0s], argparse 1.0* [0c 3591q 0f 0s], rrule 1.0 [0c 244q 0f 0s], yubico 1.0 [0c 123q 0f 0s], arraydeque 0.9 [0c 91q 0f 0s], imagesize 0.9 [0c 550q 1f 0s], widestring 0.9 [0c 114q 0f 0s], twofish 0.9 [0c 31q 1f 0s], gpgme 0.8 [0c 73q 53f 0s], vsprintf 0.8 [0c 9538q 0f 0s], vhost 0.8 [0c 2783q 0f 0s], xmlwriter 0.8 [0c 492q 0f 0s], replace-with 0.7 [0c 315q 0f 0s], thread-priority 0.6 [0c 236q 0f 0s], vcpkg 0.6 [0c 659q 10f 0s], alloca 0.5 [0c 89q 0f 0s], wadl 0.3 [0c 215q 0f 0s], sprintf 0.0* [0c 9538q 0f 0s]

## Race condition (34)

memmap2 2.0 [0c 20q 0f 0s], petgraph 1.9 [0c 28q 0f 0s], ratatui 1.9 [0c 0q 0f 0s], json5 1.9 [0c 24q 1f 0s], glow 1.9 [0c 0q 28f 0s], minijinja 1.8 [0c 0q 2f 2836s], cbindgen 1.7 [0c 0q 44f 2973s], web-sys 1.7 [0c 25q 0f 0s], html2text 1.7 [0c 0q 22f 0s], glib 1.7 [0c 0q 61f 0s], capstone 1.7 [0c 0q 37f 0s], hkdf 1.6 [0c 16q 0f 0s], lalrpop 1.6 [0c 0q 2f 3518s], libseccomp 1.4 [0c 0q 43f 0s], simd-json 1.4 [0c 0q 29f 0s], wasmi 1.4 [0c 0q 2f 2354s], hashlink 1.4 [0c 11q 10f 0s], xshell 1.4 [0c 16q 0f 0s], resvg 1.3 [0c 0q 22f 0s], varint 1.3 [0c 14q 0f 0s], matchit 1.3 [0c 24q 4f 0s], tiff 1.3 [0c 0q 59f 0s], xcursor 1.3 [0c 13q 1f 0s], zopfli 1.2 [0c 9q 37f 0s], tree-sitter-c 1.2 [0c 0q 29f 0s], oxipng 1.2 [0c 0q 25f 4342s], tree-sitter-go 1.2 [0c 0q 20f 0s], tree-sitter-bash 1.1 [0c 0q 21f 0s], tree-sitter-lua 1.1 [0c 0q 23f 0s], r2d2 1.1 [0c 12q 1f 0s], libadwaita 1.1 [0c 0q 42f 0s], wayland-protocols 1.0 [0c 0q 51f 0s], socketpair 1.0 [0c 22q 0f 0s], lol-html 0.9 [0c 0q 2f 2106s]

## Heisenbug (578)

crossbeam-utils 2.0 [0c 0q 0f 0s], rand_core 2.0 [0c 0q 0f 0s], serde_urlencoded 2.0 [0c 0q 0f 0s], postcard 2.0 [0c 0q 1f 0s], zeroize 1.9 [0c 0q 0f 0s], httparse 1.9 [0c 0q 0f 0s], dialoguer 1.9 [0c 0q 0f 0s], notify 1.9 [0c 0q 4f 0s], mockall 1.9 [0c 5q 0f 0s], icu 1.9 [0c 0q 0f 0s], euclid 1.9 [0c 0q 0f 0s], k256 1.9 [0c 0q 0f 0s], humantime 1.9 [0c 0q 0f 0s], flume 1.9 [0c 0q 4f 0s], yaml-rust 1.9 [0c 0q 0f 0s], serde_core 1.9 [0c 0q 0f 0s], crossbeam-queue 1.9 [0c 0q 0f 0s], human-panic 1.9 [0c 0q 0f 0s], murmur3 1.9 [0c 0q 1f 0s], cgmath 1.9 [0c 0q 0f 0s], capnp 1.8 [0c 0q 0f 0s], crossbeam-epoch 1.8 [0c 0q 0f 0s], yaml-serde 1.8 [0c 0q 0f 0s], unicode-width 1.8 [0c 0q 0f 0s], proc-macro2 1.8 [0c 0q 0f 0s], moka 1.8 [0c 0q 0f 0s], http-body 1.8 [0c 0q 0f 0s], quanta 1.8 [0c 0q 1f 0s], bit-vec 1.8 [0c 2q 0f 0s], utoipa 1.8 [0c 0q 0f 0s], roaring 1.8 [0c 0q 2f 0s], bytemuck 1.8 [0c 0q 0f 0s], egg 1.8 [0c 0q 0f 0s], cxx 1.8 [0c 0q 0f 0s], tiny-http 1.8 [0c 0q 0f 0s], x509-parser 1.8 [0c 0q 0f 0s], x25519-dalek 1.8 [0c 0q 0f 0s], bpaf 1.8 [0c 0q 0f 0s], goblin 1.8 [0c 0q 0f 0s], volatile 1.8 [0c 0q 0f 0s], strum 1.8 [0c 0q 0f 0s], rand_pcg 1.8 [0c 0q 0f 0s], x509-cert 1.8 [0c 0q 0f 0s], hyper-tls 1.8 [0c 0q 0f 0s], histogram 1.8 [0c 0q 0f 0s], textwrap 1.8 [0c 0q 0f 0s], slotmap 1.8 [0c 0q 0f 0s], pin-project-lite 1.8 [0c 0q 0f 0s], ulid 1.8 [0c 8q 1f 0s], chacha20 1.8 [0c 0q 0f 0s], chumsky 1.7 [0c 0q 0f 0s], getset 1.7 [0c 0q 0f 0s], derivative 1.7 [0c 0q 0f 0s], fastrand 1.7 [0c 0q 0f 0s], clap_complete 1.7 [0c 0q 0f 0s], rustversion 1.7 [0c 0q 2f 11s], tokio-test 1.7 [0c 0q 0f 0s], serde-value 1.7 [0c 0q 0f 0s], tower-layer 1.7 [0c 0q 0f 0s], ringbuf 1.7 [0c 0q 0f 0s] ...

## Recency: lifted one tier by a rise in the last two years

- ratatui: Heisenbug -> Race condition — hn "ratatui": 97 in the two years to 2024-12, 320 since (224 of them in the last 12 months), by 57 people before and 224 since in 206 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
