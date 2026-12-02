"""Local English Wikipedia category graph (scripts/wiki-index.py's SQLite), replacing the API for category members,
article counts and category search: the API throttles this machine to ~1 request per 10 s. Stdlib only.

Titles are given and returned the way the API does (spaces, "Category:" prefix on categories); stored with
underscores. A missing index is an error, never a silent fall back to the API.
"""
import pathlib
import re
import sqlite3
import threading

DB = pathlib.Path("~/nullion-corpora/wikipedia/enwiki-categories.sqlite").expanduser()
_local = threading.local()
NOT_ARTICLES = re.compile(r"^(List|Lists|Comparison|Timeline|History|Outline) of\b")


def db() -> sqlite3.Connection:
    c = getattr(_local, "db", None)
    if c is None:
        if not DB.exists():
            raise SystemExit(f"no {DB}: python3 -I scripts/fetch-corpora.py wikipedia && python3 -I scripts/wiki-index.py")
        c = sqlite3.connect(f"file:{DB}?mode=ro", uri=True)
        _local.db = c
    return c


def _cat(title: str) -> str:
    t = title.removeprefix("Category:").strip().replace(" ", "_")
    return t[:1].upper() + t[1:]


def article_count(category: str) -> int:
    """Articles directly in the category (the API's categoryinfo "pages"), 0 if there is no such category."""
    r = db().execute("SELECT pages FROM category WHERE title = ?", (_cat(category),)).fetchone()
    return r[0] if r else 0


def _members(cat: str, kind: str) -> list[str]:
    ns = 0 if kind == "page" else 14
    return [t.replace("_", " ") for (t,) in db().execute(
        "SELECT p.title FROM lt JOIN cl ON cl.cat = lt.id AND cl.type = ? JOIN page p ON p.id = cl.page "
        "WHERE lt.title = ? AND p.ns = ? AND p.redirect = 0", (kind, cat, ns))]


def members(category: str) -> tuple[list[str], list[str]]:
    """Articles in a category and in its direct subcategories, minus lists and timelines; and the subcategory titles
    (with "Category:"). Same contract as recall.members did over the API."""
    cat = _cat(category)
    subs = ["Category:" + s for s in _members(cat, "subcat")]
    pages = _members(cat, "page")
    for s in subs:
        pages += _members(_cat(s), "page")
    return sorted({p for p in pages if not NOT_ARTICLES.match(p)}), subs


def search_categories(query: str, limit: int = 6, any_word: bool = False) -> list[tuple[str, int]]:
    """Category titles matching every word of the query (porter-stemmed), best match first, with article counts."""
    words = [w for w in re.findall(r"[A-Za-z0-9]+", query) if len(w) > 1]
    if not words:
        return []
    sql = "SELECT title, pages FROM cat_fts WHERE cat_fts MATCH ? ORDER BY bm25(cat_fts) LIMIT ?"
    rows = db().execute(sql, (" ".join(f'"{w}"' for w in words), limit * 4)).fetchall()
    rows.sort(key=lambda r: (len(r[0]), -r[1]))  # among matches, the plainest title ("Terminal emulators") first
    if any_word and len(rows) < limit and len(words) > 1:
        # Not every word need match ("Turing Award winner" -> "Turing Award laureates"): any word, best-ranked first.
        have = {r[0] for r in rows}
        rows += [r for r in db().execute(sql, (" OR ".join(f'"{w}"' for w in words), limit * 4)) if r[0] not in have]
    return [("Category:" + t, n) for t, n in rows[:limit]]


def resolve(title: str) -> str | None:
    """An article's canonical title (redirects followed once), or None if there is no such article."""
    t = title.strip().replace(" ", "_")
    t = t[:1].upper() + t[1:]
    r = db().execute("SELECT id, redirect FROM page WHERE ns = 0 AND title = ?", (t,)).fetchone()
    if not r:
        return None
    if r[1]:
        to = db().execute("SELECT title FROM redirect WHERE src = ?", (r[0],)).fetchone()
        return to[0].replace("_", " ") if to else None
    return t.replace("_", " ")


def page_categories(title: str) -> list[str]:
    """The categories an article is in (titles with spaces, no "Category:"), hidden/maintenance ones included."""
    t = title.strip().replace(" ", "_")
    return [c.replace("_", " ") for (c,) in db().execute(
        "SELECT lt.title FROM page p JOIN cl ON cl.page = p.id AND cl.type = 'page' JOIN lt ON lt.id = cl.cat "
        "WHERE p.ns = 0 AND p.title = ?", (t[:1].upper() + t[1:],))]


def is_disambiguation(title: str) -> bool:
    """In "All disambiguation pages" (every disambiguation page carries it, through its template)."""
    t = title.strip().replace(" ", "_")
    return db().execute(
        "SELECT 1 FROM page p JOIN cl ON cl.page = p.id AND cl.type = 'page' JOIN lt ON lt.id = cl.cat "
        "WHERE p.ns = 0 AND p.title = ? AND lt.title IN ('All_disambiguation_pages', 'Disambiguation_pages') LIMIT 1",
        (t[:1].upper() + t[1:],)).fetchone() is not None
