# Scoring: python-stdlib-module (Name a Python standard library module)

319 answers (Bit Flip and Works on my machine left out); 26 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 10 (3%) | 10 | 0 |
| npe | 105 (33%) | 105 | 0 |
| leak | 34 (11%) | 34 | 0 |
| race | 8 (3%) | 7 | 0 |
| heisenbug | 162 (51%) | 163 | 0 |

Same tier as today: 318/319 (100%).

## Off-by-one (10)

math 6.2 [0c 0q 1f 0s 0p], sys 5.7 [0c 0q 0f 0s 36p], os 5.6 [0c 0q 0f 0s 0p], json 5.5 [0c 361184q 5f 0s 34p], time 5.5 [0c 0q 41f 0s 0p], random 5.4 [0c 0q 1f 0s 0p], datetime 5.3 [0c 71571q 0f 0s 11p], tkinter 5.0* [0c 52094q 0f 0s 121p], string 4.7 [0c 0q 0f 0s 0p], logging 4.5 [0c 0q 0f 0s 0p]

## Null pointer exception (105)

argparse 4.3 [0c 3591q 0f 0s 90p], urllib 4.3 [0c 3967q 0f 0s 66p], collections 4.2 [0c 24059q 0f 0s 14p], csv 4.2 [0c 0q 0f 0s 28p], re 4.2 [0c 0q 0f 0s 0p], unittest 4.2 [0c 85406q 1f 0s 59p], threading 4.1 [0c 140269q 0f 0s 4p], pathlib 4.1 [0c 658q 0f 0s 32p], typing 4.0* [0c 1467q 0f 0s 36p], itertools 4.0* [0c 3113q 0f 0s 62p], dataclasses 4.0* [0c 9q 0f 0s 145p], sqlite3 4.0* [0c 94845q 0f 0s 382p], os.path 4.0* [0c 500q 0f 0s 0p], turtle 4.0* [0c 0q 0f 0s 0p], pickle 4.0 [0c 0q 0f 0s 0p], socket 3.9 [0c 0q 7f 0s 0p], gzip 3.7 [0c 7075q 53f 0s 1p], subprocess 3.6 [0c 12290q 3f 212s 6p], hashlib 3.6 [0c 433q 0f 0s 15p], glob 3.6 [0c 4357q 2f 0s 1p], base64 3.5 [0c 11368q 14f 0s 7p], venv 3.5 [0c 7q 1f 0s 26p], shutil 3.4 [0c 1184q 0f 0s 9p], zipfile 3.4 [0c 0q 0f 0s 37p], ssl 3.4 [0c 0q 0f 0s 0p], multiprocessing 3.4 [0c 14628q 0f 0s 0p], uuid 3.3 [0c 3581q 7f 147s 4p], tempfile 3.3 [0c 1055q 0f 0s 21p], asyncio 3.2 [0c 7574q 1f 0s 361p], xml 3.2 [0c 0q 0f 0s 1p], io 3.2 [0c 0q 0f 0s 0p], pdb 3.2 [0c 0q 0f 0s 3p], traceback 3.1 [0c 735q 0f 0s 1p], queue 3.1 [0c 0q 1f 0s 0p], http 3.0* [0c 71956q 0f 0s 3p], email 3.0* [0c 73597q 7f 0s 2p], urllib.request 3.0* [0c 0q 0f 0s 22p], enum 3.0* [0c 22549q 5f 0s 1p], functools 3.0 [0c 393q 0f 0s 38p], copy 3.0 [0c 0q 1f 0s 0p], configparser 2.9 [0c 684q 3f 0s 7p], zlib 2.9 [0c 2394q 56f 7273s 2p], pydoc 2.8 [0c 172q 0f 0s 9p], pprint 2.8 [0c 139q 3f 0s 10p], smtplib 2.8 [0c 1312q 0f 0s 2p], unittest.mock 2.8 [0c 0q 0f 0s 8p], calendar 2.8 [0c 0q 0f 0s 0p], stat 2.8 [0c 1071q 1f 0s 0p], statistics 2.8 [0c 0q 0f 0s 0p], xml.etree.ElementTree 2.8 [0c 2911q 1f 0s 6p], cmath 2.7 [0c 269q 0f 0s 14p], platform 2.7 [0c 0q 0f 0s 0p], struct 2.7 [0c 30555q 1f 0s 4p], readline 2.7 [0c 2649q 59f 0s 0p], concurrent 2.7 [0c 0q 2f 0s 0p], types 2.7 [0c 28889q 0f 0s 6p], warnings 2.7 [0c 5864q 0f 0s 1p], webbrowser 2.7 [0c 30729q 2f 0s 70p], array 2.7 [0c 0q 0f 0s 0p], http.server 2.7 [0c 1328q 2f 0s 83p] ...

## Memory leak (34)

optparse 2.0 [0c 288q 0f 0s 8p], lzma 2.0 [0c 257q 19f 0s 76p], zoneinfo 1.9 [0c 61q 0f 0s 15p], doctest 1.9 [0c 451q 28f 0s 28p], mmap 1.9 [0c 2061q 0f 0s 0p], ftplib 1.9 [0c 679q 13f 0s 0p], shlex 1.9 [0c 95q 0f 0s 15p], curses 1.8 [0c 1022q 0f 0s 0p], difflib 1.8 [0c 342q 0f 0s 8p], telnetlib 1.8 [0c 317q 0f 0s 3p], fnmatch 1.8 [0c 60q 0f 0s 8p], imaplib 1.8 [0c 691q 0f 0s 0p], xmlrpc 1.6 [0c 1736q 4f 0s 12p], atexit 1.6 [0c 171q 0f 0s 14p], winreg 1.6 [0c 163q 3f 0s 1p], xml.dom 1.5 [0c 271q 0f 0s 2p], termios 1.5 [0c 317q 0f 0s 18p], fcntl 1.4 [0c 236q 0f 0s 34p], xmlrpc.client 1.4 [0c 87q 0f 0s 0p], html.entities 1.4 [0c 1364q 0f 0s 0p], winsound 1.3 [0c 79q 0f 0s 1p], wsgiref 1.3 [0c 39q 0f 0s 3p], posix 1.3 [0c 6916q 1f 0s 0p], smtpd 1.3 [0c 117q 0f 0s 14p], opcode 1.3 [0c 485q 2f 0s 0p], binascii 1.3 [0c 51q 0f 0s 1p], _thread 1.2 [0c 126q 0f 0s 0p], netrc 1.2 [0c 60q 1f 0s 28p], poplib 1.2 [0c 62q 0f 0s 0p], keyword 1.0* [0c 2483q 0f 0s 0p], asyncore 1.0 [0c 127q 0f 0s 4p], linecache 0.9 [0c 54q 0f 0s 3p], runpy 0.9 [0c 31q 0f 0s 3p], msvcrt 0.9 [0c 488q 0f 0s 0p]

## Race condition (8)

weakref 1.9 [0c 0q 0f 0s 23p], sched 1.5 [0c 12q 0f 0s 0p], tkinter.scrolledtext 1.3 [0c 27q 0f 0s 0p], pstats 1.3 [0c 13q 0f 0s 2p], tracemalloc 1.2 [0c 26q 0f 0s 1p], imghdr 0.9 [0c 17q 0f 0s 0p], zipapp 0.8 [0c 24q 0f 0s 10p], mailcap 0.6 [0c 0q 21f 0s 5p]

## Heisenbug (162)

urllib.error 2.0 [0c 0q 0f 0s 1p], tkinter.ttk 2.0 [0c 0q 0f 0s 0p], html.parser 2.0 [0c 0q 0f 0s 3p], crypt 1.9 [0c 0q 3f 0s 0p], selectors 1.9 [0c 0q 0f 0s 0p], site 1.9 [0c 0q 0f 0s 0p], bisect 1.9 [0c 0q 1f 0s 0p], imp 1.8 [0c 0q 0f 0s 0p], abc 1.8 [0c 0q 0f 0s 0p], email.message 1.8 [0c 0q 0f 0s 2p], trace 1.8 [0c 0q 1f 0s 0p], nis 1.8 [0c 0q 0f 0s 0p], gc 1.8 [0c 0q 0f 0s 6p], fileinput 1.8 [0c 0q 0f 0s 2p], numbers 1.7 [0c 0q 0f 0s 6p], email.mime 1.7 [0c 0q 0f 0s 0p], collections.abc 1.7 [0c 0q 0f 0s 12p], shelve 1.7 [0c 0q 0f 0s 0p], importlib.metadata 1.7 [0c 0q 1f 144s 5p], cgi 1.7 [0c 0q 0f 0s 0p], tomllib 1.6 [0c 0q 0f 0s 6p], tty 1.6 [0c 0q 0f 0s 0p], textwrap 1.6 [0c 0q 0f 0s 6p], wsgiref.simple_server 1.6 [0c 0q 0f 0s 0p], http.cookies 1.5 [0c 0q 0f 0s 0p], tkinter.simpledialog 1.5 [0c 0q 0f 0s 0p], dis 1.5 [0c 0q 0f 0s 0p], pty 1.5 [0c 0q 0f 0s 0p], email.mime.text 1.5 [0c 0q 0f 0s 0p], importlib.resources 1.5 [0c 0q 2f 76s 1p], email.utils 1.5 [0c 0q 0f 0s 1p], plistlib 1.5 [0c 9q 0f 0s 2p], xml.dom.minidom 1.4 [0c 0q 0f 0s 1p], importlib.util 1.4 [0c 0q 0f 0s 3p], email.mime.message 1.4 [0c 0q 0f 0s 0p], xml.sax 1.4 [0c 0q 0f 0s 0p], contextvars 1.4 [0c 0q 0f 0s 13p], marshal 1.4 [0c 0q 0f 0s 0p], sysconfig 1.4 [0c 0q 3f 0s 4p], email.parser 1.4 [0c 0q 0f 0s 0p], tkinter.colorchooser 1.4 [0c 0q 0f 0s 0p], grp 1.4 [0c 0q 0f 0s 0p], nntplib 1.4 [0c 0q 0f 0s 0p], filecmp 1.3 [0c 0q 0f 0s 1p], http.cookiejar 1.3 [0c 0q 0f 0s 6p], concurrent.interpreters 1.3 [0c 0q 0f 0s 0p], py_compile 1.3 [0c 0q 1f 0s 2p], pkgutil 1.3 [0c 0q 0f 0s 2p], wave 1.3 [0c 0q 3f 0s 0p], dbm 1.3 [0c 0q 0f 0s 0p], multiprocessing.shared_memory 1.2 [0c 0q 0f 0s 5p], multiprocessing.managers 1.2 [0c 0q 0f 0s 0p], tkinter.font 1.2 [0c 0q 0f 0s 0p], email.mime.multipart 1.2 [0c 0q 0f 0s 0p], colorsys 1.2 [0c 1q 0f 0s 1p], compileall 1.2 [0c 0q 0f 0s 3p], cgitb 1.2 [0c 7q 0f 0s 2p], turtledemo 1.2 [0c 0q 0f 0s 1p], tkinter.commondialog 1.2 [0c 0q 0f 0s 0p], dbm.sqlite3 1.2 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
