# Scoring: rust-crate (Name a Rust crate)

878 answers (Bit Flip and Works on my machine left out); 67 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 5 (1%) | 5 | 0 |
| npe | 204 (23%) | 203 | 0 |
| leak | 38 (4%) | 38 | 0 |
| race | 37 (4%) | 32 | 0 |
| heisenbug | 594 (68%) | 600 | 0 |

Same tier as today: 871/878 (99%).

## Off-by-one (5)

serde 5.0 [0c 924q 0f 0s 265p], regex 5.0 [0c 266008q 1f 0s 0p], log 4.5 [0c 0q 0f 0s 0p], rand 4.5 [0c 0q 4f 0s 0p], chrono 4.5 [0c 1018q 0f 0s 0p]

## Null pointer exception (204)

time 4.4 [0c 0q 41f 0s 0p], serde_json 4.3 [0c 152q 0f 0s 37p], reqwest 4.3 [0c 230q 1f 0s 54p], clap 4.2 [0c 0q 0f 0s 0p], tokio 4.2 [0c 0q 0f 0s 577p], url 4.2 [0c 0q 0f 0s 0p], uuid 4.1 [0c 3581q 7f 0s 0p], criterion 4.0* [0c 0q 11f 0s 0p], itertools 4.0* [0c 3113q 0f 0s 0p], thiserror 4.0* [0c 11q 0f 0s 90p], image 4.0* [0c 0q 2f 0s 0p], redis 4.0* [0c 26013q 43f 0s 0p], rocket 4.0* [0c 0q 6f 0s 4p], bytes 4.0* [0c 7793q 0f 0s 0p], http 4.0* [0c 71956q 0f 0s 0p], toml 4.0* [0c 260q 0f 0s 0p], xml 4.0* [0c 0q 0f 0s 0p], anyhow 3.9 [0c 0q 0f 0s 0p], libc 3.7 [0c 1114q 0f 0s 0p], hyper 3.7 [0c 0q 0f 0s 0p], futures 3.7 [0c 0q 1f 0s 6p], openssl 3.5 [0c 19787q 63f 0s 0p], csv 3.5 [0c 0q 0f 0s 3p], diesel 3.5 [0c 0q 1f 14288s 4p], actix 3.4 [0c 0q 0f 0s 0p], sha2 3.4 [0c 151q 5f 0s 0p], rayon 3.4 [0c 0q 1f 0s 0p], actix-web 3.3 [0c 511q 0f 0s 47p], tempfile 3.3 [0c 1055q 0f 0s 0p], parking_lot 3.2 [0c 0q 0f 0s 0p], rustls 3.2 [0c 0q 1f 1s 84p], warp 3.2 [0c 0q 0f 0s 0p], hashbrown 3.2 [0c 0q 0f 0s 26p], tracing 3.1 [0c 0q 0f 0s 0p], ring 3.0 [0c 0q 3f 1s 0p], flate2 3.0 [0c 0q 0f 0s 6p], nix 3.0 [0c 0q 0f 0s 0p], axum 3.0 [0c 153q 0f 0s 279p], base64 3.0* [0c 11368q 14f 0s 0p], hex 3.0* [0c 0q 0f 0s 0p], lazy-static 3.0* [0c 33q 0f 0s 0p], quote 3.0* [0c 0q 0f 0s 0p], curl 3.0* [0c 0q 68f 0s 0p], sha1 3.0* [0c 2167q 0f 0s 0p], once_cell 3.0* [0c 0q 0f 0s 9p], zip 3.0* [0c 0q 0f 0s 0p], rusqlite 3.0* [0c 34q 1f 0s 20p], semver 3.0* [0c 672q 0f 0s 0p], colored 3.0* [0c 0q 2f 0s 0p], num 3.0* [0c 0q 0f 0s 0p], yaml 3.0* [0c 15569q 0f 0s 0p], xz 3.0* [0c 0q 0f 0s 0p], sqlx 3.0 [0c 208q 2f 17775s 155p], glob 3.0 [0c 4357q 2f 0s 0p], spin 2.9 [0c 0q 0f 0s 0p], structopt 2.9 [0c 31q 2f 0s 4p], md-5 2.9 [0c 0q 0f 0s 0p], nom 2.9 [0c 0q 0f 0s 2p], rocksdb 2.9 [0c 492q 26f 0s 0p], insta 2.9 [0c 0q 0f 0s 1p] ...

## Memory leak (38)

dbus 2.0 [0c 1910q 54f 0s 0p], pbkdf2 1.9 [0c 441q 0f 0s 0p], ssh2 1.9 [0c 141q 0f 0s 0p], alsa 1.9 [0c 2170q 0f 0s 0p], inotify 1.9 [0c 947q 0f 0s 0p], jsonschema 1.9 [0c 3469q 2f 0s 0p], hexdump 1.9 [0c 490q 0f 0s 0p], shlex 1.8 [0c 95q 0f 0s 0p], io-uring 1.8 [0c 43q 0f 0s 72p], sqlparser 1.8 [0c 140q 1f 0s 9p], winreg 1.8 [0c 163q 3f 0s 1p], gtk4 1.7 [0c 253q 0f 0s 7p], udev 1.7 [0c 2027q 8f 0s 0p], gstreamer 1.7 [0c 5133q 56f 0s 0p], freetype 1.7 [0c 527q 58f 0s 0p], thread-local 1.7 [0c 591q 0f 0s 0p], elliptic-curve 1.7 [0c 699q 0f 0s 0p], ecdsa 1.7 [0c 710q 1f 0s 0p], vt100 1.6 [0c 112q 1f 0s 0p], xattr 1.5 [0c 214q 2f 0s 0p], webp 1.5 [0c 810q 0f 0s 0p], mac_address 1.4 [0c 2001q 0f 0s 0p], gix 1.4 [0c 0q 17f 12181s 37p], concurrent-queue 1.3 [0c 96q 9f 0s 0p], edit-distance 1.3 [0c 259q 0f 0s 0p], numpy 1.1 [0c 113879q 0f 0s 0p], errno 1.0* [0c 565q 1f 0s 0p], rrule 1.0 [0c 244q 0f 0s 0p], yubico 1.0 [0c 123q 0f 0s 0p], arraydeque 0.9 [0c 91q 0f 0s 0p], imagesize 0.9 [0c 550q 1f 0s 0p], widestring 0.9 [0c 114q 0f 0s 0p], twofish 0.9 [0c 31q 1f 0s 0p], gpgme 0.8 [0c 73q 53f 0s 0p], thread-priority 0.6 [0c 236q 0f 0s 0p], vcpkg 0.6 [0c 659q 10f 0s 0p], alloca 0.5 [0c 89q 0f 0s 0p], wadl 0.3 [0c 215q 0f 0s 0p]

## Race condition (37)

memmap2 2.0 [0c 20q 0f 0s 5p], petgraph 1.9 [0c 28q 0f 0s 10p], json5 1.9 [0c 24q 1f 0s 0p], glow 1.9 [0c 0q 28f 0s 0p], minijinja 1.8 [0c 0q 2f 2836s 15p], cbindgen 1.7 [0c 0q 44f 2973s 11p], web-sys 1.7 [0c 25q 0f 0s 13p], html2text 1.7 [0c 0q 22f 0s 5p], glib 1.7 [0c 0q 61f 0s 0p], capstone 1.7 [0c 0q 37f 0s 0p], zlib-rs 1.6 [0c 0q 2f 725s 31p], hkdf 1.6 [0c 16q 0f 0s 0p], lalrpop 1.6 [0c 0q 2f 3518s 7p], bstr 1.5 [0c 0q 0f 0s 18p], bumpalo 1.5 [0c 0q 0f 0s 28p], askama 1.5 [0c 0q 0f 0s 23p], libseccomp 1.4 [0c 0q 43f 0s 0p], simd-json 1.4 [0c 0q 29f 0s 5p], wasmi 1.4 [0c 0q 2f 2354s 16p], wayland-client 1.4 [0c 0q 0f 0s 25p], hashlink 1.4 [0c 11q 10f 0s 0p], resvg 1.3 [0c 0q 22f 0s 17p], varint 1.3 [0c 14q 0f 0s 0p], wayland-server 1.3 [0c 0q 1f 0s 22p], tiff 1.3 [0c 0q 59f 0s 0p], xcursor 1.3 [0c 13q 1f 0s 0p], zopfli 1.2 [0c 9q 37f 0s 37p], tree-sitter-c 1.2 [0c 0q 29f 0s 0p], oxipng 1.2 [0c 0q 25f 4342s 15p], tree-sitter-go 1.2 [0c 0q 20f 0s 0p], tree-sitter-bash 1.1 [0c 0q 21f 0s 0p], tree-sitter-lua 1.1 [0c 0q 23f 0s 1p], r2d2 1.1 [0c 12q 1f 0s 0p], libadwaita 1.1 [0c 0q 42f 0s 0p], wayland-protocols 1.0 [0c 0q 51f 0s 42p], socketpair 1.0 [0c 22q 0f 0s 0p], lol-html 0.9 [0c 0q 2f 2106s 1p]

## Heisenbug (594)

urlencoding 2.0 [0c 0q 0f 0s 2p], crossbeam-utils 2.0 [0c 0q 0f 0s 3p], rand_core 2.0 [0c 0q 0f 0s 0p], serde_urlencoded 2.0 [0c 0q 0f 0s 0p], postcard 2.0 [0c 0q 1f 0s 0p], zeroize 1.9 [0c 0q 0f 0s 0p], httparse 1.9 [0c 0q 0f 0s 2p], dialoguer 1.9 [0c 0q 0f 0s 0p], notify 1.9 [0c 0q 4f 0s 0p], mockall 1.9 [0c 5q 0f 0s 0p], icu 1.9 [0c 0q 0f 0s 9p], euclid 1.9 [0c 0q 0f 0s 0p], k256 1.9 [0c 0q 0f 0s 0p], humantime 1.9 [0c 0q 0f 0s 0p], flume 1.9 [0c 0q 4f 0s 0p], yaml-rust 1.9 [0c 0q 0f 0s 0p], webbrowser 1.9 [0c 0q 2f 0s 0p], serde_core 1.9 [0c 0q 0f 0s 2p], crossbeam-queue 1.9 [0c 0q 0f 0s 0p], human-panic 1.9 [0c 0q 0f 0s 0p], murmur3 1.9 [0c 0q 1f 0s 0p], cgmath 1.9 [0c 0q 0f 0s 2p], capnp 1.8 [0c 0q 0f 0s 0p], crossbeam-epoch 1.8 [0c 0q 0f 0s 0p], yaml-serde 1.8 [0c 0q 0f 0s 0p], unicode-width 1.8 [0c 0q 0f 0s 3p], proc-macro2 1.8 [0c 0q 0f 0s 12p], moka 1.8 [0c 0q 0f 0s 0p], http-body 1.8 [0c 0q 0f 0s 14p], quanta 1.8 [0c 0q 1f 0s 0p], bit-vec 1.8 [0c 2q 0f 0s 0p], utoipa 1.8 [0c 0q 0f 0s 4p], roaring 1.8 [0c 0q 2f 0s 0p], bytemuck 1.8 [0c 0q 0f 0s 15p], egg 1.8 [0c 0q 0f 0s 0p], cxx 1.8 [0c 0q 0f 0s 0p], tiny-http 1.8 [0c 0q 0f 0s 14p], x509-parser 1.8 [0c 0q 0f 0s 1p], x25519-dalek 1.8 [0c 0q 0f 0s 0p], bpaf 1.8 [0c 0q 0f 0s 1p], goblin 1.8 [0c 0q 0f 0s 0p], volatile 1.8 [0c 0q 0f 0s 0p], strum 1.8 [0c 0q 0f 0s 0p], rand_pcg 1.8 [0c 0q 0f 0s 0p], x509-cert 1.8 [0c 0q 0f 0s 4p], hyper-tls 1.8 [0c 0q 0f 0s 0p], histogram 1.8 [0c 0q 0f 0s 0p], textwrap 1.8 [0c 0q 0f 0s 6p], slotmap 1.8 [0c 0q 0f 0s 9p], pin-project-lite 1.8 [0c 0q 0f 0s 0p], ulid 1.8 [0c 8q 1f 0s 0p], chacha20 1.8 [0c 0q 0f 0s 0p], chumsky 1.7 [0c 0q 0f 0s 10p], getset 1.7 [0c 0q 0f 0s 0p], derivative 1.7 [0c 0q 0f 0s 0p], fastrand 1.7 [0c 0q 0f 0s 3p], clap_complete 1.7 [0c 0q 0f 0s 0p], rustversion 1.7 [0c 0q 2f 11s 0p], tokio-test 1.7 [0c 0q 0f 0s 1p], serde-value 1.7 [0c 0q 0f 0s 1p] ...

## Recency: lifted one tier by a rise in the last two years

- ratatui: Memory leak -> Null pointer exception — hn "ratatui": 97 in the two years to 2024-12, 317 since (221 of them in the last 12 months), by 57 people before and 221 since in 204 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
