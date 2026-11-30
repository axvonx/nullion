# Source audit: python-stdlib-module (Name a Python standard library module)

Status approved, 267 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## runnable tool modules (python -m) · ~10 in bank · 2 verified missing

Missing: cProfile, json.tool

- ✓ github `python/cpython Lib`: 152 entries, 122 already in the bank, 30 new, 80% of it already in the tiers; lists 1 of the missing (cProfile). New: .ruff, hello, aix support, android support, apple support, ast unparse, colorize, compat pickle, ios support, markupbase
- ✓ local `refs/python-modindex.txt`: a file (1585 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://docs.python.org/3/library/`: HTTP 200, 73552 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## packages and documented submodules · ~11 in bank · 1 verified missing

Missing: multiprocessing.pool

- ✓ url `https://docs.python.org/3/library/index.html`: HTTP 200, 73552 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ github `python/cpython Doc/library`: 348 entries, 268 already in the bank, 80 new, 77% of it already in the tiers. New: allos, archiving, asyncio api index, asyncio dev, asyncio eventloop, asyncio exceptions, asyncio extending, asyncio future, asyncio graph, asyncio llapi index
- ✓ github `python/cpython Lib`: 152 entries, 122 already in the bank, 30 new, 80% of it already in the tiers. New: .ruff, hello, aix support, android support, apple support, ast unparse, colorize, compat pickle, ios support, markupbase

## pure-Python modules · ~12 in bank · 0 verified missing

- ✓ github `python/cpython Lib`: 152 entries, 122 already in the bank, 30 new, 80% of it already in the tiers. New: .ruff, hello, aix support, android support, apple support, ast unparse, colorize, compat pickle, ios support, markupbase
- ✓ local `refs/python-modindex.txt`: a file (1585 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ url `https://docs.python.org/3/library/index.html`: HTTP 200, 73552 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## C extension modules · ~12 in bank · 0 verified missing

- ✓ github `python/cpython Modules`: 125 entries, 25 already in the bank, 100 new, 19% of it already in the tiers. New: README, Setup, Setup.bootstrap, Setup.stdlib, asynciomodule, bisectmodule, bz2module, codecsmodule, collectionsmodule, cursesmodule
- ✗ local `src/cpython/Modules`: no such path under ~/nullion-corpora
- ✓ local `refs/python-modindex.txt`: a file (1585 bytes) naming 0 of the missing: needs an extract regex to harvest

## built-in modules compiled into the interpreter · ~9 in bank · 0 verified missing

- ✓ url `https://docs.python.org/3/library/index.html`: HTTP 200, 73552 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ github `python/cpython Modules`: 125 entries, 25 already in the bank, 100 new, 19% of it already in the tiers. New: README, Setup, Setup.bootstrap, Setup.stdlib, asynciomodule, bisectmodule, bz2module, codecsmodule, collectionsmodule, cursesmodule
- ✓ local `refs/python-modindex.txt`: a file (1585 bytes) naming 0 of the missing: needs an extract regex to harvest
