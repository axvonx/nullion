#!/usr/bin/env python3
"""Mechanical half of harvesting a category: source plan → mined batch files ready for the filter passes.

Usage: python3 -I scripts/harvest.py <category id>

Reads scripts/bank/plans/<id>.json:
  {
    "sparse":   [{"repo": "freebsd/freebsd-src", "dir": "freebsd", "paths": ["share/man/man9"]}],  optional
    "heads":    ["lock", "mutex"],            head-noun mining over "trees" (see scripts/mine-heads.py)
    "trees":    ["kernel", "src/freebsd"],    relative to ~/nullion-corpora
    "listings": [{"repo": "torvalds/linux", "path": "fs", "type": "dir"}],  GitHub API directory listings
                                          (optional "exclude": a regex; entry names it matches are dropped)
                                              (type "dir" or "file"; file names lose their extension)
    "wiki":     ["Category:Scheduling algorithms"],  Wikipedia category members (articles in it and its direct
                                              subcategories, via scripts/bank/recall.py's members())
    "wikilist": ["List of Nvidia graphics processing units"],  Wikipedia list pages (fetched once, cached in
                                              ~/nullion-corpora/wikipedia/lists): every bullet, table row and heading
    "repology": [{"repo": "gentoo", "category": "x11-terms"}],  a distro's package category in the local Repology
                                              extract: its package names are candidates
    "packages": [{"source": "google-fonts"}, {"source": "homebrew-cask", "prefix": "font-"},
                 {"source": "debian", "prefix": "fonts-"}]   package registries in ~/nullion-corpora (scripts/fetch-corpora.py
                                              google-fonts homebrew debian): every Google Fonts family (Google's public list, no
                                              1,000-entry cap), Homebrew casks / Debian packages by name prefix, cleaned to names
    "main":     {"<main source>": ["<source>"]}   the scope's "## Main sources" mapped to plan sources (pipeline check)
    "covers":   {"<scope sub-kind>": ["<source>"]}   which source covers each sub-kind of the scope (pipeline check)
    "context":  ["file system"]               optional: counts must co-occur with one of these (scorer)
  }
At least one of heads, listings, extract, wiki, repology or packages. Writes scripts/bank/mined/<id>/batch-NN.txt, at most BATCH lines each
(one `## source:` header per source), and prints the next steps. Clones and listings that fail raise.
"""
import json
from collections import Counter
import re
import pathlib
import subprocess
import sys

REPO = pathlib.Path(__file__).resolve().parent.parent
CORPORA = pathlib.Path("~/nullion-corpora").expanduser()
BATCH = 1400
# Registry lines (package names) go to the filter in smaller batches: on a 500-line batch both Haiku passes silently
# dropped Le Murmure (fonts-le-murmure) and a third of Debian's fonts, while a 30-line batch kept it (2026-11-29).
PACKAGE_BATCH = 300


def repology_index() -> dict[str, list[str]]:
    """"<repo>\t<category>" -> the project names packaged there (visible names), from the local Repology extract
    (~/nullion-corpora/repology/packages.tsv.gz, scripts/fetch-corpora.py repology). Built once (about half a
    minute), cached in ~/nullion-corpora/derived/repology-categories.json.gz next to the extract it came from."""
    import gzip
    src = CORPORA / "repology" / "packages.tsv.gz"
    if not src.exists():
        raise RuntimeError("no Repology extract: python3 -I scripts/fetch-corpora.py repology")
    cache = CORPORA / "derived" / "repology-categories.json.gz"
    if cache.exists() and cache.stat().st_mtime >= src.stat().st_mtime:
        return json.loads(gzip.decompress(cache.read_bytes()))
    idx: dict[str, set[str]] = {}
    with gzip.open(src, "rt", errors="replace") as f:
        head = f.readline().rstrip("\n").split("\t")
        ri, ci, vi = head.index("repo"), head.index("category"), head.index("visiblename")
        for line in f:
            p = line.rstrip("\n").split("\t")
            if len(p) > max(ri, ci, vi) and p[ci] not in ("", "\\N") and p[vi] not in ("", "\\N"):
                idx.setdefault(f"{p[ri]}\t{p[ci]}", set()).add(p[vi])
    out = {k: sorted(v) for k, v in idx.items()}
    cache.parent.mkdir(parents=True, exist_ok=True)
    tmp = cache.with_name(cache.name + ".part")
    tmp.write_bytes(gzip.compress(json.dumps(out).encode()))
    tmp.replace(cache)
    return out


def repology_members(spec: dict) -> list[str]:
    key = f"{spec['repo']}\t{spec['category']}"
    idx = repology_index()
    if key not in idx:
        raise RuntimeError(f"Repology has no category {spec['category']!r} in repo {spec['repo']!r}")
    return idx[key]


NERD_SUFFIX = re.compile(r"\s+Nerd Font(?:\s+(?:Mono|Propo))?$", re.I)


def package_members(spec: dict) -> list[str]:
    """Names from a package registry, cleaned to family names a player would type. Homebrew: the cask's own name
    ("Fira Code"), a patched "Nerd Font" cask folded into its base family ("AdwaitaMono Nerd Font (Adwaita Mono)" ->
    "Adwaita Mono"). Debian: the package name without the prefix, hyphens as spaces, words capitalised, then the package's one-line
    description in parentheses ("Le Murmure (titling font with many variated glyphs)")."""
    import lzma
    src = spec.get("source")
    out: set[str] = set()
    if src == "google-fonts":
        f = CORPORA / "google-fonts" / "metadata.json"
        if not f.is_file():
            raise RuntimeError("no Google Fonts list: python3 -I scripts/fetch-corpora.py google-fonts")
        out = {x["family"] for x in json.loads(f.read_text())["familyMetadataList"]}
    elif src == "homebrew-cask":
        f = CORPORA / "homebrew" / "cask.json"
        if not f.is_file():
            raise RuntimeError("no Homebrew cask list: python3 -I scripts/fetch-corpora.py homebrew")
        for c in json.loads(f.read_text()):
            if not c["token"].startswith(spec["prefix"]):
                continue
            if not c.get("name"):
                raise RuntimeError(f"cask {c['token']} has no name")
            name = c["name"][0]
            m = re.search(r"\(([^)]+)\)\s*$", name)
            name = m.group(1) if m and "nerd font" in name.lower() else NERD_SUFFIX.sub("", re.sub(r"\s*\([^)]*\)\s*$", "", name))
            if name.strip():
                out.add(name.strip())
    elif src == "debian":
        f = CORPORA / "debian" / "Packages.xz"
        if not f.is_file():
            raise RuntimeError("no Debian Packages index: python3 -I scripts/fetch-corpora.py debian")
        for block in lzma.open(f, "rt", errors="replace").read().split("\n\n"):
            m = re.match(r"Package: (\S+)", block)
            if m and m.group(1).startswith(spec["prefix"]):
                rest = m.group(1)[len(spec["prefix"]):]
                d = re.search(r"^Description: (.+)$", block, re.M)
                if rest:
                    # Debian names are cryptic (fonts-le-murmure): the one-line description rides along in
                    # parentheses so the filter can tell a family from a bundle; it is never part of the name.
                    name = " ".join(w[:1].upper() + w[1:] for w in rest.split("-"))
                    out.add(f"{name} ({d.group(1).strip()})" if d else name)
    else:
        raise RuntimeError(f"unknown packages source {src!r}")
    return sorted(out)


def package_heading(spec: dict) -> str:
    return {"google-fonts": "Google Fonts (family names)",
            "homebrew-cask": f"Homebrew casks {spec.get('prefix')}* (family names)",
            "debian": f"Debian {spec.get('prefix')}* packages (family names)"}[spec["source"]]


def wiki_members(category: str) -> list[str]:
    """Article titles in a Wikipedia category and its direct subcategories (recall.py's members(), one API client)."""
    sys.path.insert(0, str(REPO / "scripts" / "bank"))
    import recall  # noqa: E402  # pyright: ignore[reportMissingImports]
    return recall.members(category)[0]


WIKILISTS = CORPORA / "wikipedia" / "lists"
WIKILIST_MAX = 6000
SKIP_SECTIONS = re.compile(r"^(See also|References|Notes|External links|Further reading|Bibliography|Sources|Citations|"
                           r"Footnotes|Explanatory notes)$", re.I)


def wikilist_text(title: str) -> str:
    """A Wikipedia page's wikitext, fetched once through the API (recall.py's paced client) and cached in
    ~/nullion-corpora/wikipedia/lists/ with a .source.json like every corpus file. A missing page raises."""
    import datetime
    WIKILISTS.mkdir(parents=True, exist_ok=True)
    f = WIKILISTS / (re.sub(r"[^\w.-]+", "_", title) + ".wiki")
    if f.exists():
        return f.read_text()
    sys.path.insert(0, str(REPO / "scripts" / "bank"))
    import recall  # noqa: E402  # pyright: ignore[reportMissingImports]
    d = recall.api({"action": "parse", "page": title, "prop": "wikitext", "format": "json", "formatversion": "2",
                    "redirects": "1"})
    text = (d.get("parse") or {}).get("wikitext")
    if not text:
        raise RuntimeError(f"Wikipedia page {title!r}: {d.get('error', {}).get('info', 'no wikitext')}")
    f.write_text(text)
    f.with_name(f.name + ".source.json").write_text(json.dumps(
        {"url": f"https://en.wikipedia.org/wiki/{title.replace(' ', '_')}", "title": d["parse"].get("title", title),
         "fetched": datetime.date.today().isoformat()}, indent=1) + "\n")
    return text


def wiki_plain(t: str) -> str:
    """Wikitext markup to the text a reader sees (links to their labels; files, refs, templates and tags dropped)."""
    t = re.sub(r"\[\[(?:File|Image):[^\[\]]*(?:\[\[[^\]]*\]\][^\[\]]*)*\]\]", "", t, flags=re.I)
    t = re.sub(r"\[\[[^\]|]*\|([^\]]*)\]\]", r"\1", t)
    t = re.sub(r"\[\[([^\]]*)\]\]", r"\1", t)
    t = re.sub(r"\[https?://\S+ ([^\]]*)\]", r"\1", t)
    t = re.sub(r"<br\s*/?>|&nbsp;|&#160;", " ", t, flags=re.I)
    t = re.sub(r"<[^>]+>", "", t)
    t = t.replace("'''", "").replace("''", "")
    return re.sub(r"\s+", " ", t).strip(" -–—:;,|")


def wikilist_lines(title: str) -> list[str]:
    """The entries of a Wikipedia list page, one candidate line each: every bullet, every table row's first text
    cell, every gallery caption, and every section heading (series names: "Helio X Series"). Raw-ish lines like a registry file's; the
    filter decides what in them is an answer."""
    t = wikilist_text(title)
    t = re.sub(r"<!--.*?-->", "", t, flags=re.S)
    t = re.sub(r"<ref[^>/]*/>|<ref[^>]*>.*?</ref>", "", t, flags=re.S | re.I)
    t = re.sub(r"\{\{\s*(?:nbsp|nbs|snd|spaced ndash)\s*\}\}", " ", t, flags=re.I)
    # Galleries first: pages wrap them in templates ({{Dark mode invert|<gallery>...}}) that the template pass drops.
    # Their entries go to the top of the text, before any heading, so no skipped section swallows them.
    gallery = r"<gallery[^>]*>(.*?)</gallery>"
    galleries = re.findall(gallery, t, flags=re.S | re.I)
    t = "\n".join(galleries) + "\n" + re.sub(gallery, "", t, flags=re.S | re.I)
    while True:  # templates, innermost first (navboxes, infoboxes, citations, efn notes)
        t2 = re.sub(r"\{\{[^{}]*\}\}", "", t)
        if t2 == t:
            break
        t = t2
    out, seen, skip = [], set(), False
    row_done = False
    for line in t.split("\n"):
        line = line.strip()
        m = re.match(r"^(=+)\s*(.*?)\s*\1$", line)
        if m:
            head = wiki_plain(m.group(2))
            skip = bool(SKIP_SECTIONS.match(head))
            cand = None if skip else head
        elif skip:
            continue
        elif line.startswith("|-") or line.startswith("{|"):
            row_done = False
            continue
        elif re.match(r"^(?:File|Image):[^|]*\|", line, re.I):  # a <gallery> entry: its caption names the member
            cand = wiki_plain(re.sub(r"^(?:\s*[\w-]+\s*=[^|]*\|)*", "", line.split("|", 1)[1]))  # caption, options dropped
        elif re.match(r"^[*#]+", line):
            cand = wiki_plain(re.sub(r"^[*#:]+", "", line))
        elif line[:1] in ("|", "!") and not line.startswith("|}") and not line.startswith("|+") and not row_done:
            cand = None
            for cell in re.split(r"\|\||!!", line[1:]):
                cell = re.sub(r'^(?:\s*[\w-]+\s*=\s*"[^"]*")+\s*\|(?!\|)', "", cell)  # cell attributes
                cell = re.sub(r"^\s*(?:rowspan|colspan|style|align|scope)\s*=\s*\S+\s*\|", "", cell)
                c = wiki_plain(cell)
                if c:
                    cand = c
                    break
            row_done = cand is not None
        else:
            continue
        if cand and len(cand) <= 160 and cand.lower() not in seen:
            seen.add(cand.lower())
            out.append(cand)
    if len(out) > WIKILIST_MAX:
        raise RuntimeError(f"Wikipedia page {title!r} gives {len(out)} lines (over {WIKILIST_MAX}): too broad a list")
    return out


def run(*cmd: str, cwd: pathlib.Path | None = None) -> str:
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"{' '.join(cmd)} failed ({r.returncode}): {r.stderr.strip()[:400]}")
    return r.stdout


def ensure_sparse(spec: dict) -> None:
    """Sparse clones use non-cone patterns, so a path may be a single file (nasm's x86/insns.dat) as well as a
    directory; cone mode, git's default, takes directories only. A clone made in cone mode is switched over, keeping
    the directories it already had."""
    dest = CORPORA / "src" / spec["dir"]
    if not dest.exists():
        run("git", "clone", "-q", "--depth", "1", "--filter=blob:none", "--sparse",
            f"https://github.com/{spec['repo']}.git", str(dest))
        run("git", "-C", str(dest), "sparse-checkout", "set", "--no-cone", *spec["paths"])
        return
    have = [p for p in run("git", "-C", str(dest), "sparse-checkout", "list").split() if p]
    missing = [p for p in spec["paths"] if p not in have]
    if missing:
        run("git", "-C", str(dest), "sparse-checkout", "set", "--no-cone", *have, *missing)
    for p in spec["paths"]:
        if not (dest / p).exists():
            raise RuntimeError(f"{spec['repo']}: {p} is not in the checkout (wrong path in the plan?)")


LISTING_BOILERPLATE = ("README.md", "Makefile", "LICENSE", "index.rst")  # never a kind; source-audit.py drops them too


def listing(spec: dict) -> list[str]:
    kind = spec.get("type", "dir")
    if kind not in ("dir", "file"):
        raise RuntimeError(f"listing type must be dir or file, got {kind!r}")
    out = run("gh", "api", f"repos/{spec['repo']}/contents/{spec['path']}", "--jq",
              f'.[] | select(.type=="{kind}") | .name')
    names = [n for n in out.split("\n") if n]
    if kind == "file":
        names = [n.rsplit(".", 1)[0] for n in names if n not in LISTING_BOILERPLATE]
    if spec.get("exclude"):  # entries the listing holds that are not the kind (bcc's *_example files, SPDX's pinned variants)
        rx = re.compile(spec["exclude"])
        kept = [n for n in names if not rx.search(n)]
        if len(kept) == len(names):
            raise RuntimeError(f"listing {spec['repo']}/{spec['path']}: exclude {spec['exclude']!r} matches nothing: drop or fix it")
        names = kept
    return sorted(set(names))


REGISTRY_SUFFIXES = {".txt", ".dat", ".tsv", ".csv", ".list"}
COMMENT = re.compile(r"^\s*(#|;|//|%|--)")
# A Wikipedia footnote marker as the list extracts render it, spaced: "MAXQ [ 110 ]", "X [12]". An unspaced bracket is
# part of the name ("Array[5]", "ACC^0[6]") and stays.
CITATION = re.compile(r"(\s+\[\s*(\d+|note \d+|citation needed)\s*\]|\[\s+(\d+|note \d+|citation needed)\s+\])+$")
MIN_REGISTRY_MATCH = 0.95


def line_shape(line: str) -> str:
    """A line's shape for a report: runs of capitals A, lowercase a, digits 9, whitespace one space."""
    s = re.sub(r"[A-Z]+", "A", line.strip())
    s = re.sub(r"[a-z]+", "a", s)
    s = re.sub(r"[0-9]+", "9", s)
    return re.sub(r"\s+", " ", s)[:28]


def extract(spec: dict) -> list[str]:
    """Candidates from a registry file, one per regex match. A whole-file registry (REGISTRY_SUFFIXES) must have
    at least MIN_REGISTRY_MATCH of its non-blank, non-comment lines matched, or this raises with the shapes of the
    lines it missed: x86-instruction's regex silently skipped 15% of NASM's insns.dat, which was most of the general
    purpose instructions (2026-11-29). Any other file is a selective extract and must say why with "partial"."""
    f = CORPORA / spec["tree"] / spec["file"]
    if not f.is_file():
        raise RuntimeError(f"extract file {f} does not exist (add the repo to sparse, or fix the path)")
    rx = re.compile(spec["regex"])
    lines = f.read_text(errors="replace").split("\n")
    found, missed = [], []
    for line in lines:
        # search, not match: an unanchored regex finds its matches anywhere on the line (systemd's man pages indent
        # every <varname>, so match() found none in 12 of them for weeks); anchor with ^ to mean the line start.
        ms = list(rx.finditer(line))
        for m in ms:
            found.append(CITATION.sub("", " - ".join(g.strip() for g in m.groups() if g and g.strip())))
        if not ms and line.strip() and not COMMENT.match(line):
            missed.append(line)
    where = f"{spec['tree']}/{spec['file']}"
    if not found:
        raise RuntimeError(f"extract {where}: the regex matched nothing")
    if spec.get("partial"):
        enforce_reason = str(spec["partial"]).strip()
        if len(enforce_reason) < 10:
            raise RuntimeError(f"extract {where}: \"partial\" must say why the regex takes only some lines")
    elif f.suffix in REGISTRY_SUFFIXES:
        share = len(found) / (len(found) + len(missed))
        if share < MIN_REGISTRY_MATCH:
            shapes = Counter(line_shape(l) for l in missed).most_common(6)
            raise RuntimeError(
                f"extract {where}: the regex matched {len(found)} of {len(found) + len(missed)} entry lines ({share:.0%}, "
                f"below {MIN_REGISTRY_MATCH:.0%}). Unmatched shapes: " + "; ".join(f"{sh!r} x{n}" for sh, n in shapes)
                + ". Fix the regex, or say \"partial\" with the reason if those lines are not entries.")
    else:
        raise RuntimeError(f"extract {where}: not a whole-file registry ({f.suffix or 'no suffix'}), so the plan must say "
                           f"\"partial\": <why the regex takes only some of its lines>")
    return sorted(set(found))


def main() -> None:
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    cid = sys.argv[1]
    plan_path = REPO / "scripts" / "bank" / "plans" / f"{cid}.json"
    plan = json.loads(plan_path.read_text())
    if not any(plan.get(k) for k in ("heads", "listings", "extract", "wiki", "wikilist", "repology", "packages")):
        raise RuntimeError(f"{plan_path}: needs heads (with trees), listings, extract, wiki, wikilist, repology or packages")
    sys.path.insert(0, str(REPO / "scripts" / "bank"))
    import bankedit  # noqa: E402  # pyright: ignore[reportMissingImports]
    bank_path = bankedit.bank_file(cid)  # exactly one bank/<domain>/<id>.md, or it raises

    for spec in plan.get("sparse", []):
        ensure_sparse(spec)

    sections: list[tuple[str, list[str], int]] = []
    for spec in plan.get("listings", []):
        sections.append((f"{spec['repo']}/{spec['path']} ({spec.get('type', 'dir')} names)", listing(spec), BATCH))
    for spec in plan.get("repology", []):
        names = repology_members(spec)
        if len(names) < 8:
            raise RuntimeError(f"Repology {spec} has only {len(names)} projects: not a useful source")
        sections.append((f"Repology {spec['repo']} category {spec['category']} (package names)", names, BATCH))
    for spec in plan.get("packages", []):
        names = package_members(spec)
        if len(names) < 8:
            raise RuntimeError(f"packages source {spec} has only {len(names)} names: not a useful source")
        sections.append((package_heading(spec), names, PACKAGE_BATCH))
    for cat in plan.get("wiki", []):
        names = wiki_members(cat)
        if len(names) < 8:
            raise RuntimeError(f"wiki source {cat!r} has only {len(names)} articles: not a useful source")
        sections.append((f"Wikipedia {cat} (article titles)", names, BATCH))
    for title in plan.get("wikilist", []):  # a Wikipedia list page: bullets, table rows' first cells, headings
        names = wikilist_lines(title)
        if len(names) < 8:
            raise RuntimeError(f"wikilist source {title!r} has only {len(names)} entries: not a useful source")
        sections.append((f"Wikipedia page: {title} (list entries)", names, BATCH))
    for spec in plan.get("extract", []):  # a registry file in a local tree: one candidate per regex match
        sections.append((f"{spec['tree']}/{spec['file']} (registry lines)", extract(spec), BATCH))
    if plan.get("heads"):
        for tree in plan.get("trees", []):
            path = CORPORA / tree
            if not path.exists():
                raise RuntimeError(f"tree {path} does not exist (add it to sparse, or fix the path)")
            out = run(sys.executable, "-I", str(REPO / "scripts" / "mine-heads.py"), str(bank_path),
                      ",".join(plan["heads"]), str(path))
            sections.append((f"{tree} (head nouns: {', '.join(plan['heads'])})", out.rstrip("\n").split("\n"), BATCH))

    out_dir = REPO / "scripts" / "bank" / "mined" / cid
    out_dir.mkdir(parents=True, exist_ok=True)
    for old in out_dir.glob("batch-*.txt"):
        old.unlink()
    batches: list[list[str]] = [[]]
    last_limit = None
    for title, lines, limit in sections:
        lines = [l for l in lines if l.strip()]
        if last_limit not in (None, limit) and batches[-1]:  # a small-batch source never shares a batch with a big one
            batches.append([])
        last_limit = limit
        for i in range(0, max(1, len(lines)), limit):
            chunk = lines[i : i + limit]
            if len(batches[-1]) + len(chunk) + 1 > limit and batches[-1]:
                batches.append([])
            batches[-1] += [f"## source: {title}", *chunk]
    if len(batches) > 99:  # the filter reads batch-NN.txt only (two digits): more would be silently skipped
        raise RuntimeError(f"{cid}: {len(batches)} batches (over 99): the plan's sources are far too broad")
    for n, b in enumerate(batches):
        (out_dir / f"batch-{n:02d}.txt").write_text("\n".join(b) + "\n")
    total = sum(len(l) for _, l, _ in sections)
    print(f"{cid}: {total} mined lines from {len(sections)} sources -> {len(batches)} batches in {out_dir.relative_to(REPO)}")
    print("next: two filter passes per batch (scripts/bank/prompts/filter.md), then scripts/compare-passes.py")


if __name__ == "__main__":
    main()
