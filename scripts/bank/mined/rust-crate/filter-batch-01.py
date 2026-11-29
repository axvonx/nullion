"""Filter batch-01 mined names into rust-crate candidates (scope: Name a Rust crate)."""
import json
import re
import sys

batch, out_candidates, out_aliases = sys.argv[1], sys.argv[2], sys.argv[3]

# Familiarity tiers for the notable names; everything else is judged heisenbug.
TIERS = {
    "off-by-one": ["clap", "libc"],
    "npe": ["actix-web", "axum", "bincode", "crossbeam", "rayon", "thiserror", "futures",
            "chrono", "criterion", "lazy-static", "hashbrown", "itertools", "indexmap",
            "indicatif", "dashmap", "base64", "tracing", "image", "bitflags", "hex"],
    "leak": ["anyhow", "bytes", "env-logger", "hyper", "once-cell", "diesel", "flate2", "h2",
             "http", "tokio-util", "async-trait", "byteorder", "getrandom", "memchr", "rustls",
             "hyper-tls", "hyper-rustls", "http-body", "headers", "humantime", "cookie-store",
             "curl", "cxx", "deadpool", "handlebars"],
    "race": ["async-std", "smol", "nom", "petgraph", "parking-lot", "async-io", "async-channel",
             "async-executor", "async-lock", "async-global-executor", "async-task",
             "async-compression", "crossbeam-channel", "crossbeam-deque", "crossbeam-utils",
             "crossbeam-queue", "ndarray", "fastrand", "heck", "itoa"],
    "heisenbug": ["slab", "arrayvec", "roaring", "mio", "crossbeam-epoch", "smallvec", "bumpalo",
                  "parking-lot-core", "framehop", "kvm-ioctls", "jemalloc-sys", "arc-swap", "fxhash"],
}
JUDGE = {name: tier for tier, names in TIERS.items() for name in names}

# Rust's own toolchain (cargo and its own library crates, the compiler's builtins) and a doc package.
DROP = {"cargo", "compiler-builtins", "cargo-test-macro", "cargo-util", "cargo-platform",
        "cargo-util-schemas", "cargo-credential", "cargo-credential-libsecret", "gtk-rs-lgpl-docs"}

VERSION = re.compile(r"-\d+(\.\d+)*$")
NAME = re.compile(r"[a-z0-9][a-z0-9_-]*")

kept = {}
with open(batch, encoding="utf-8") as fh:
    for raw in fh:
        line = raw.strip()
        if not line or line.startswith("#") or " " in line:
            continue
        name = line[len("rust-"):] if line.startswith("rust-") else line
        name = VERSION.sub("", name)  # Debian version suffixes: rust-clap-3, rust-gio-0.18
        if name in DROP or not NAME.fullmatch(name) or name in kept:
            continue
        kept[name] = {
            "name": name,
            "aliases": [],
            "judge": JUDGE.get(name, "heisenbug"),
            "evidence": line,
            "why": "published crate on crates.io",
        }

entries = list(kept.values())
by_name = {e["name"]: e for e in entries}
for name in ("arc-swap", "arrayvec", "fxhash", "framehop", "kvm-ioctls", "jemalloc-sys"):
    assert name in by_name, name

data = {
    "rust-crate": entries,
    "womm_candidates": [
        dict(by_name[n], why=w) for n, w in [
            ("arrayvec", "fixed-capacity vectors everyone reaches for as obscure"),
            ("fxhash", "a hasher people assume is exotic but is a plain crate"),
            ("arc-swap", "atomic Arc swapping, the clever-sounding pick"),
        ]
    ],
    "bitflip_candidates": [
        dict(by_name[n], why=w) for n, w in [
            ("framehop", "stack unwinding in a single crate"),
            ("kvm-ioctls", "raw KVM ioctl wrappers"),
            ("jemalloc-sys", "bindings to the jemalloc allocator"),
        ]
    ],
}

with open(out_candidates, "w", encoding="utf-8") as fh:
    json.dump(data, fh, ensure_ascii=False, indent=1)
    fh.write("\n")
with open(out_aliases, "w", encoding="utf-8") as fh:
    json.dump({}, fh)
    fh.write("\n")

print(len(entries), file=sys.stderr)
