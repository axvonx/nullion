#!/usr/bin/env python3
"""Every call in the Linux kernel's own syscall tables, every architecture, that the game rejects (GitHub #8).

    python3 -I scripts/bank/syscall-tables.py --out <name>
    python3 -I scripts/bank/misses.py design/misses/<name>.md       (then: judge, Inbox, inbox-triage)

The linux-system-call scope takes any call in the table of any architecture; its plan reads man pages only. A row is
`<number> <abi> <name> [<entry point> ...]`; a missing table or one that yields few rows stops the run.
"""
import argparse
import concurrent.futures as cf
import pathlib
import re
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import pipeline as P  # noqa: E402  # pyright: ignore[reportMissingImports]
import provenance as PV  # noqa: E402  # pyright: ignore[reportMissingImports]

SP = P.load_module("sibling_pass", HERE / "sibling-pass.py")
CID = "linux-system-call"
TABLES = ["scripts/syscall.tbl", "arch/arm/tools/syscall.tbl", "arch/arm64/tools/syscall_32.tbl",
          "arch/arm64/tools/syscall_64.tbl", "arch/x86/entry/syscalls/syscall_32.tbl", "arch/x86/entry/syscalls/syscall_64.tbl",
          *(f"arch/{a}/kernel/syscalls/syscall.tbl" for a in ("alpha", "m68k", "microblaze", "parisc", "powerpc", "s390", "sh",
                                                             "sparc", "xtensa")),
          *(f"arch/mips/kernel/syscalls/syscall_{x}.tbl" for x in ("n32", "n64", "o32"))]
ROW = re.compile(r"^\d+\s+\S+\s+([a-z_]\w*)(?:\s|$)", re.I)


def names(text: str) -> list[str]:
    """The call names of one table, without placeholder rows (reserved17, unused18, available37)."""
    got = [m[1] for line in text.splitlines() if (m := ROW.match(line))]
    return [n for n in dict.fromkeys(got) if not re.fullmatch(r"(reserved|unused|available)\w*", n)]


def fetch(path: str) -> str:
    return subprocess.run(["gh", "api", "-H", "Accept: application/vnd.github.raw", f"repos/torvalds/linux/contents/{path}"],
                          capture_output=True, text=True, timeout=60, check=True).stdout


def main() -> None:
    ap = argparse.ArgumentParser(allow_abbrev=False)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    res: dict[str, list[dict]] = {}
    with cf.ThreadPoolExecutor(6) as ex:
        for path, text in zip(TABLES, ex.map(fetch, TABLES), strict=True):
            got = names(text)
            print(f"{path}: {len(got)} calls")
            if len(got) < 5 or ("arch/arm64" not in path and len(got) < 200):
                raise SystemExit(f"{path}: only {len(got)} calls read: the table's format changed")
            for n in got:
                res.setdefault(n, []).append(PV.record(f"https://github.com/torvalds/linux/blob/master/{path}", "syscall-tables.py",
                                                       text=n, under="a kernel syscall table, which the scope names as the authority"))
    SP.write_paste(P.REPO / "design" / "misses" / f"{a.out}.md", "the kernel's syscall tables, every architecture", {CID: res})


if __name__ == "__main__":
    main()
