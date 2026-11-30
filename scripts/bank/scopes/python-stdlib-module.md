# Scope: Name a Python standard library module
id: python-stdlib-module · by: claude (draft: the owner may veto any line)

Any module shipped with CPython and listed in the Python standard library documentation, named by its import name as the docs give it (json, xml.etree.ElementTree, concurrent.futures). This covers pure-Python modules, C extension modules, modules built into the interpreter, packages and their documented submodules, and tools run with python -m. A function, class or constant inside a module is not a module.

## Sub-kinds
- pure-Python modules: json, pprint, difflib, tabnanny, this
- C extension modules: math, zlib, select, array, binascii, unicodedata
- built-in modules compiled into the interpreter: sys, builtins, itertools, gc
- packages and documented submodules: email, urllib, xml, importlib, concurrent.futures, xml.etree.ElementTree
- runnable tool modules (python -m): pdb, timeit, venv, ensurepip, zipapp

## Main sources
- python/cpython/Modules: C extension modules are implemented in Modules/ (100 names new to the bank)
- python/cpython/Doc/library: reStructuredText source for each library entry (80 names new to the bank)
- python/cpython/Lib: pure-Python stdlib modules live under Lib/ (30 names new to the bank)

## In
- Any module the Python standard library documentation lists, whatever its implementation language.
- Submodules and subpackages the docs give their own entry (xml.etree.ElementTree, email.mime).
- Modules run as tools with python -m, such as tabnanny and timeit.

## Out
- Third-party packages not shipped with CPython: requests, numpy, setuptools, pytest.
- pip itself, which ensurepip installs but which is not a stdlib module.
- Functions, classes and constants inside a module: json.dumps, os.path.join, collections.OrderedDict, sys.argv.
- The python interpreter and its command-line options: python, python3 -I.
- Undocumented underscore internals: _thread, _io, _sre, unless the docs list them.
- Python keywords and syntax: def, lambda, async.
- Shipped applications named by program rather than module, such as IDLE.

## Examples
- off-by-one: math, json, sys, pprint, zipfile
- npe: difflib, select, unicodedata, binascii, zlib
- leak: weakref, tracemalloc, ctypes, multiprocessing, sqlite3
- race: threading, queue, multiprocessing, concurrent.futures, asyncio
- heisenbug: faulthandler, signal, gc, pdb, timeit
