import json
import re
import sys

BATCH = "/Users/axvon/nullion/scripts/bank/mined/rust-crate/batch-01.txt"
OUT_CAND = "/Users/axvon/nullion/scripts/bank/mined/rust-crate/batch-01.a-candidates.json"
OUT_ALIAS = "/Users/axvon/nullion/scripts/bank/mined/rust-crate/batch-01.a-aliases.json"

# Rust's own toolchain (scope: Out) and a docs package, not crates to depend on.
DROP_EXPLICIT = {
    "cargo", "cargo-c", "cargo-credential-libsecret", "cargo-debstatus",
    "cargo-lichking", "cargo-mutants", "cargo-outdated", "gtk-rs-lgpl-docs",
}

OFF_BY_ONE = {"chrono", "clap"}
NPE = {
    "actix-web", "async-trait", "axum", "bincode", "bitflags", "byteorder",
    "criterion", "crossbeam", "csv", "derivative", "either", "env-logger",
    "futures", "glob", "http", "image", "itertools", "lazy-static", "libc",
}
LEAK = {
    "addr2line", "aes", "aes-gcm", "aho-corasick", "anyhow", "ansi-term",
    "backtrace", "base64", "bytes", "bzip2", "cfg-if", "cpp-demangle",
    "encoding", "errno", "flate2", "getopts", "hex", "hyper", "mdbook",
}
RACE = set("""
ab-glyph actix-codec actix-derive actix-http actix-macros actix-rt actix-server
actix-service aead ahash alacritty-terminal allocator-api2 alsa annotate-snippets
ansi-escapes anstream approx arbitrary arboard arc-swap argh argon2 ashpd
assert-cmd async-attributes async-broadcast async-channel async-compression
async-executor async-fs async-global-executor async-io async-lock async-mutex
async-process async-recursion async-stream async-task atomic-refcell atomic-waker
atty autocfg backoff bigdecimal bindgen bit-set bit-vec bitvec blake3 blocking
bson bstr bumpalo bytemuck cairo-rs calloop capnp capstone cargo-metadata cc
chacha20 chacha20poly1305 chrono-tz chumsky clang-sys clap-complete clipboard
cmake codespan-reporting colored combine compact-str compiler-builtins comrak
concurrent-queue config console const-oid core-affinity cpal crc critical-section
crossbeam-channel crossbeam-deque crossbeam-epoch crossterm crypto-bigint cssparser
ctor ctrlc curl cursive curve25519-dalek cxx darling dashmap dbus deadpool defmt
der derive-builder derive-more diesel diff digest directories dirs dialoguer
docopt dotenvy downcast-rs dtoa dunce dyn-clone ecdsa elliptic-curve embedded-io
encoding-rs enum-dispatch enumflags2 env-filter erased-serde error-chain euclid
event-listener exr eyre fancy-regex fastrand fiat-crypto fixedbitset fluent flume
fnv form-urlencoded fs-extra futures-channel futures-core futures-executor
futures-lite futures-task futures-util fxhash gdk-pixbuf gdk4 generator
generic-array getrandom gif gimli gio git2 gl glib globset glutin goblin grep
gstreamer gtk4 h2 half handlebars hashbrown heapless hkdf hmac html5ever http-body
httparse humantime iana-time-zone idna ignore indexmap indicatif inotify insta
interprocess intrusive-collections io-uring itoa jemalloc-sys jiff jobserver js-sys
json json5 jsonwebtoken keccak lalrpop lexical-core libadwaita libloading gix
""".split())

JUDGE_TEXT = {
    "off-by-one": "widely used crate",
    "npe": "many Rust programmers know it",
    "leak": "systems and Rust users know it",
    "race": "specialists in its field know it",
    "heisenbug": "niche or internal crate",
}

VERSION_SUFFIX = re.compile(r"-\d+(\.\d+)*$")

WOMM = ["arc-swap", "bumpalo", "crossbeam"]
BITFLIP = ["ego-tree", "la-arena", "bitvec"]


def judge_for(name):
    if name in OFF_BY_ONE:
        return "off-by-one"
    if name in NPE:
        return "npe"
    if name in LEAK:
        return "leak"
    if name in RACE:
        return "race"
    return "heisenbug"


def main():
    lines = open(BATCH, encoding="utf-8").read().splitlines()
    kept = []
    seen = set()
    dropped = {"version": 0, "explicit": 0}
    for raw in lines:
        tok = raw.strip()
        if not tok or tok.startswith("#"):
            continue
        name = tok[5:] if tok.startswith("rust-") else tok
        if name in DROP_EXPLICIT:
            dropped["explicit"] += 1
            continue
        if VERSION_SUFFIX.search(name):
            dropped["version"] += 1
            continue
        if name in seen:
            raise SystemExit(f"duplicate kept name: {name}")
        seen.add(name)
        judge = judge_for(name)
        kept.append({
            "name": name,
            "aliases": [],
            "judge": judge,
            "evidence": f"batch line: {tok}",
            "why": JUDGE_TEXT[judge],
        })

    for n in WOMM + BITFLIP:
        if n not in seen:
            raise SystemExit(f"pick not kept: {n}")

    womm = [{"name": n, "aliases": [], "judge": judge_for(n),
             "evidence": f"batch line: rust-{n}",
             "why": "the clever-looking pick players reach for"} for n in WOMM]
    bitflip = [{"name": n, "aliases": [], "judge": judge_for(n),
                "evidence": f"batch line: rust-{n}",
                "why": "single delightful deep cut"} for n in BITFLIP]

    out = {"rust-crate": kept, "womm_candidates": womm, "bitflip_candidates": bitflip}
    with open(OUT_CAND, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
        f.write("\n")
    with open(OUT_ALIAS, "w", encoding="utf-8") as f:
        f.write("{}\n")
    print(f"kept={len(kept)} dropped={dropped}", file=sys.stderr)
    print(len(kept))


if __name__ == "__main__":
    main()
