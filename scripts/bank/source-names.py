#!/usr/bin/env python3
"""Where a category's answers come from, for players: bank/sources/<id>.json. Stdlib only, no LLM.

  python3 -I scripts/bank/source-names.py <id>... | --all

The file is {"sources": [{"name": "Google Fonts", "url": "https://fonts.google.com"}, ...]}: 1 to 3 entries, ordered by
how many of the category's tiered answers (every tier, never the Inbox) came from that source, most first. The UI
reads exactly this shape ("Answers drawn from Google Fonts, Wikipedia, Homebrew and more").

Provenance, per tiered answer (its name and aliases):
  - the filter's candidate records (scripts/bank/mined/<id>/*candidates.json) carry an "evidence" string ending in
    "(<source heading>)"; that heading is a source of the answer. An answer whose records all say "memory (no source)"
    counts for no source at all, even when some batch line happens to contain the name;
  - every other answer is attributed to every source heading whose harvested lines (mined/<id>/batch-NN.txt) name it,
    as whole words (pipeline.source_hits's rule): pins, older hand-built lines, free-form evidence, source-first lists;
  - source-first categories add the "sources" the builder stored in ~/nullion-corpora/derived/<id>.json.
Headings and builder labels are turned into player-facing names by the tables below. A heading or label no table knows
raises (add it to the table, with the name a player would recognise); there is no "Other". A category whose answers
cannot be attributed to any source raises too, and --all lists every such category before exiting non-zero.
"""
import json
import pathlib
import re
import sys
import importlib.util

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
OUT = REPO / "bank" / "sources"
MINED = HERE / "mined"
DERIVED = pathlib.Path("~/nullion-corpora/derived").expanduser()
MAX_SOURCES = 3
MAX_NGRAM = 8


class SourceError(RuntimeError):
    """A table is missing an entry or a file is malformed: a bug to fix, stops everything."""


class Unattributed(RuntimeError):
    """A category none of whose answers trace to a source: reported at the end of --all."""


def _pipeline():
    sys.path.insert(0, str(HERE))  # python -I drops the script dir from sys.path
    spec = importlib.util.spec_from_file_location("pipeline", HERE / "pipeline.py")
    assert spec is not None and spec.loader is not None
    m = importlib.util.module_from_spec(spec)
    sys.modules["pipeline"] = m
    spec.loader.exec_module(m)
    return m


# ---------------------------------------------------------------- display names

SRC = pathlib.Path("~/nullion-corpora/src").expanduser()


def tree_from_clone(tree: str, src: pathlib.Path = SRC) -> tuple[str, str] | None:
    """A tree TREES does not name, named from its clone's GitHub remote ("golang/arch"). Plans cite new
    trees every round (round 2: libxkbcommon, nmap, vim; round 4: golang, golang-arch, cpython-docs, seclists) and a
    hand-kept table stopped each build. None when the tree is not a clone with a GitHub origin: the caller raises."""
    import subprocess
    d = src / tree
    if not (d / ".git").exists():
        return None
    r = subprocess.run(["git", "-C", str(d), "remote", "get-url", "origin"], capture_output=True, text=True)
    m = re.fullmatch(r"(?:https://github\.com/|git@github\.com:)([\w.-]+)/([\w.-]+?)(?:\.git)?/?", r.stdout.strip())
    if r.returncode or not m:
        return None
    return S(f"{m.group(1)}/{m.group(2)}", f"https://github.com/{m.group(1)}/{m.group(2)}")  # as GitHub listings are named


def S(name: str, url: str) -> tuple[str, str]:
    assert url.startswith("https://"), url
    return (name, url)


WIKIPEDIA = S("Wikipedia", "https://en.wikipedia.org")
REPOLOGY = S("Repology", "https://repology.org")
DEBIAN = S("Debian", "https://www.debian.org")
HOMEBREW = S("Homebrew", "https://brew.sh")
WIKIDATA = S("Wikidata", "https://www.wikidata.org")
LINUX = S("Linux kernel source", "https://www.kernel.org")
FREEBSD = S("FreeBSD source", "https://www.freebsd.org")
MACOS = S("macOS", "https://www.apple.com/macos/")
GOOGLE_FONTS = S("Google Fonts", "https://fonts.google.com")
NERD_FONTS = S("Nerd Fonts", "https://www.nerdfonts.com")
POSTGRES = S("PostgreSQL source", "https://www.postgresql.org")
LLVM = S("LLVM source", "https://llvm.org")
GCC = S("GCC source", "https://gcc.gnu.org")
KUBERNETES = S("Kubernetes docs", "https://kubernetes.io")
MAME = S("MAME", "https://www.mamedev.org")
NIXPKGS = S("Nixpkgs", "https://nixos.org")
OPENSSL = S("OpenSSL source", "https://www.openssl.org")
MS_DOCS = S("Microsoft Learn", "https://learn.microsoft.com")
GITHUB_AWESOME = S("Awesome lists", "https://github.com/sindresorhus/awesome")
MAN_PAGES = S("man pages", "https://man7.org/linux/man-pages/")


def gh(repo: str, name: str | None = None, url: str | None = None) -> tuple[str, tuple[str, str]]:
    return repo, S(name or repo.split("/")[1], url or f"https://github.com/{repo}")


# "<owner>/<repo>" of a GitHub listing -> the source as a player knows it. Anything not here raises.
REPOS: dict[str, tuple[str, str]] = dict([
    ("kubernetes/website", KUBERNETES), ("torvalds/linux", LINUX), ("AsahiLinux/linux", LINUX),
    ("mamedev/mame", MAME), ("gcc-mirror/gcc", GCC), ("llvm/llvm-project", LLVM),
    ("freebsd/freebsd-src", FREEBSD), ("freebsd/freebsd-ports", S("FreeBSD Ports", "https://www.freebsd.org/ports/")),
    ("NixOS/nixpkgs", NIXPKGS), ("postgres/postgres", POSTGRES), ("openssl/openssl", OPENSSL),
    ("util-linux/util-linux", S("util-linux", "https://github.com/util-linux/util-linux")),
    ("ClickHouse/ClickHouse", S("ClickHouse source", "https://clickhouse.com")),
    ("ImageMagick/ImageMagick", S("ImageMagick (coders)", "https://imagemagick.org/script/formats.php")),
    ("scikit-learn/scikit-learn", S("scikit-learn", "https://scikit-learn.org")),
    ("ampl/gsl", S("GNU Scientific Library", "https://www.gnu.org/software/gsl/")),
    ("ARM-software/arm-trusted-firmware", S("Trusted Firmware-A", "https://www.trustedfirmware.org")),
    ("jgm/pandoc", S("Pandoc", "https://pandoc.org")),
    ("TheAlgorithms/Python", S("TheAlgorithms", "https://the-algorithms.com")),
    ("TheAlgorithms/C-Plus-Plus", S("TheAlgorithms", "https://the-algorithms.com")),
    ("TheAlgorithms/Rust", S("TheAlgorithms", "https://the-algorithms.com")),
    ("google/fonts", GOOGLE_FONTS), ("ryanoasis/nerd-fonts", NERD_FONTS),
    ("colour-science/colour", S("Colour (colour-science)", "https://www.colour-science.org")),
    ("iovisor/bcc", S("BCC", "https://github.com/iovisor/bcc")),
    ("TechEmpower/FrameworkBenchmarks", S("TechEmpower Framework Benchmarks", "https://www.techempower.com/benchmarks/")),
    ("duckdb/duckdb", S("DuckDB source", "https://duckdb.org")),
    ("networkx/networkx", S("NetworkX", "https://networkx.org")),
    ("apache/commons-rng", S("Apache Commons RNG", "https://commons.apache.org/proper/commons-rng/")),
    ("bulletphysics/bullet3", S("Bullet Physics", "https://pybullet.org")),
    ("CGAL/cgal", S("CGAL", "https://www.cgal.org")),
    ("rthalley/dnspython", S("dnspython", "https://www.dnspython.org")),
    ("videolan/vlc", S("VLC source", "https://www.videolan.org/vlc/")),
    ("faif/python-patterns", S("python-patterns", "https://github.com/faif/python-patterns")),
    ("scipy/scipy", S("SciPy", "https://scipy.org")),
    ("LLNL/sundials", S("SUNDIALS", "https://computing.llnl.gov/projects/sundials")),
    ("FFTW/fftw3", S("FFTW", "https://www.fftw.org")),
    ("coreutils/coreutils", S("GNU Coreutils", "https://www.gnu.org/software/coreutils/")),
    ("iproute2/iproute2", S("iproute2", "https://wiki.linuxfoundation.org/networking/iproute2")),
    ("systemd/systemd", S("systemd source", "https://systemd.io")),
    ("macports/macports-ports", S("MacPorts", "https://www.macports.org")),
    ("mysql/mysql-server", S("MySQL source", "https://www.mysql.com")),
    ("MariaDB/server", S("MariaDB source", "https://mariadb.org")),
    ("facebook/mysql-8.0", S("MySQL source", "https://www.mysql.com")),
    ("percona/percona-server", S("Percona Server source", "https://www.percona.com")),
    ("ARM-software/CMSIS_5", S("CMSIS", "https://www.arm.com/technologies/cmsis")),
    ("u-boot/u-boot", S("U-Boot source", "https://www.denx.de/wiki/U-Boot")),
    ("openjdk/jdk", S("OpenJDK source", "https://openjdk.org")),
    ("inikep/lzbench", S("lzbench", "https://github.com/inikep/lzbench")),
    ("apache/superset", S("Apache Superset", "https://superset.apache.org")),
    ("trinodb/trino", S("Trino source", "https://trino.io")),
    ("ben-manes/caffeine", S("Caffeine", "https://github.com/ben-manes/caffeine")),
    ("nabla-c0d3/sslyze", S("SSLyze", "https://github.com/nabla-c0d3/sslyze")),
    ("qemu/qemu", S("QEMU source", "https://www.qemu.org")),
    ("opencv/opencv", S("OpenCV", "https://opencv.org")),
    ("kornia/kornia", S("Kornia", "https://kornia.github.io")),
    ("cdnjs/cdnjs", S("cdnjs", "https://cdnjs.com")),
    ("OSGeo/PROJ", S("PROJ", "https://proj.org")),
    ("booksim/booksim2", S("BookSim", "https://github.com/booksim/booksim2")),
    ("gem5/gem5", S("gem5", "https://www.gem5.org")),
    ("git/git", S("Git source", "https://git-scm.com")),
    ("edgewall/trac", S("Trac", "https://trac.edgewall.org")),
    ("mantisbt/mantisbt", S("MantisBT", "https://mantisbt.org")),
    ("jamstack/jamstack.org", S("Jamstack", "https://jamstack.org")),
    ("tensorflow/probability", S("TensorFlow Probability", "https://www.tensorflow.org/probability")),
    ("blackjax-devs/blackjax", S("BlackJAX", "https://github.com/blackjax-devs/blackjax")),
    ("swisskyrepo/PayloadsAllTheThings", S("PayloadsAllTheThings", "https://swisskyrepo.github.io/PayloadsAllTheThings/")),
    ("OWASP/CheatSheetSeries", S("OWASP Cheat Sheet Series", "https://cheatsheetseries.owasp.org")),
    ("facebook/rocksdb", S("RocksDB source", "https://rocksdb.org")),
    ("cockroachdb/cockroach", S("CockroachDB source", "https://www.cockroachlabs.com")),
    ("CZ-NIC/bird", S("BIRD", "https://bird.network.cz")),
    ("simd-everywhere/simde", S("SIMDe", "https://github.com/simd-everywhere/simde")),
    ("xtensor-stack/xsimd", S("xsimd", "https://github.com/xtensor-stack/xsimd")),
    ("NetBSD/pkgsrc", S("pkgsrc", "https://www.pkgsrc.org")),
    ("prometheus/prometheus", S("Prometheus", "https://prometheus.io")),
    ("VictoriaMetrics/VictoriaMetrics", S("VictoriaMetrics", "https://victoriametrics.com")),
    ("oetiker/rrdtool-1.x", S("RRDtool", "https://oss.oetiker.ch/rrdtool/")),
    ("open-quantum-safe/liboqs", S("Open Quantum Safe", "https://openquantumsafe.org")),
    ("google/fuzzbench", S("FuzzBench", "https://google.github.io/fuzzbench/")),
    ("boostorg/math", S("Boost", "https://www.boost.org")),
    ("boostorg/random", S("Boost", "https://www.boost.org")),
    ("Consensys/gnark-crypto", S("gnark-crypto", "https://github.com/Consensys/gnark-crypto")),
    ("vim/vim", S("Vim source", "https://www.vim.org")),
    ("pygments/pygments", S("Pygments", "https://pygments.org")),
    ("YosysHQ/yosys", S("Yosys", "https://yosyshq.net/yosys/")),
    ("facebookresearch/faiss", S("Faiss", "https://faiss.ai")),
    ("lark-parser/lark", S("Lark", "https://github.com/lark-parser/lark")),
    ("rurban/smhasher", S("SMHasher", "https://github.com/rurban/smhasher")),
    ("jMetal/jMetal", S("jMetal", "https://github.com/jMetal/jMetal")),
    ("DefinitelyTyped/DefinitelyTyped", S("DefinitelyTyped", "https://definitelytyped.org")),
    ("scummvm/scummvm", S("ScummVM", "https://www.scummvm.org")),
    ("bytecodealliance/wasm-tools", S("wasm-tools", "https://github.com/bytecodealliance/wasm-tools")),
    ("rapidfuzz/RapidFuzz", S("RapidFuzz", "https://github.com/rapidfuzz/RapidFuzz")),
    ("mlpack/mlpack", S("mlpack", "https://www.mlpack.org")),
    ("bpftrace/bpftrace", S("bpftrace", "https://bpftrace.org")),
    ("brendangregg/perf-tools", S("perf-tools", "https://github.com/brendangregg/perf-tools")),
    ("tastejs/todomvc", S("TodoMVC", "https://todomvc.com")),
    ("libretro/RetroArch", S("RetroArch", "https://www.retroarch.com")),
    ("libretro/libretro-database", S("RetroArch", "https://www.retroarch.com")),
    ("libsdl-org/SDL", S("SDL", "https://www.libsdl.org")),
    ("ocornut/imgui", S("Dear ImGui", "https://github.com/ocornut/imgui")),
    ("tlaplus/Examples", S("TLA+ Examples", "https://github.com/tlaplus/Examples")),
    ("wireshark/wireshark", S("Wireshark source", "https://www.wireshark.org")),
    ("fortra/impacket", S("Impacket", "https://github.com/fortra/impacket")),
    ("godotengine/godot", S("Godot", "https://godotengine.org")),
    ("spack/spack-packages", S("Spack", "https://spack.io")),
    ("sched-ext/scx", S("sched_ext", "https://github.com/sched-ext/scx")),
    ("qknight/libnoise", S("libnoise", "https://github.com/qknight/libnoise")),
    ("ashima/webgl-noise", S("webgl-noise", "https://github.com/ashima/webgl-noise")),
    ("spdx/license-list-data", S("SPDX", "https://spdx.org")),
    ("apache/spark", S("Apache Spark", "https://spark.apache.org")),
    ("jameslyons/pycipher", S("pycipher", "https://github.com/jameslyons/pycipher")),
    ("recastnavigation/recastnavigation", S("Recast Navigation", "https://github.com/recastnavigation/recastnavigation")),
    ("capstone-engine/capstone", S("Capstone", "https://www.capstone-engine.org")),
    ("riscv/riscv-isa-manual", S("RISC-V ISA manual", "https://riscv.org")),
    ("assimp/assimp", S("Assimp", "https://www.assimp.org")),
    ("pytorch/pytorch", S("PyTorch", "https://pytorch.org")),
    ("google-deepmind/optax", S("Optax", "https://github.com/google-deepmind/optax")),
    ("keras-team/keras", S("Keras", "https://keras.io")),
    ("DEShawResearch/random123", S("Random123", "https://github.com/DEShawResearch/random123")),
    ("Luzkan/smells", S("Code smells catalog", "https://luzkan.github.io/smells/")),
    ("mdn/content", S("MDN Web Docs", "https://developer.mozilla.org")),
    ("gperftools/gperftools", S("gperftools", "https://github.com/gperftools/gperftools")),
    ("mkerrisk/man-pages", MAN_PAGES),
    ("python-rope/rope", S("Rope", "https://github.com/python-rope/rope")),
    ("slembcke/Chipmunk2D", S("Chipmunk2D", "https://chipmunk-physics.net")),
    ("jrouwe/JoltPhysics", S("Jolt Physics", "https://github.com/jrouwe/JoltPhysics")),
    ("flexible-collision-library/fcl", S("FCL", "https://github.com/flexible-collision-library/fcl")),
    ("danfis/libccd", S("libccd", "https://github.com/danfis/libccd")),
    ("python/cpython", S("CPython source", "https://www.python.org")),
    ("github/linguist", S("GitHub Linguist", "https://github.com/github-linguist/linguist")),
    ("FFmpeg/FFmpeg", S("FFmpeg source", "https://ffmpeg.org")),
    ("bluez/bluez", S("BlueZ", "https://www.bluez.org")),
    ("mozilla/rust-code-analysis", S("rust-code-analysis", "https://github.com/mozilla/rust-code-analysis")),
    ("Neo23x0/signature-base", S("Signature-Base", "https://github.com/Neo23x0/signature-base")),
    ("Yara-Rules/rules", S("YARA Rules", "https://github.com/Yara-Rules/rules")),
    ("elastic/protections-artifacts", S("Elastic protections", "https://github.com/elastic/protections-artifacts")),
    ("iluwatar/java-design-patterns", S("Java Design Patterns", "https://java-design-patterns.com")),
    ("libvirt/libvirt", S("libvirt", "https://libvirt.org")),
    ("stevearc/conform.nvim", S("conform.nvim", "https://github.com/stevearc/conform.nvim")),
    ("apache/arrow", S("Apache Arrow", "https://arrow.apache.org")),
    ("apache/cassandra", S("Apache Cassandra", "https://cassandra.apache.org")),
    ("aff3ct/aff3ct", S("AFF3CT", "https://aff3ct.github.io")),
    ("EleutherAI/lm-evaluation-harness", S("LM Evaluation Harness", "https://github.com/EleutherAI/lm-evaluation-harness")),
    ("headmyshoulder/odeint-v2", S("odeint", "https://github.com/headmyshoulder/odeint-v2")),
    ("gnu-octave/octave", S("GNU Octave", "https://octave.org")),
    ("petsc/petsc", S("PETSc", "https://petsc.org")),
])

# Local source trees ("src/<tree>", or "kernel", the Linux Documentation tree) behind head-noun and registry headings.
TREES: dict[str, tuple[str, str]] = {
    "kernel": LINUX, "linux": LINUX, "linux-admin-guide": LINUX, "freebsd": FREEBSD, "freebsd-signal": FREEBSD,
    "xnu": S("XNU source", "https://github.com/apple-oss-distributions/xnu"),
    "llvm": LLVM, "cpython": S("CPython source", "https://www.python.org"), "postgres": POSTGRES,
    "openjdk": S("OpenJDK source", "https://openjdk.org"), "rust": S("Rust source", "https://www.rust-lang.org"),
    "win32": MS_DOCS, "windows-driver-docs": MS_DOCS,
    "redis": S("Redis source", "https://redis.io"), "illumos-gate": S("illumos source", "https://illumos.org"),
    "folly": S("Folly", "https://github.com/facebook/folly"), "abseil": S("Abseil", "https://abseil.io"),
    "systemd": S("systemd source", "https://systemd.io"), "nasm": S("NASM", "https://www.nasm.us"),
    "bison": S("GNU Bison", "https://www.gnu.org/software/bison/"),
    "complexity-zoology": S("Complexity Zoo", "https://complexityzoo.net"),
    "acpica": S("ACPICA", "https://www.acpica.org"),
    "alacritty-docs": S("Alacritty", "https://alacritty.org"), "kitty-docs": S("kitty", "https://sw.kovidgoyal.net/kitty/"),
    "wezterm-docs": S("WezTerm", "https://wezterm.org"), "conemu": S("ConEmu", "https://conemu.github.io"),
    "cool-retro-term": S("cool-retro-term", "https://github.com/Swordfish90/cool-retro-term"),
    "guake": S("Guake", "https://github.com/Guake/guake"), "hyper": S("Hyper", "https://hyper.is"),
    "konsole": S("Konsole", "https://konsole.kde.org"), "microsoft-terminal": S("Windows Terminal", "https://github.com/microsoft/terminal"),
    "pyte": S("pyte", "https://github.com/selectel/pyte"), "vte": S("VTE", "https://gitlab.gnome.org/GNOME/vte"),
    "xtermjs": S("xterm.js", "https://xtermjs.org"),
    "libxkbcommon": S("libxkbcommon", "https://xkbcommon.org"), "nmap": S("Nmap services", "https://nmap.org"),
    "postgres-kw": POSTGRES, "vim": S("Vim documentation", "https://www.vim.org"),
    "awesome-javascript": GITHUB_AWESOME, "awesome-react": GITHUB_AWESOME, "awesome-vue": GITHUB_AWESOME,
}

# Files under ~/nullion-corpora/refs ("refs/<file> (registry lines)") and other fixed headings.
REFS: dict[str, tuple[str, str]] = {
    "postmortems.txt": S("Public postmortems", "https://github.com/danluu/post-mortems"),
    "linux-ftrace-tracers.txt": LINUX,
    "fastnoiselite.h": S("FastNoise Lite", "https://github.com/Auburn/FastNoiseLite"),
    "blender-noise.txt": S("Blender", "https://www.blender.org"),
    "xunit-test-smells.txt": S("xUnit Patterns", "https://xunitpatterns.com"),
    "fowler-refactorings.txt": S("Refactoring catalog", "https://refactoring.com/catalog/"),
    "awesome-dependency-injection.txt": GITHUB_AWESOME,
    "github-topic-dependency-injection.txt": S("GitHub Topics", "https://github.com/topics"),
    "x86-sdm-index.tsv": S("Intel SDM", "https://www.felixcloutier.com/x86/"),
    "os-family-tree/names.txt": S("Eylenburg's OS family tree (CC BY-SA 4.0)", "https://eylenburg.github.io/os_familytree.htm"),
    "sdk-api/functions.tsv": MS_DOCS,
    "dblp-venues.tsv": S("dblp", "https://dblp.org"),  # scripts/derive-dblp-venues.py
}
REF_PREFIXES = {
    # scripts/bank/wiki-intersect.py: Wikipedia's own category membership, intersected (people categories).
    "derived/": WIKIPEDIA,"wikipedia-lists/": WIKIPEDIA}

# Headings that are not a tree, repo or Wikipedia/Repology listing (older hand-run harvests).
EXACT_HEADINGS: dict[str, list[tuple[str, str]]] = {
    "kernel": [LINUX], "freebsd": [FREEBSD], "windows-driver-docs": [MS_DOCS], "win32": [MS_DOCS], "postgres": [POSTGRES],
    "MITRE CWE (weakness names)": [S("MITRE CWE", "https://cwe.mitre.org")],
    "dblp + arXiv titles (phrases before shading/shader/BRDF)": [S("dblp", "https://dblp.org"), S("arXiv", "https://arxiv.org")],
    "en.wikipedia List_of_operating_systems + Timeline_of_operating_systems (name<TAB>link target)": [WIKIPEDIA],
}
# Headings of the package-registry harvest (scripts/harvest.py package_heading).
PACKAGE_HEADINGS = {"Google Fonts (family names)": GOOGLE_FONTS}
PACKAGE_RE = [(re.compile(r"^Homebrew casks \S+\* \(family names\)$"), HOMEBREW),
              (re.compile(r"^Debian \S+\* packages \(family names\)$"), DEBIAN)]

# Builder labels of source-first categories (derived/<id>.json "sources"). None = counts for no source (hand-curated).
DERIVED_LABELS: dict[str, tuple[str, str] | None] = {
    "wikidata": WIKIDATA, "repology": REPOLOGY, "debian": DEBIAN, "debian:debtags": DEBIAN, "debian:service-unit": DEBIAN,
    "homebrew:cask": HOMEBREW, "homebrew:formula": HOMEBREW, "macos:LaunchDaemons": MACOS, "macos:LaunchAgents": MACOS,
    "freebsd:rc.d": FREEBSD, "freebsd:man8": FREEBSD, "kernel:kthread": LINUX, "curated": None,
}

REG_RE = re.compile(r"^(.*?) \((?:registry lines|head nouns:.*)\)$")
GH_RE = re.compile(r"^([\w.-]+/[\w.-]+)/(.*) \((?:dir|file) names\)$")
REPO_ONLY_RE = re.compile(r"^([\w.-]+/[\w.-]+) \((?:dir|file) names\)$")


def sources_of_heading(h: str) -> list[tuple[str, str]]:
    """The player-facing source(s) behind a `## source:` heading. Raises on a heading no table knows."""
    if h in EXACT_HEADINGS:
        return EXACT_HEADINGS[h]
    if h in TREES:  # the hand-run data-structure mining names a bare tree ("abseil", "kernel")
        return [TREES[h]]
    if h in PACKAGE_HEADINGS:
        return [PACKAGE_HEADINGS[h]]
    for rx, s in PACKAGE_RE:
        if rx.match(h):
            return [s]
    if h.startswith("Wikipedia Category:") or h.startswith("Wikipedia page: "):  # categories; list pages (wikilist)
        return [WIKIPEDIA]
    if h.startswith("Repology "):
        return [REPOLOGY]
    m = GH_RE.match(h) or REPO_ONLY_RE.match(h)
    if m:
        # A repo REPOS does not name is still attributed exactly: to itself on GitHub. REPOS only gives the
        # well-known ones a nicer name (LLM plans pick new repos every batch: searx, nvda, pytorch/vision, apache/poi).
        return [REPOS.get(m.group(1)) or S(m.group(1), f"https://github.com/{m.group(1)}")]
    m = REG_RE.match(h)
    if m:
        path = m.group(1)
        parts = path.split("/")
        if parts[0] == "refs":
            rest = "/".join(parts[1:])
            for pre, s in REF_PREFIXES.items():
                if rest.startswith(pre):
                    return [s]
            if rest in REFS:
                return [REFS[rest]]
            raise SourceError(f"unknown reference file {path!r} (heading {h!r}): add it to REFS in source-names.py")
        tree = "kernel" if parts[0] == "kernel" else (parts[1] if parts[0] == "src" and len(parts) > 1 else None)
        if tree in TREES:
            return [TREES[tree]]
        if tree and tree.startswith("awesome-"):  # every awesome-list clone is the same kind of source (map-software's
            return [GITHUB_AWESOME]               # awesome-geospatial crashed this stage, 2026-12-02)
        if tree and (s := tree_from_clone(tree)):  # a plan may cite any clone; its remote names it (2026-12-06)
            return [s]
        raise SourceError(f"unknown source tree {path!r} (heading {h!r}): add it to TREES in source-names.py")
    raise SourceError(f"unknown source heading {h!r}: add it to a table in source-names.py")


# ---------------------------------------------------------------- matching

def _grams(p, text: str) -> set[str]:
    """Every run of up to MAX_NGRAM whole words of the (camelCase-split or not) line, space-joined."""
    out = set()
    for n in p._norm(text):
        w = n.split()
        for i in range(len(w)):
            for j in range(i + 1, min(len(w), i + MAX_NGRAM) + 1):
                out.add(" ".join(w[i:j]))
    return out


class Index:
    """Harvested lines of one category: whole-word runs -> source headings; whole lines -> headings."""

    def __init__(self, p, lines: list[tuple[str, str]]):
        self.p = p
        self.grams: dict[str, set[str]] = {}
        self.whole: dict[str, set[str]] = {}
        self.compact: dict[str, set[str]] = {}
        for h, l in lines:
            body = p.LEADING_COUNT.sub("", l)
            for g in _grams(p, body):
                self.grams.setdefault(g, set()).add(h)
            for n in p._norm(body):
                self.whole.setdefault(n.strip(), set()).add(h)
                self.compact.setdefault(n.replace(" ", ""), set()).add(h)

    def headings(self, names: list[str]) -> set[str]:
        out: set[str] = set()
        for name in names:
            for k in self.p._norm(name):
                k = k.strip()
                if not k:
                    continue
                out |= self.grams.get(k, set())
                out |= self.compact.get(k.replace(" ", ""), set())
                w = k.split()
                if len(w) > 1:  # a line that is itself whole words of the name ("oracle" for Oracle Database)
                    for i in range(len(w)):
                        for j in range(i + 1, min(len(w), i + MAX_NGRAM) + 1):
                            if (j - i) < len(w):
                                out |= self.whole.get(" ".join(w[i:j]), set())
        return out


# ---------------------------------------------------------------- per category

def read_lines(path: pathlib.Path, head_default: str | None = None) -> list[tuple[str, str]]:
    out, head = [], head_default
    for line in path.read_text().splitlines():
        if line.startswith("## source:"):
            head = line.removeprefix("## source:").strip()
        elif line.strip():
            if head is None:
                raise SourceError(f"{path}: line before any '## source:' heading")
            out.append((head, line.strip()))
    return out


# Hand-run harvests from before the pipeline (their files sit beside mined/<id>/, not in it).
LEGACY_LINES = {"lock": ["lock.txt"], "operating-system": ["os-wikipedia.txt"], "shading-technique": ["shading-mined.txt"]}


def category_lines(p, cid: str) -> list[tuple[str, str]]:
    lines: list[tuple[str, str]] = []
    d = MINED / cid
    if d.is_dir():
        lines += p.source_lines(d)
    for f in LEGACY_LINES.get(cid, []):
        lines += read_lines(MINED / f)
    if cid == "data-structure":  # hand-run 2026-11-26 (commit 0dd4da7): 11 source trees mined into mined/ds/*.txt
        for f in sorted((MINED / "ds").glob("*.txt")):
            lines += read_lines(f)
    if cid == "bug":  # hand-run: MITRE's CWE list (bug-cwe.json: names + aliases), which the bank lines were filtered from
        cwe = json.loads((MINED / "bug-cwe.json").read_text())
        lines += [("MITRE CWE (weakness names)", n) for e in cwe for n in [e["name"], *e.get("aliases", [])]]
    if cid == "x86-instruction":  # the builder's own index: one SDM page per answer
        idx = pathlib.Path("~/nullion-corpora/refs/x86-sdm-index.tsv").expanduser()
        if not idx.is_file():
            raise SourceError(f"x86-instruction: {idx} is missing (python3 -I scripts/fetch-references.py x86-sdm)")
        lines += [("refs/x86-sdm-index.tsv (registry lines)", l.split("\t")[1]) for l in idx.read_text().splitlines() if l.count("\t") >= 1]
    if cid == "operating-system":  # os-tree.py's import: its names went through triage, which keeps no batch lines
        tree = pathlib.Path("~/nullion-corpora/refs/os-family-tree/names.txt").expanduser()
        if not tree.is_file():
            raise SourceError(f"operating-system: {tree} is missing (python3 -I scripts/bank/os-tree.py)")
        lines += [("refs/os-family-tree/names.txt (registry lines)", l) for l in tree.read_text().splitlines()]
    return lines


def evidence_records(cid: str) -> list[tuple[list[str], str]]:
    """(names, evidence) of every filter candidate of the category that has an evidence string."""
    d = MINED / cid
    out = []
    if not d.is_dir():
        return out
    for f in sorted(d.glob("*candidates.json")):
        data = json.loads(f.read_text())
        if not isinstance(data, dict) or cid not in data:
            raise SourceError(f"{f}: expected an object with the key {cid!r}")
        for c in data[cid]:
            if isinstance(c, dict) and isinstance(c.get("evidence"), str):
                out.append(([c["name"], *c.get("aliases", [])], c["evidence"]))
    return out


def evidence_heading(ev: str, headings: set[str]) -> str | None:
    """The source heading an evidence string ends with, or None. Older runs wrote free-form evidence ("torvalds/linux/net
    (dir names): ethernet"); only the pipeline's own "<line> (<heading>)" form is parsed, the rest falls back to the
    harvested lines."""
    for h in headings:
        if ev.endswith(f"({h})"):
            return h
    return None


def derived_sources(cid: str) -> dict[str, list[str]]:
    """name/alias key -> builder labels, from the source-first builder's stored list."""
    f = DERIVED / f"{cid}.json"
    if not f.is_file():
        return {}
    return {"\0" + e["name"]: e["sources"] for e in json.loads(f.read_text())} | \
           {"\0" + a: e["sources"] for e in json.loads(f.read_text()) for a in e.get("aliases", [])}


def attribute(p, cid: str) -> tuple[dict[tuple[str, str], int], int]:
    """Counts of tiered answers per source, and the number of tiered answers."""
    bank = p.parse_bank(p.bank_path(cid))
    answers = [a for tier in p.TIER_HEADINGS for a in bank["tiers"].get(tier, [])]
    lines = category_lines(p, cid)
    index = Index(p, lines)
    headings = {h for h, _ in lines}
    records = evidence_records(cid)
    by_key: dict[str, list[str]] = {}
    for names, ev in records:
        for n in names:
            for k in p._norm(n):
                by_key.setdefault(k.strip(), []).append(ev)
    derived = derived_sources(cid)
    counts: dict[tuple[str, str], int] = {}
    for a in answers:
        names = [a["name"], *a["aliases"]]
        found: set[tuple[str, str]] = set()
        evs = [ev for n in names for k in p._norm(n) for ev in by_key.get(k.strip(), [])]
        for n in names:
            for label in derived.get("\0" + n, []):
                if label not in DERIVED_LABELS:
                    raise SourceError(f"{cid}: unknown builder source label {label!r}: add it to DERIVED_LABELS in source-names.py")
                if DERIVED_LABELS[label] is not None:
                    found.add(DERIVED_LABELS[label])
        if evs and all(ev.startswith("memory (no source)") for ev in evs):
            hs = set()  # kept from memory: counts for no source, even if a batch line happens to contain the name
        else:
            hs = ({evidence_heading(ev, headings) for ev in evs} - {None}) | index.headings(names)
        for h in hs:
            found.update(sources_of_heading(h))
        for s in found:
            counts[s] = counts.get(s, 0) + 1
    return counts, len(answers)


# Categories whose provenance was never recorded in a file the generator can read (hand-built before the pipeline).
# Used INSTEAD of attribution, and raising if attribution could handle the category (an override never masks a real one).
# Each entry cites its evidence.
OVERRIDES: dict[str, list[tuple[str, str]]] = {
    # (programming-language, sorting-algorithm and filesystem left this table when their 2026-11-30 re-sources gave
    # them plans whose harvest attribution can read.)
    # plan source riscv/riscv-isa-manual (design/source-audit/riscv-extension.md); the extensions are defined by the
    # RISC-V specifications. The filter kept the names from memory, so no line-level evidence exists.
    "riscv-extension": [S("RISC-V specifications", "https://riscv.org/specifications/")],
    # The filter kept every name from memory; 42 of 47 were then found in the text of these and four more pages
    # (design/source-audit/system-sound-names.md, 2026-12-25).
    "system-sound": [S("TidBITS Talk: macOS alert sound names", "https://talk.tidbits.com/t/apples-magic-sound-file-renaming/26805"),
                     S("Winaero: Windows 11 sounds", "https://winaero.com/where-to-download-windows-11-sounds"),
                     S("Wikipedia: Macintosh startup", "https://en.wikipedia.org/wiki/Macintosh_startup")],
}


def build(p, cid: str) -> dict:
    counts, total = attribute(p, cid)
    if cid in OVERRIDES:
        if counts:
            raise SourceError(f"{cid}: OVERRIDES entry, but attribution now finds {sorted(n for n, _ in counts)}: delete the override")
        return {"sources": [{"name": n, "url": u} for n, u in OVERRIDES[cid]]}, [(s, total) for s in OVERRIDES[cid]], total
    if not counts:
        raise Unattributed(f"{cid}: none of its {total} tiered answers can be attributed to a source")
    ranked = sorted(counts.items(), key=lambda kv: (-kv[1], kv[0][0]))[:MAX_SOURCES]
    return {"sources": [{"name": n, "url": u} for (n, u), _ in ranked]}, ranked, total


def write(cid: str, obj: dict) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{cid}.json").write_text(json.dumps(obj, indent=1, ensure_ascii=False) + "\n")


def category_ids(p) -> list[str]:
    ids = []
    for f in p.bank_files().values():
        status = p.parse_bank(f)["status"]
        if status not in ("approved", "draft", "retired"):
            raise SourceError(f"{f}: status {status!r}")
        if status != "retired":
            ids.append(f.stem)
    return ids


def main() -> int:
    args = sys.argv[1:]
    if not args:
        raise SystemExit(__doc__)
    p = _pipeline()
    ids = category_ids(p) if args == ["--all"] else args
    failed = []
    for cid in ids:
        if not p.answers_total(p.parse_bank(p.bank_path(cid))):
            print(f"{cid}: skipped, no tiered answers yet (the search stage writes it once it has)")
            continue
        try:
            obj, ranked, total = build(p, cid)
        except Unattributed as e:
            failed.append(str(e))
            print(f"FAILED {e}", file=sys.stderr)
            continue
        write(cid, obj)
        print(f"{cid}: " + ", ".join(f"{n} {c}/{total}" for (n, _), c in ranked))
    if failed:
        print(f"\n{len(failed)} categories could not be attributed (no file written):", file=sys.stderr)
        for f in failed:
            print(f"  {f}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
