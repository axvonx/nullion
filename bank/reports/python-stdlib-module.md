# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: python.

## python-stdlib-module

5 candidates; 5 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| dbm.gnu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| opcode ⚠ no evidence | 0 | 2 | 3 | 0.00 | heisenbug | judge | heisenbug | — |
| cProfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| posixpath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ntpath ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: __future__, __main__, _thread, abc, aifc, annotationlib, argparse, array, ast, asynchat, asyncio, asyncore, atexit, audioop, base64, bdb, binascii, bisect, builtins, bz2, calendar, cgi, cgitb, chunk, cmath, cmd, code, codecs, codeop, collections, collections.abc, colorsys, compileall, compression, compression.zstd, concurrent, concurrent.futures, concurrent.interpreters, configparser, contextlib, contextvars, copy, copyreg, crypt, csv, ctypes, curses, curses.ascii, curses.panel, dataclasses, datetime, dbm, decimal, difflib, dis, distutils, doctest, email, email.charset, email.contentmanager, email.encoders, email.errors, email.generator, email.header, email.headerregistry, email.iterators, email.message, email.mime, email.parser, email.policy, email.utils, ensurepip, enum, errno, faulthandler, fcntl, filecmp, fileinput, fnmatch, fractions, ftplib, functools, gc, getopt, getpass, gettext, glob, graphlib, grp, gzip, hashlib, heapq, hmac, html, html.entities, html.parser, http, http.client, http.cookiejar, http.cookies, http.server, imaplib, imghdr, imp, importlib, importlib.metadata, importlib.resources, importlib.resources.abc, inspect, io, ipaddress, itertools, json, keyword, linecache, locale, logging, logging.config, logging.handlers, lzma, mailbox, mailcap, marshal, math, math.integer, mimetypes, mmap, modulefinder, msilib, msvcrt, multiprocessing, multiprocessing.shared_memory, netrc, nis, nntplib, numbers, operator, optparse, os, os.path, ossaudiodev, pathlib, pdb, pickle, pickletools, pipes, pkgutil, platform, plistlib, poplib, posix, pprint, profile, profiling.sampling, profiling.tracing, pstats, pty, pwd, py_compile, pyclbr, pydoc, pyexpat, queue, quopri, random, re, readline, reprlib, resource, rlcompleter, runpy, sched, secrets, select, selectors, shelve, shlex, shutil, signal, site, smtpd, smtplib, sndhdr, socket, socketserver, spwd, sqlite3, ssl, stat, statistics, string, string.templatelib, stringprep, struct, subprocess, sunau, symtable, sys, sys.monitoring, sysconfig, syslog, tabnanny, tarfile, telnetlib, tempfile, termios, test, textwrap, this, threading, time, timeit, tkinter, tkinter.colorchooser, tkinter.dnd, tkinter.font, tkinter.fontchooser, tkinter.messagebox, tkinter.scrolledtext, tkinter.systray, tkinter.ttk, token, tokenize, tomllib, trace, traceback, tracemalloc, tty, turtle, types, typing, unicodedata, unittest, unittest.mock, urllib, urllib.error, urllib.parse, urllib.request, urllib.robotparser, uu, uuid, venv, warnings, wave, weakref, webbrowser, winreg, winsound, wsgiref, xdrlib, xml, xml.dom, xml.dom.minidom, xml.dom.pulldom, xml.etree.elementtree, xml.sax, xml.sax.handler, xml.sax.reader, xml.sax.utils, xmlrpc, xmlrpc.client, xmlrpc.server, zipapp, zipfile, zipimport, zlib, zoneinfo

## Re-source report

2026-11-30 16:30 UTC, scripts/bank/resource.py (pipeline v1, 32f8b51+dirty). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 267 -> 271 (4 added). Scope: drafted (anchored; the owner may veto).
- Head recall (probe of 57): 55 -> 56 playable. Still missed (no source names them; add by hand if they belong): multiprocessing.pool.
- Precision on added answers: 4/4 members.
- Sources added to the plan: python/cpython/Lib, python/cpython/Modules; scope Main sources written: python/cpython/Modules, python/cpython/Doc/library, python/cpython/Lib.
- Cost: 8 calls, 33,491 tokens in, 34,797 out; 287 s wall (scope 21s, memory 32s, sources 8s, pipeline 83s, names 137s, precision 6s).

### Added, by tier

- **Null pointer exception** (1): cProfile
- **Heisenbug** (3): opcode, posixpath, ntpath

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 (Sonnet; the day's passes combined, measured against the bank before them)

- Accepted into their suggested tiers as (auto), no source names them (51): curses.textpad, dbm.dumb, dbm.gnu, dbm.ndbm, dbm.sqlite3, email.mime.application, email.mime.audio, email.mime.base, email.mime.image, email.mime.message, email.mime.multipart, email.mime.nonmultipart, email.mime.text, encodings.idna, encodings.mbcs, encodings.utf_8_sig, importlib.abc, importlib.machinery, importlib.util, json.tool, multiprocessing.connection, multiprocessing.dummy, multiprocessing.managers, multiprocessing.pool, multiprocessing.sharedctypes, pathlib.types, profiling, test.support, test.support.bytecode_helper, test.support.import_helper, test.support.os_helper, test.support.script_helper, test.support.socket_helper, test.support.threading_helper, test.support.warnings_helper, tkinter.commondialog, tkinter.filedialog, tkinter.simpledialog, turtledemo, wsgiref.handlers, wsgiref.headers, wsgiref.simple_server, wsgiref.types, wsgiref.util, wsgiref.validate, xml.parsers.expat, xml.parsers.expat.errors, xml.parsers.expat.model, xml.sax.saxutils, xml.sax.xmlreader, sitecustomize.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/python-stdlib-module.md: 1.
- Left for you in the Inbox: 5.

### 2026-12-01 03:14 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/python-stdlib-module.md: 1.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:27 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): ctypes.wintypes.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/python-stdlib-module.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:50 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): encodings, urllib.response, xml.etree.ElementInclude.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/python-stdlib-module.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:50 UTC (Sonnet; its 1 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/python-stdlib-module.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
