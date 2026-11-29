"""Turn the rust-crate batch into candidate JSON (membership per the scope spec).

Every kept entry comes from a `rust-<name>` line in the batch; the name is the
Debian package name with its `rust-` prefix and version suffix removed.
"""
import json
import re

BATCH = "/Users/axvon/nullion/scripts/bank/mined/rust-crate/batch-01.txt"
OUT = "/Users/axvon/nullion/scripts/bank/mined/rust-crate/batch-01.a-candidates.json"
ALIASES_OUT = "/Users/axvon/nullion/scripts/bank/mined/rust-crate/batch-01.a-aliases.json"

# Scope-spec examples and clear familiarity calls for the well-known crates.
FAMOUS = {
    "clap": "off-by-one",
    "libc": "npe",
    "crossbeam": "npe",
    "axum": "npe",
    "bincode": "npe",
    "actix-web": "npe",
    "async-trait": "npe",
    "futures": "npe",
    "anyhow": "leak",
    "hyper": "leak",
    "bytes": "leak",
    "env_logger": "leak",
    "chrono": "leak",
    "bitflags": "leak",
    "base64": "leak",
    "bindgen": "leak",
    "backtrace": "leak",
    "ahash": "leak",
    "http": "leak",
    "lazy-static": "leak",
    "itertools": "leak",
    "hashbrown": "leak",
    "hex": "leak",
    "either": "leak",
    "getrandom": "leak",
    "indexmap": "leak",
    "image": "leak",
    "mdbook": "leak",
    "cargo-mutants": "leak",
    "crossbeam-epoch": "heisenbug",
    "arrayvec": "heisenbug",
}

# Mid-familiarity crates: specialists in the field know them.
RACE = {
    "oxigraph", "resvg", "aho-corasick", "ansi-term", "anstream", "arc-swap",
    "argh", "arboard", "ashpd", "arbitrary", "approx", "atoi", "atomic-refcell",
    "atomic-waker", "atty", "async-channel", "async-compression", "async-executor",
    "async-fs", "async-global-executor", "async-io", "async-lock", "async-native-tls",
    "async-net", "async-process", "async-recursion", "async-signal",
    "async-std-resolver", "async-stream", "async-tar", "async-task", "async-tls",
    "async-tungstenite", "async-zip", "asynchronous-codec", "askama", "axum-server",
    "aya", "backoff", "backon", "bare-metal", "basic-toml", "bencher", "bgzip",
    "bigdecimal", "bit-field", "bit-set", "bit-vec", "bitfield", "bitstream-io",
    "bitvec", "blake2", "blake3", "blocking", "botan", "box-drawing",
    "brotli-decompressor", "bs58", "bson", "bstr", "allocator-api2", "ammonia",
    "annotate-snippets", "alsa", "argon2", "autocfg", "cc", "camino", "capnp",
    "cast", "chardetng", "cfg-if", "clap-complete", "colored", "comfy-table",
    "concurrent-queue", "console", "crossterm", "cssparser", "csv", "ctrlc", "curl",
    "curve25519-dalek", "dashmap", "data-encoding", "deadpool", "dialoguer",
    "diesel", "dirs", "directories", "dotenvy", "dyn-clone", "ed25519", "ecdsa",
    "enum-dispatch", "enum-iterator", "enumflags2", "errno", "eyre", "color-eyre",
    "euclid", "fastrand", "fern", "flate2", "flume", "fnv", "fixedbitset", "fontdb",
    "font-kit", "freetype", "futures-util", "futures-lite", "gix", "git2", "gimli",
    "glob", "globset", "goblin", "gtk4", "gstreamer", "glutin", "gl", "h2", "heapless",
    "half", "handlebars", "heck", "hostname", "html5ever", "html2text", "humantime",
    "indicatif", "inotify", "insta", "inquire", "io-uring", "is-terminal", "isahc",
    "itoa", "jsonwebtoken", "k256", "lalrpop", "lexopt", "libloading", "liblzma",
    "libsqlite3-sys", "nix", "nom", "notify", "ring", "sha2", "tracing",
    "cargo-util", "cargo-platform",
}

# Names that are the cliché "I'm being clever" pick, and delightful deep cuts.
WOMM = ["crossbeam", "arc-swap", "bumpalo"]
BITFLIP = ["framehop", "ambient-authority", "cov-mark"]

VERSION_SUFFIX = re.compile(r"-\d+(\.\d+)*$")
EXCLUDE = {"cargo"}  # Rust's own toolchain, Out per the scope spec
EXCLUDE_SUFFIX = ("-tests", "-docs")


def canon(raw):
    name = raw[len("rust-"):] if raw.startswith("rust-") else raw
    return VERSION_SUFFIX.sub("", name)


def key(name):
    return name.lower().replace("_", "-")


def judge(name):
    if name in FAMOUS:
        return FAMOUS[name]
    if name in RACE:
        return "race"
    return "heisenbug"


def main():
    raws = []
    with open(BATCH, encoding="utf-8") as f:
        for line in f:
            s = line.strip()
            if not s or s.startswith("##"):
                continue
            raws.append(s.split()[-1])

    kept = {}
    freetype_aliases = []
    for raw in raws:
        name = canon(raw)
        if name in EXCLUDE or name.endswith(EXCLUDE_SUFFIX) or name == "gtk-rs-lgpl-docs":
            continue
        if name == "freetype-rs":
            freetype_aliases.append("freetype-rs")
            continue
        k = key(name)
        if k in kept:
            continue
        kept[k] = {
            "name": name,
            "aliases": [],
            "judge": judge(name),
            "evidence": raw,
            "why": "published crate, named by its package name",
        }

    if "freetype" not in kept:
        raise SystemExit("freetype-rs alias target freetype not in batch")
    kept[key("freetype")]["aliases"].extend(freetype_aliases)

    rust_crate = list(kept.values())

    def pick(names):
        out = []
        for n in names:
            entry = kept.get(key(n))
            if entry is None:
                raise SystemExit(f"candidate {n!r} not kept")
            out.append(entry)
        return out

    result = {
        "rust-crate": rust_crate,
        "womm_candidates": pick(WOMM),
        "bitflip_candidates": pick(BITFLIP),
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=1, ensure_ascii=False)
        f.write("\n")
    with open(ALIASES_OUT, "w", encoding="utf-8") as f:
        json.dump({}, f)
        f.write("\n")
    print(len(rust_crate))


if __name__ == "__main__":
    main()
