#!/usr/bin/env python3
"""bank/drafts/<domain>/<id>.md: a symlink to every `status: draft` category, so the owner can open them all in one place.

  python3 -I scripts/bank/draft-links.py

Rebuilt from scratch on every run (build.py runs it in its check step), so approved or retired categories drop out.
Two levels deep on purpose: every loader and script globs `bank/*/*.md`, which never reaches `bank/drafts/*/*.md`,
so the links are never read as a second copy of a category. Untracked (.gitignore). Fails loudly if anything other
than these links lives under bank/drafts/ (an edit saved there would be a real file the game never sees).
"""
import os
import pathlib
import sys

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parent.parent
sys.path.insert(0, str(HERE))
import pipeline  # noqa: E402  # pyright: ignore[reportMissingImports]

DRAFTS = REPO / "bank" / "drafts"


def drafts() -> list[pathlib.Path]:
    out = []
    for p in sorted((REPO / "bank").glob("*/*.md")):
        if p.parent.name in ("reports", "links", "drafts") or p.name == "index.md":
            continue
        if pipeline.parse_bank(p)["status"] == "draft":
            out.append(p)
    return out


def rebuild() -> int:
    if DRAFTS.exists():
        strays = [p for p in DRAFTS.rglob("*") if not p.is_symlink() and not p.is_dir()]
        if strays:
            raise SystemExit(f"bank/drafts/ holds real files, not links (edit bank/<domain>/<id>.md instead): {strays}")
        for p in sorted(DRAFTS.rglob("*"), key=lambda p: -len(p.parts)):
            p.unlink() if p.is_symlink() else p.rmdir()
    files = drafts()
    for p in files:
        link = DRAFTS / p.parent.name / p.name
        link.parent.mkdir(parents=True, exist_ok=True)
        link.symlink_to(os.path.relpath(p, link.parent))
    return len(files)


if __name__ == "__main__":
    print(f"bank/drafts/: {rebuild()} draft categories linked")
