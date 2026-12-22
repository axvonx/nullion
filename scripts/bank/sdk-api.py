#!/usr/bin/env python3
"""Microsoft's own list of Windows functions, as a source for win32-api-function (GitHub #8).

    git clone --filter=blob:none --no-checkout --depth 1 https://github.com/MicrosoftDocs/sdk-api <dir>
    python3 -I scripts/bank/sdk-api.py index <dir>          (writes ~/nullion-corpora/refs/sdk-api/functions.tsv)
    python3 -I scripts/bank/sdk-api.py paste --out <name>   (then misses.py --no-drain, inbox-triage.py)
    python3 -I scripts/bank/sdk-api.py settle               (after triage: Inbox lines Microsoft documents, then A/W forms)

The repo is 1.2 GB, one page per function; the clone above holds only its file list (2 MB), and `index` fetches the pages
of plain functions in bulk (33 MB; interface methods are out of scope). A function counts when its page names the DLL
that exports it, so macros and callbacks are left out. `paste` takes the DLLs the scope names (CORE), plus every name
Opus 5.6 or 5.5 gave that the game rejected (design/recall/source-gap), from any DLL; it prints how many it leaves.
`settle`: an Inbox line this list names is a member without a judge. An older harvest had left CopyFileA and CopyFileW
as two lines, and triage kept both as aliases of a CopyFile the bank lacked (2026-12-21).
"""
import argparse
import csv
import json
import pathlib
import re
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]
import misses  # noqa: E402  # pyright: ignore[reportMissingImports]
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]

SP = P.load_module("sibling_pass", HERE / "sibling-pass.py")
CID = "win32-api-function"
TSV = pathlib.Path.home() / "nullion-corpora" / "refs" / "sdk-api" / "functions.tsv"
REPO_URL = "https://github.com/MicrosoftDocs/sdk-api"
LEARN = "https://learn.microsoft.com/en-us/windows/win32/api/"
CORE = {"kernel32", "kernelbase", "user32", "gdi32", "advapi32", "ole32", "ws2_32", "shell32"}
FETCH = 3000  # pages a fetch: one at a time, as checkout asks for them, takes two hours


def git(repo: pathlib.Path, *args: str, data: str = "") -> bytes:
    return subprocess.run(["git", *args], cwd=repo, input=data.encode(), capture_output=True, check=True).stdout


def page(text: str) -> dict | None:
    """{name, dll, about} of a function page, None when no DLL exports it."""
    head = text.split("\n---", 1)[0]

    def field(k: str) -> str:
        m = re.search(rf"^{re.escape(k)}:[ \t]*(.*)$", head, re.M)
        return " ".join(m[1].strip().strip('"').split()) if m else ""
    uid = field("UID")
    if field("req.dll").lower() in ("", "none", "n/a") or " macro" in field("title") or "." not in uid:
        return None
    return {"name": uid.split(".", 1)[1], "dll": field("req.dll"), "about": field("description")[:160]}


def stem(n: str) -> str | None:
    """OpenMutexW -> OpenMutex. None without the suffix: LineDDA and SleepConditionVariableSRW end in a capital of
    their own, and the A of SnmpUtilOidToA is the word ANSI."""
    m = re.fullmatch(r"(.*[a-z0-9])_?[AW]", n)
    return m[1] if m and not n.endswith("ToA") else None


def fold(names: set[str]) -> dict[str, list[str]]:
    """{plain name: its documented forms}. An A and W pair folds, and so does a lone form whose plain name has a page
    (Process32First, Process32FirstW). A lone form without one keeps its name (its stem becomes an alias: `spellings`)."""
    out: dict[str, list[str]] = {}
    for n in sorted(names):
        twin = n[:-1] + {"A": "W", "W": "A"}.get(n[-1], "")
        if n[-1] in "AW" and twin in names:
            base = n[:-1].removesuffix("_")
        else:
            s = stem(n)
            base = s if s in names else n
        out.setdefault(base, []).append(n)
    return out


def squash(n: str) -> str:
    """The matcher ignores case and underscores: InetNtop (Unicode) and inet_ntop are one key to it."""
    return re.sub(r"[^a-z0-9]", "", n.lower())


def spellings(base: str, forms: list[str]) -> list[str]:
    """Every spelling that is this one function."""
    return list(dict.fromkeys([base, *forms, *([s] if (s := stem(base)) else [])]))


def index(repo: pathlib.Path) -> None:
    want = []
    for line in git(repo, "ls-tree", "-r", "HEAD").decode().splitlines():
        meta, path = line.split("\t")
        f = path.rsplit("/", 1)[-1]
        if f.startswith("nf-") and f.count("-") == 2:  # nf-<header>-<function>; a method has its interface too
            want.append((meta.split()[2], path))
    for i in range(0, len(want), FETCH):
        git(repo, "-c", "fetch.negotiationAlgorithm=noop", "fetch", "-q", "origin", "--no-tags", "--no-write-fetch-head",
            "--filter=blob:none", "--stdin", data="".join(o + "\n" for o, _ in want[i:i + FETCH]))
    raw, i, rows = git(repo, "cat-file", "--batch", data="".join(o + "\n" for o, _ in want)), 0, []
    for _, path in want:
        j = raw.index(b"\n", i)
        n = int(raw[i:j].split()[2])
        got = page(raw[j + 1:j + 1 + n].decode("utf-8", "replace"))
        i = j + 2 + n
        if got:
            header, f = path.split("/")[-2:]
            rows.append([got["name"], got["dll"], f"{header}/{f.removesuffix('.md')}", got["about"]])
    if len(rows) < 10_000:
        raise SystemExit(f"only {len(rows)} functions read of {len(want)} pages: the page format changed")
    TSV.parent.mkdir(parents=True, exist_ok=True)
    TSV.write_text("".join("\t".join(r) + "\n" for r in sorted(rows)))
    rev = git(repo, "log", "-1", "--format=%H %cs").decode().split()
    TSV.with_suffix(".tsv.source.json").write_text(json.dumps(
        {"url": REPO_URL, "commit": rev[0], "date": rev[1], "license": "CC-BY-4.0", "made_by": "scripts/bank/sdk-api.py"}, indent=1) + "\n")
    print(f"{len(rows)} exported functions of {len(want)} pages -> {TSV}")


def functions() -> dict[str, dict]:
    if not TSV.exists():
        raise SystemExit(f"{TSV} is missing: run `sdk-api.py index` first")
    with TSV.open(newline="") as f:
        rows = {r[0]: {"dll": r[1], "path": r[2], "about": r[3]} for r in csv.reader(f, delimiter="\t", quoting=csv.QUOTE_NONE)}
    return rows


def core(dll: str) -> bool:
    return re.split(r"[.;, (]", dll.lower())[0] in CORE


def paste(out: str) -> None:
    fns = functions()
    forms = fold(set(fns))
    known = misses.known_keys(P.bank_path(CID).read_text())
    given = json.loads((P.REPO / "design/recall/source-gap/checked.json").read_text())["names"][CID]
    asked = {misses.norm(n): n for n, x in given.items() if not x["match"].startswith("accepted")}
    res, left = {}, 0
    for base, fs in forms.items():
        keys = {misses.norm(x) for x in [base, *fs]}
        if keys & known:
            continue
        if not any(core(fns[f]["dll"]) for f in fs) and not keys & set(asked):
            left += 1
            continue
        f = fns[fs[0]]
        res[base] = [PV.record(LEARN + f["path"], "sdk-api.py", text=fs[0], under=f"exported by {f['dll']}; {f['about']}")]
    here = {misses.norm(x) for b, fs in forms.items() for x in [b, *fs]}
    for k, n in asked.items():
        if k not in here and k not in known:  # documented elsewhere (the driver kit), or not a function
            res[n] = [PV.record(PV.MEMORY, "sdk-api.py (no sdk-api page names a DLL for it)",
                                under="named by " + ", ".join(sorted({w for w, _ in given[n]["by"]})))]
    print(f"{len(forms)} functions; {len(res)} to judge; {left} from other DLLs left out")
    SP.write_paste(P.REPO / "design" / "misses" / f"{out}.md", "Microsoft's function reference", {CID: res})


def settle_inbox(bank: BE.Bank, forms: dict[str, list[str]]) -> int:
    """Each Inbox line that is a listed function (or its A or W) into play as one answer under the plain name, at the
    most obvious tier its lines suggest; onto the answer when one of its forms is already in play. Returns how many
    lines left the Inbox."""
    base = {misses.norm(x): b for b, fs in forms.items() for x in spellings(b, fs)}
    groups: dict[str, list[BE.Entry]] = {}
    for e in bank.inbox():
        if b := base.get(misses.norm(e.name)):
            if not e.suggested:
                raise ValueError(f"{CID}: Inbox line {e.name!r} has no suggested tier")
            groups.setdefault(b, []).append(e)
    for b, lines in groups.items():
        tier = min((e.suggested for e in lines), key=list(BE.TIER_IDS).index)
        first, names = lines[0].name, [n for e in lines for n in e.names]
        for e in lines[1:]:
            bank.remove(e.name)
        played = {misses.norm(n): e.name for _, e in bank.tiered() for n in e.names}
        here = next((played[k] for x in spellings(b, forms[b]) if (k := misses.norm(x)) in played), None)
        if here:
            bank.remove(first)
            bank.add_aliases(here, names)
            continue
        if first != b:
            bank.rename(first, b)
        bank.promote(b, tier)
        bank.add_aliases(b, [n for n in [*names, *forms[b]] if n != b])
    return sum(map(len, groups.values()))


def one_answer(bank: BE.Bank, forms: dict[str, list[str]]) -> tuple[int, int]:
    """One answer per function with every spelling of it: lines that are forms of one function merge into the confirmed
    one, else the most obvious one. Returns (lines merged away, spellings added)."""
    base = {misses.norm(x): b for b, fs in forms.items() for x in spellings(b, fs)}
    groups: dict[str, list[BE.Entry]] = {}
    for _, e in bank.tiered():  # most obvious tier first
        if b := base.get(misses.norm(e.name)):
            groups.setdefault(b, []).append(e)
    merged = added = 0
    for b, lines in groups.items():
        keep = next((e for e in lines if not e.auto), lines[0])
        for e in lines:
            if e is not keep:
                bank.merge(keep.name, e.name)  # raises on a second confirmed line: the owner's call
                merged += 1
        owner = {squash(n): e.name for _, e in bank.tiered() for n in e.names}
        taken = [x for x in spellings(b, forms[b]) if owner.get(squash(x), keep.name) != keep.name]
        if taken:
            print(f"{keep.name}: {', '.join(taken)} left out, the matcher reads it as {owner[squash(taken[0])]}")
        added += len(bank.add_aliases(keep.name, [x for x in spellings(b, forms[b]) if x not in taken]))
    return merged, added


def main() -> None:
    ap = argparse.ArgumentParser(allow_abbrev=False)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("index").add_argument("repo", type=pathlib.Path)
    sub.add_parser("paste").add_argument("--out", required=True)
    sub.add_parser("settle")
    a = ap.parse_args()
    if a.cmd == "index":
        index(a.repo)
    elif a.cmd == "paste":
        paste(a.out)
    else:
        forms = fold(set(functions()))
        (lines, (merged, added)), names = BE.edit(CID, lambda b: (settle_inbox(b, forms), one_answer(b, forms)))
        print(f"{lines} Inbox lines settled, {merged} split answers merged, {added} spellings added; {len(names)} new answers need the names stages: "
              f"inbox-triage.py {CID} --names-only")


if __name__ == "__main__":
    main()
