#!/usr/bin/env python3
"""How often each emoji is really used, for score.py. Stdlib only.

Usage: python3 -I scripts/bank/emoji-usage.py

Writes scripts/bank/measure/emoji/usage.json from Unicode's own ranking (home.unicode.org/emoji/emoji-frequency: median
use across several sources, last updated 2021; the page is gone, so its 2022 archived copy is read). Unicode sorts emoji
into groups, each about half as used as the one before: group 0 is 😂 and ❤️, and group 11 on is below the median.
Gender and skin tone variants are one row there. Emoji newer than the list are simply not in the file.
"""
import html
import json
import pathlib
import re
import urllib.request

URL = "https://web.archive.org/web/2022id_/https://home.unicode.org/emoji/emoji-frequency/"
OUT = pathlib.Path(__file__).resolve().parent / "measure" / "emoji" / "usage.json"


def bare(glyph: str) -> str:
    return re.sub("[\ufe0e\ufe0f\U0001f3fb-\U0001f3ff…]", "", glyph)


def parse(page: str) -> dict[str, int]:
    out: dict[str, int] = {}
    for row in re.findall(r"<tr.*?</tr>", page, re.S):
        cells = [html.unescape(re.sub(r"<[^>]+>", " ", c)).split() for c in re.findall(r"<t[dh].*?</t[dh]>", row, re.S)]
        if len(cells) != 2 or not (m := re.fullmatch(r"(\d+)\+?", "".join(cells[0]))):
            raise SystemExit(f"a row of the page is not (group, emoji): {cells}")
        for g in cells[1]:
            out.setdefault(bare(g), int(m[1]))
    return out


def main() -> None:
    req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        groups = parse(r.read().decode())
    if len(groups) < 1000 or groups.get("😂") != 0:
        raise SystemExit(f"read only {len(groups)} emoji, 😂 in group {groups.get('😂')}: the page changed")
    OUT.write_text(json.dumps({"source": URL, "groups": groups}, indent=0, ensure_ascii=False) + "\n")
    print(f"{len(groups)} emoji in {max(groups.values()) + 1} groups -> {OUT}")


if __name__ == "__main__":
    main()
