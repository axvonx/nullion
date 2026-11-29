# Source audit: python-stdlib-module (Name a Python standard library module)

Status approved, 267 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Concurrency & OS interfaces · ~27 in bank · 8 verified missing

Missing: multiprocessing.pool, multiprocessing.managers, multiprocessing.connection, multiprocessing.queues, asyncio.queues, asyncio.subprocess, concurrent.futures.thread, concurrent.futures.process

- ✓ url `https://docs.python.org/3/library/concurrency.html`: HTTP 200, 32329 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ github `python/cpython Lib/multiprocessing`: 22 entries, 0 already in the bank, 22 new (shares almost nothing with the bank: probably not a list of this category). New: init, connection, context, dummy, forkserver, heap, managers, pool, popen fork, popen forkserver
- ✓ url `https://docs.python.org/3/library/allos.html`: HTTP 200, 33480 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Serialization, encoding & crypto · ~30 in bank · 7 verified missing

Missing: xml.parsers.expat, xml.sax.saxutils, xml.etree.ElementPath, xml.etree.ElementInclude, dbm.dumb, dbm.gnu, dbm.ndbm

- ✓ url `https://docs.python.org/3/library/persistence.html`: HTTP 200, 25813 bytes, naming 3 of the missing (dbm.dumb, dbm.gnu, dbm.ndbm): needs fetching (fetch-references.py) and an extract
- ✓ url `https://docs.python.org/3/library/fileformats.html`: HTTP 200, 19290 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://docs.python.org/3/library/crypto.html`: HTTP 200, 19205 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## GUI, media, time & i18n · ~38 in bank · 6 verified missing

Missing: tkinter.filedialog, tkinter.simpledialog, tkinter.commondialog, tkinter.constants, tkinter.tix, curses.textpad

- ✓ url `https://docs.python.org/3/library/tk.html`: HTTP 200, 38376 bytes, naming 3 of the missing (tkinter.filedialog, tkinter.simpledialog, tkinter.commondialog): needs fetching (fetch-references.py) and an extract
- ✗ url `https://docs.python.org/3/library/multimedia.html`: HTTPError: HTTP Error 404: Not Found
- ✗ url `https://docs.python.org/3/library/internationalization.html`: HTTPError: HTTP Error 404: Not Found

## Developer tooling, packaging & testing · ~22 in bank · 5 verified missing

Missing: importlib.util, importlib.machinery, importlib.abc, unittest.case, lib2to3

- ✓ url `https://docs.python.org/3/library/development.html`: HTTP 200, 39799 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ github `python/cpython Lib/importlib`: 11 entries, 2 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: init, bootstrap, bootstrap external, machinery, metadata, readers, resources, simple, util
- ✗ local `src/cpython/Lib`: no such path under ~/nullion-corpora

## Networking & web protocols · ~30 in bank · 4 verified missing

Missing: urllib.response, wsgiref.simple_server, wsgiref.handlers, wsgiref.util

- ✓ url `https://docs.python.org/3/library/internet.html`: HTTP 200, 36597 bytes, naming 4 of the missing (urllib.response, wsgiref.simple_server, wsgiref.handlers, wsgiref.util): needs fetching (fetch-references.py) and an extract
- ~ github `python/cpython Lib/wsgiref`: 7 entries, 1 already in the bank, 6 new (shares almost nothing with the bank: probably not a list of this category). New: init, handlers, headers, simple server, util, validate
- ✗ local `src/cpython/Lib`: no such path under ~/nullion-corpora

## Filesystem, paths & archives · ~23 in bank · 3 verified missing

Missing: posixpath, ntpath, genericpath

- ✓ url `https://docs.python.org/3/library/filesys.html`: HTTP 200, 23571 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://docs.python.org/3/library/archiving.html`: HTTP 200, 23809 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `src/cpython/Lib`: no such path under ~/nullion-corpora

## Debugging, profiling & tracing · ~10 in bank · 1 verified missing

Missing: cProfile

- ✓ url `https://docs.python.org/3/library/debug.html`: HTTP 200, 32430 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ github `python/cpython Lib`: 191 entries, 153 already in the bank, 38 new; lists 1 of the missing (cProfile). New: .ruff, hello, phello, aix support, android support, apple support, ast unparse, colorize, compat pickle, ios support
- ✓ local `src/cpython/Doc/library`: 351 entries, 267 already in the bank, 84 new. New: asyncio eventloop, asyncio runner, asyncio threading, superseded, kde example, tachyon gecko calltree, index, python, asyncio task, unittest.mock examples

## Text, patterns & Unicode · ~10 in bank · 1 verified missing

Missing: encodings

- ✓ url `https://docs.python.org/3/library/text.html`: HTTP 200, 23540 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://docs.python.org/3/library/markup.html`: HTTP 200, 27830 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `src/cpython/Lib`: no such path under ~/nullion-corpora

## Runtime & interpreter introspection · ~22 in bank · 0 verified missing

- ✓ url `https://docs.python.org/3/library/python.html`: HTTP 200, 35865 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ github `python/cpython Modules`: 147 entries, 31 already in the bank, 116 new. New: README, Setup, Setup.bootstrap, Setup.stdlib, asynciomodule, bisectmodule, bz2module, codecsmodule, collectionsmodule, cursesmodule
- ✗ local `src/cpython/Lib`: no such path under ~/nullion-corpora

## Data structures & numerics · ~12 in bank · 0 verified missing

- ✓ url `https://docs.python.org/3/library/numeric.html`: HTTP 200, 25971 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ url `https://docs.python.org/3/library/datatypes.html`: HTTP 200, 33236 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✗ local `src/cpython/Lib`: no such path under ~/nullion-corpora
