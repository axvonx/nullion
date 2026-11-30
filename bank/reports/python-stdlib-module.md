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
