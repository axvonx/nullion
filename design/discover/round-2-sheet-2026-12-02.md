# New categories, round 2: ranked (untracked; drafted 2026-12-02)

105 candidates drafted by six agents (one per domain, one for new domains), with duplicates merged. **The top 50 are
ticked as my recommendation; the 55 below them are drafted but not ticked.** Untick, tick or annotate anything, edit
prompts freely, then tell Claude: it writes the scope specs and runs the ticked ones through the pipeline.

**Ranked by** (format and weights: `docs/review-sheets.md`): (1) a head anyone can enter plus a real deep tail,
(2) a clean source, (3) no overlap with an existing bank, (4) calendar value, (5) little vetting for you. The order is
global, not per domain. I nudged it so no domain takes more than about a third of the top 50. Everyday-computing
gets the most because it is the smallest pool (23) and the one with entry-level heads.

**entry** is 1 (anyone) to 5 (deep internals). **~N** is the estimated number of named answers. Examples, Bit Flip
and Works on my machine picks are agent drafts from memory and light checks, not harvested: the pipeline replaces
them, and you pick the real ones later as usual. Most say "WOMM none", per the round-2 rule.

**Deduplicated 2026-12-02** against the live bank (`scripts/bank/overlap.py sheet`, plus about 1,700 likely answers checked
by hand). Dropped: named-vulnerability, apache-project, pypi-package (and cipher-machine earlier). Moved down:
uri-scheme, os-release-codename. Re-scoped: semiconductor-company (still in business). Promoted from B: cloud-storage,
phone-maker, supercomputer-post-2000, video-container-format, copy-protection. Items with real overlap carry an
`overlap:` or `twin:` line; the rest share 3 or fewer answers with any existing category.

Sections: **A.** the top 50 · **B.** drafted, held back · **C.** new domains · **D.** calendar · **E.** rejected before.

---

## A. Recommended: top 50

- [x] **1. Name a keyboard key** · `keyboard-key` · everyday · entry 1 · ~300
  - head: Enter, Escape, Shift, Tab, Space, Backspace
  - tail: Print Screen → Scroll Lock → AltGr → Compose → SysRq → Hyper
  - Bit Flip: Hyper (Space-cadet modifier X11 and Emacs still keep) · WOMM: SysRq (magic SysRq, REISUB)
  - source: W3C UI Events `key`/`code` values, USB HID usage tables, X11 keysymdef.h
  - why: the easiest head on the sheet, and the tail runs through dead modifiers and mainframe keys (Attn, ExSel).
  - risks: scope must rule on keypad, media and IME keys (Henkan, Kana), and on F13–F24.

- [x] **2. Name a well-known port number** · `well-known-port` · os-systems · entry 2 · ~1,000
  - head: 80, 443, 22, 21, 25, 53
  - tail: 3306 → 5432 → 3389 → 6379 → 123 → 179 → 514
  - Bit Flip: 1 (tcpmux, RFC 1078) · WOMM: 31337 ("eleet", Back Orifice)
  - source: IANA service/port registry (CSV), Debian netbase `/etc/services`
  - why: every developer knows 80/443/22, and numbers make matching trivial.
  - risks: the registered range (1024–49151) is vendor clutter: system ports plus well-known registered ones only.

- [x] **3. Name an HTTP header** · `http-header` · os-systems · entry 2 · ~350 · *(proposed by three agents)*
  - head: Content-Type, User-Agent, Cookie, Authorization, Host, Cache-Control
  - tail: ETag → Vary → Strict-Transport-Security → Content-Security-Policy → Sec-Fetch-Site → Alt-Svc
  - Bit Flip: Sunset (RFC 8594) · WOMM: X-Clacks-Overhead ("GNU Terry Pratchett"; not in IANA)
  - source: IANA HTTP Field Name Registry, MDN browser-compat-data `http.headers`
  - why: one clean registry, and a sibling for the approved http-status-code.
  - risks: rule on unregistered X- headers (accept the ones MDN lists). "Referer" is canonical, so "Referrer" is an alias.

- [x] **4. Name an audio file format or codec** · `audio-format` · everyday · entry 1 · ~150 · *(data + everyday merged)*
  - overlap: 9/44 in lossless-compression-algorithm (FLAC, ALAC, WavPack, Monkey's Audio, Shorten, TTA): cross-tags
  - head: MP3, WAV, FLAC, AAC, Ogg, MIDI
  - tail: AIFF → Opus → ALAC → ATRAC → aptX → Monkey's Audio → Shorten
  - Bit Flip: TwinVQ (.vqf, the late-90s MP3 rival) · WOMM: none
  - source: FFmpeg codec/format lists, PRONOM, IANA `audio/*`
  - why: the obvious gap next to video-codec, with a tail through telephony, Bluetooth and lossless trading.
  - risks: codec vs container (Vorbis/Ogg, AAC/M4A): accept both and alias them. Watch overlap with lossless-compression-algorithm.
  - calendar: 07-14 (the `.mp3` name, 1995)

- [x] **5. Name a program that came with Windows** · `windows-accessory` · everyday · entry 1 · ~150
  - overlap: 9/45 across text-editor, media-player, assistive-technology, web-browser (Notepad, WMP, Narrator, IE): cross-tags
  - head: Notepad, Paint, Calculator, Minesweeper, Solitaire, WordPad
  - tail: Character Map → Sound Recorder → Space Cadet Pinball → HyperTerminal → Reversi → Cardfile
  - Bit Flip: Cardfile (Windows 1.0–3.1 index cards) · WOMM: Hover! (the Windows 95 CD bumper-car game)
  - source: Wikipedia "List of Microsoft Windows components", discontinued components, Microsoft Learn tools pages
  - why: nostalgia across every generation of player.
  - risks: rule on admin tools (regedit, msconfig) and frameworks (DirectX). Small overlap with windows-version and media-player.
  - calendar: 11-20 (Windows 1.0, 1985)

- [x] **6. Name a Google product that was shut down** · `killed-by-google` · everyday · entry 1 · ~295
  - overlap: 9/49 in social-network and instant-messenger (Google+, Orkut, Jaiku, Hangouts, Talk): cross-tags
  - head: Google+, Google Reader, Stadia, Google Glass, Google Wave, Picasa
  - tail: Orkut → Buzz → Allo → Inbox → Knol → Jaiku → Dodgeball
  - Bit Flip: Google Lively (2008, five months) · WOMM: none
  - source: killedbygoogle.com's `graveyard.json` (open source, dated, maintained) + Wikipedia list
  - why: an internet running joke with a ready authoritative list, and everyone has lost a favourite.
  - risks: overlaps social-network and instant-messenger (Google+, Allo). Needs re-harvests. Rebrand vs shutdown follows the list.
  - calendar: 07-01 (Reader shut down, 2013)

- [x] **7. Name a Java exception or error** · `java-exception` · languages-tools · entry 2 · ~500
  - head: NullPointerException, ArrayIndexOutOfBoundsException, ClassCastException, OutOfMemoryError, StackOverflowError
  - tail: ConcurrentModificationException → NoSuchMethodError → ExceptionInInitializerError → UnsatisfiedLinkError
  - Bit Flip: BootstrapMethodError (invokedynamic bootstrap failure) · WOMM: none
  - source: JDK javadoc Throwable trees, or `javap` over the jmods, one pinned JDK
  - why: a tier is literally named after one. Every Java developer has a head.
  - risks: JDK public API only, not Spring or Android. Simple names, with duplicates keyed by package.
  - calendar: 05-23 (Java's debut, 1995)

- [x] **8. Name a data breach** · `data-breach` · hardware-security-history · entry 1 · ~500
  - head: Equifax, Yahoo, Target, Ashley Madison, Sony Pictures
  - tail: LinkedIn → Adobe → OPM → Marriott → Heartland → TJX → MOVEit → CardSystems
  - Bit Flip: CardSystems Solutions (2005, 40M cards, shaped PCI DSS) · WOMM: none
  - source: Have I Been Pwned breach list (free API, ~900, very clean) + Wikipedia list
  - why: the same shape as the approved it-outage: everyone remembers a headline, and HIBP gives a deep authoritative tail.
  - risks: answers are company names ("Yahoo" is two incidents). Rule on misuse (Cambridge Analytica).
  - calendar: 01-28 (Data Privacy Day)

- [ ] **9. Name a named vulnerability** · *(dropped 2026-12-02: duplicate, 29/49 answers already score in software-failure and the attack banks)* · `named-vulnerability` · hardware-security-history · entry 2 · ~150
  - head: Heartbleed, Log4Shell, Shellshock, EternalBlue, BlueKeep
  - tail: Dirty COW → Stagefright → KRACK → Zerologon → PrintNightmare → regreSSHion → Baron Samedit
  - Bit Flip: Ripple20 or Baron Samedit · WOMM: goto fail
  - source: Hanno Böck's named-vulns list, Wikipedia exploit category, NVD/CISA KEV for CVE ids
  - why: the pop culture of security, with logos and websites.
  - risks: **overlap with cpu-side-channel-attack (Spectre), cryptographic-attack (POODLE) and web-attack.** Either exclude
    those or let them score in both: your call.
  - calendar: 04-07 (Heartbleed, 2014)

- [x] **10. Name a hacker group** · `hacker-group` · hardware-security-history · entry 2 · ~200
  - head: Anonymous, LulzSec, Lazarus Group, Fancy Bear, Chaos Computer Club
  - tail: Cozy Bear → Equation Group → Shadow Brokers → Lapsus$ → Legion of Doom → L0pht → The 414s
  - Bit Flip: The 414s (1983 Milwaukee teens) · WOMM: Cult of the Dead Cow
  - source: MITRE ATT&CK Groups (aliases built in) + Wikipedia "Hacker groups"
  - why: news-famous heads, and two deep tails: scene history and the APT zoo.
  - risks: heavy aliases (APT28 = Fancy Bear = Sofacy), which ATT&CK supplies. Ransomware gangs blur into malware-family.
    Group names only, not people.
  - calendar: DEF CON weekend (Aug); 11-30 Computer Security Day

- [x] **11. Name a computer built before 1960** · `computer-pre-1960` · hardware-security-history · entry 2 · ~120
  - head: ENIAC, Colossus, UNIVAC I, Harvard Mark I, Manchester Baby
  - tail: EDSAC → Z3 → LEO I → Whirlwind → CSIRAC → MESM → WITCH
  - Bit Flip: MESM (Kyiv, 1950) · WOMM: none (the Analytical Engine was never built, so it is out)
  - source: Wikipedia "List of vacuum-tube computers" + electro-mechanical computers category
  - why: anyone can name ENIAC, and the international tail rewards real history.
  - risks: rule relay machines in, never-built designs out. The 1960 cut-off settles overlap with dec-computer (PDP-1).
  - calendar: 02-15 (ENIAC unveiled, 1946)

- [x] **12. Name a calculator** · `calculator` · hardware-security-history · entry 1 · ~300
  - head: TI-84, TI-83, Casio fx-82, HP-12C, TI-89
  - tail: TI-30 → HP-48 → HP-35 → Sinclair Executive → HP-41C → Curta → Busicom 141-PF
  - Bit Flip: Busicom 141-PF (the Intel 4004 was built for it) · WOMM: Curta
  - source: Wikipedia per-maker calculator categories, Datamath museum, Museum of HP Calculators
  - why: everyone sat through maths class, and the tail leads to the birth of the CPU.
  - risks: model-number matching ("TI-84 Plus CE"). Rule on mechanical machines and on software calculators.
  - calendar: 03-14 (Pi Day; it can share with multiplication-algorithm)

- [x] **13. Name a SQL keyword** · `sql-keyword` · languages-tools · entry 1 · ~400 · *(data + languages merged)*
  - head: SELECT, FROM, WHERE, JOIN, INSERT, GROUP BY
  - tail: HAVING → LATERAL → WINDOW → TABLESAMPLE → GROUPING SETS → QUALIFY
  - Bit Flip: MATCH_RECOGNIZE (SQL:2016 row-pattern matching) · WOMM: none
  - source: PostgreSQL docs appendix "SQL Key Words" (one table: PG, SQL:2016/2011/92), SQLite keyword list
  - why: anyone who has touched a database can enter, and the standard's appendix is deep and clean.
  - risks: multi-word forms (GROUP BY) need one rule. Prune keywords no engine implements. Rule on function names (COUNT).

- [ ] **14. Name a URI scheme** · *(moved down 2026-12-02: its head, http/ftp/ssh/irc/ldap, is network-protocol; 28/58)* · `uri-scheme` · os-systems · entry 1 · ~370
  - head: http, https, mailto, ftp, file, ssh
  - tail: data → tel → magnet → irc → ldap → geo → ed2k
  - Bit Flip: ni (RFC 6920) or z39.50s · WOMM: gopher
  - source: IANA URI Schemes registry (permanent, provisional, historical)
  - why: the head is the address bar, and the registry is a hard boundary.
  - risks: provisional entries are vendor app schemes (ms-settings, spotify): accept them deep or drop them. Strip "://".

- [x] **15. Name an environment variable** · `environment-variable` · os-systems · entry 2 · ~200
  - head: PATH, HOME, USER, SHELL, TERM, LANG
  - tail: EDITOR → PS1 → TZ → LD_PRELOAD → IFS → SOURCE_DATE_EPOCH → LD_BIND_NOW
  - Bit Flip: MALLOC_PERTURB_ · WOMM: POSIXLY_CORRECT (once POSIX_ME_HARDER)
  - source: POSIX XBD ch. 8, environ(7), ld.so(8), glibc manual, man-page ENVIRONMENT sections
  - why: everyone has typed PATH, and the tail descends shell → linker → libc, which matches the game's theme.
  - risks: an open ecosystem unless scoped to the sources above. Rule on Windows variables (%APPDATA%).

- [x] **16. Name a file in /etc** · `etc-file` · os-systems · entry 2 · ~250
  - twin: the /etc sibling of linux-device-node (/dev); 5/59 shared answers
  - head: passwd, shadow, hosts, fstab, resolv.conf, hostname
  - tail: crontab → sudoers → nsswitch.conf → inittab → motd → securetty → gai.conf
  - Bit Flip: ld.so.preload · WOMM: none
  - source: section-5 man pages + Debian Contents (etc/ paths of required/important/standard packages)
  - why: a sibling for linux-device-node (/dev), and the tail is sysadmin lore.
  - risks: top-level files of core packages only (not /etc/nginx/…).
  - calendar: last Fri of Jul (SysAdmin Day: a second pin besides unix-command)

- [ ] **17. Name an OS release codename** · *(moved down 2026-12-02: the macOS/Android/Windows head already scores in operating-system and windows-version; 21/77)* · `os-release-codename` · os-systems · entry 1 · ~200
  - head: Big Sur, Catalina, KitKat, Longhorn, Jammy Jellyfish
  - tail: Snow Leopard → Whistler → Chicago → Bookworm → Sid → Gingerbread → Blackcomb
  - Bit Flip: Kodiak (Mac OS X Public Beta) · WOMM: **Heisenbug** (Fedora 20's real codename: the game's own tier)
  - source: Wikipedia release-history tables (macOS, Ubuntu, Debian, Android, Fedora, Windows codenames)
  - why: non-programmers know the macOS and Android names, and the Debian Toy Story names make a deep, fun tail.
  - risks: fix the list of OSes. Some codenames are already aliases in operating-system and windows-version.
  - calendar: WWDC (June); Ubuntu releases (Apr/Oct)

- [x] **18. Name an antivirus program** · `antivirus` · everyday · entry 1 · ~120 · *(hardware + everyday merged)*
  - head: Norton, McAfee, Avast, Windows Defender, AVG, Kaspersky
  - tail: Malwarebytes → ESET NOD32 → ClamAV → F-Prot → Thunderbyte → Dr Solomon's → Reaper
  - Bit Flip: Reaper (the 1970s Creeper-killer) · WOMM: none
  - source: Wikipedia comparison + category, AV-TEST vendor lists, Repology
  - why: everyone has been nagged about a renewal, and the tail is DOS-era virus history and acquisitions.
  - risks: product vs vendor aliases (Norton/Symantec/Gen). Rule rogue AV out (it belongs in malware-family). Rule on EDR.
  - calendar: 11-30 (Computer Security Day)

- [x] **19. Name a C standard library function** · `c-stdlib-function` · languages-tools · entry 2 · ~250
  - twin: next to linux-system-call; 8/71 shared (printf, malloc, signal, time)
  - head: printf, malloc, free, strcpy, memcpy, strlen
  - tail: qsort → strtok → snprintf → setjmp → strtol → mbrtowc → strxfrm
  - Bit Flip: at_quick_exit · WOMM: gets (removed in C11, typed as the joke)
  - source: cppreference C symbol index by header, man-pages section 3
  - why: everyone knows printf, and the standard holds real archaeology.
  - risks: ISO C only (POSIX would overlap linux-system-call). Rule on macros (assert) and the f/l math variants.

- [x] **20. Name a Vim command** · `vim-command` · languages-tools · entry 2 · ~1,000
  - head: :wq, :q!, dd, yy, i, u
  - tail: ZZ → ciw → gg → :%s → q → gv → :earlier
  - Bit Flip: g? (the built-in rot13) · WOMM: :smile
  - source: Vim `runtime/doc/index.txt` (bounded, unlike the cut vim-plugin)
  - why: "how do I exit Vim" is the most famous dev joke, so the head really is anyone.
  - risks: **matching is the hard part**: case (u vs U), CTRL-A vs ^A, a leading colon, and compounds (ciw). Needs a rule: "one command as
    written in `:help index`".
  - calendar: 11-02 (Vim 1.14, 1991)

- [x] **21. Name a barcode type** · `barcode-symbology` · everyday · entry 1 · ~100
  - head: QR code, UPC, EAN, Code 128, Data Matrix
  - tail: Code 39 → PDF417 → Aztec → MaxiCode → Codabar → POSTNET → DotCode
  - Bit Flip: Microsoft Tag (HCCB, the 2009 coloured triangles) · WOMM: none
  - source: Zint symbology list, ZXing formats, GS1, Wikipedia
  - why: scanned daily by everyone, with postal and 2D oddities in the tail.
  - risks: variant policy (EAN-13/EAN-8, QR/Micro QR).
  - calendar: 06-26 (first UPC scan, 1974)

- [x] **22. Name a screensaver** · `screensaver` · everyday · entry 1 · ~350
  - head: 3D Pipes, Mystify, Flying Toasters, Starfield, Maze, Bubbles
  - tail: Flurry → Marquee → Electric Sheep → After Dark → XMatrix → Johnny Castaway
  - Bit Flip: Johnny Castaway (Sierra, 1992) · WOMM: BSOD (the xscreensaver hack)
  - source: xscreensaver hacks list (~250), Windows .scr by version, After Dark module list
  - why: shared visual nostalgia, and xscreensaver gives a huge verifiable tail. It suits a pixel-art game.
  - risks: name drift ("3D Pipes" vs "Pipes") needs aliases. After Dark modules count as answers.

- [x] **23. Name a mobile network standard** · `mobile-network-standard` · everyday · entry 1 · ~80
  - head: GSM, LTE, 5G, 3G, 4G, EDGE
  - tail: CDMA → UMTS → HSPA → GPRS → WiMAX → AMPS → NMT → Mobitex
  - Bit Flip: MTS (Bell's 1946 car phone) · WOMM: none
  - source: Wikipedia telecom standards category, 3GPP/3GPP2 families, ITU IMT lists
  - why: everyone reads 4G/5G off their status bar, and the tail is analog 1G and data radio.
  - risks: generations aren't standards: accept 1G–6G as head answers. WiMAX overlaps ieee-802-standard.
  - calendar: 04-03 (first handheld mobile call, 1973)

- [x] **24. Name a Windows command** · `windows-command` · os-systems · entry 1 · ~280
  - twin of unix-command: 16/103 shared names (dir, cd, find, sort, whoami, tar, ssh)
  - head: dir, cd, ipconfig, ping, cls, copy
  - tail: chkdsk → tasklist → robocopy → netsh → bcdedit → icacls → wevtutil
  - Bit Flip: fondue (it's real) · WOMM: none
  - source: Microsoft Learn "Windows commands" A–Z reference
  - why: the Windows counterpart to unix-command, with an official list for the boundary.
  - risks: shared names with unix-command (ping, cd) become cross-tags. PowerShell cmdlets are out (they could be a later category).

- [x] **25. Name a Windows stop code (BSOD)** · `windows-bug-check` · os-systems · entry 2 · ~400
  - head: IRQL_NOT_LESS_OR_EQUAL, CRITICAL_PROCESS_DIED, PAGE_FAULT_IN_NONPAGED_AREA, INACCESSIBLE_BOOT_DEVICE
  - tail: DPC_WATCHDOG_VIOLATION → KERNEL_SECURITY_CHECK_FAILURE → CLOCK_WATCHDOG_TIMEOUT → MACHINE_CHECK_EXCEPTION
  - Bit Flip: a rarer code than WHEA_UNCORRECTABLE_ERROR (which a real bit flip causes, but it is mid-depth) · WOMM:
    MANUALLY_INITIATED_CRASH (Ctrl+Scroll Lock twice)
  - source: Microsoft Learn bug check code reference (names + hex)
  - why: the game's Ring 0 crash flavour, and many players have stared at one.
  - risks: shaped like the spec-identifier categories you cut, but the head is real. Spaces for underscores and hex codes
    as aliases.

- [x] **26. Name a fractal** · `fractal` · data-graphics-algorithms · entry 1 · ~100
  - head: Mandelbrot set, Julia set, Sierpinski triangle, Koch snowflake, Hilbert curve
  - tail: dragon curve → Menger sponge → Barnsley fern → Burning Ship → Apollonian gasket → Mandelbulb
  - Bit Flip: Rauzy fractal · WOMM: none
  - source: Wikipedia "List of fractals by Hausdorff dimension" (a clean ~100-row table)
  - why: every programmer has drawn one, and it fits a pixel-art game. The list defines membership.
  - calendar: 11-20 (Mandelbrot's birthday)

- [x] **27. Name a Game of Life pattern** · `game-of-life-pattern` · data-graphics-algorithms · entry 2 · ~300
  - head: glider, blinker, block, Gosper glider gun, pulsar
  - tail: beehive → toad → LWSS → R-pentomino → acorn → Copperhead → Sir Robin
  - Bit Flip: Sir Robin (first elementary knightship, 2018) · WOMM: 0E0P metacell (Life simulating Life)
  - source: LifeWiki Pattern namespace + its pattern collection
  - why: hacker folklore in pixels, and the tail is still being discovered.
  - risks: scope to LifeWiki's Pattern namespace or the tail swamps everything. "Garden of Eden" is a class, not a pattern.
  - calendar: 12-26 (Conway's birthday)

- [x] **28. Name a chess engine** · `chess-engine` · hardware-security-history · entry 2 · ~400 (playable ~120)
  - head: Stockfish, Deep Blue, AlphaZero, Leela Chess Zero, Komodo
  - tail: Fritz → Rybka → Houdini → Crafty → Belle → Kaissa → Turochamp
  - Bit Flip: Turochamp (Turing, 1948, run by hand) · WOMM: Sunfish (~111 lines of Python)
  - source: chessprogramming.org engine pages, CCRL rating lists (a usable popularity signal)
  - why: AI history from Turing to neural nets, and CCRL gives real rarity data.
  - risks: thousands of hobby engines: scope to "has a CPW page or a CCRL rating" (the emulator lesson).
  - calendar: 05-11 (Deep Blue beats Kasparov, 1997)

- [x] **29. Name an archive file format** · `archive-file-format` · everyday · entry 1 · ~100
  - overlap: 13/42 in lossless-compression-algorithm and unix-command (gzip, bzip2, xz, zstd, lz4, tar, cpio); scope to containers to cut it
  - head: ZIP, RAR, 7z, tar, gzip
  - tail: StuffIt → CAB → ARJ → LHA → ACE → ZOO → cpio → shar
  - Bit Flip: ARC (the SEA vs PKWARE lawsuit that gave us ZIP) · WOMM: shar
  - source: PRONOM, Wikipedia "List of archive formats", libarchive/7-Zip format lists
  - why: everyone has unzipped something, and the tail is BBS history.
  - risks: overlaps lossless-compression-algorithm (gzip, xz). Scope to containers, or accept the double score.

- [x] **30. Name an email client or service** · `email-client` · everyday · entry 1 · ~150 · *(webmail folded in)*
  - head: Outlook, Gmail, Thunderbird, Apple Mail, Hotmail, Yahoo Mail
  - tail: Eudora → Lotus Notes → Pine → mutt → Pegasus Mail → RocketMail → MH
  - Bit Flip: MH (Rand, 1979) or Pegasus Mail · WOMM: mutt ("sucks less")
  - source: Wikipedia email client and webmail comparisons, Repology mail-reader
  - why: on the old sheet you held it back over "does Gmail count?". Folding webmail in answers that and fixes the thin
    webmail tail.

- [x] **31. Name a mobile phone from before the iPhone** · `pre-iphone-phone` · hardware-security-history · entry 1 · ~400
  - head: Nokia 3310, Motorola RAZR, BlackBerry, Sidekick, Nokia 6110
  - tail: StarTAC → Nokia N95 → Palm Treo → DynaTAC → Nokia 9000 Communicator → IBM Simon → Kyocera VP-210
  - Bit Flip: Kyocera VP-210 (first camera/video phone, 1999) · WOMM: N-Gage (the taco phone)
  - source: Wikipedia "Mobile phones introduced in <year>" 1973–2007 (a hard cut-off)
  - why: nostalgia for anyone over 25.
  - risks: model numbers (6110 vs 6110i), and product lines vs models. The cut-off is 2007-06-29.
  - calendar: 04-03 (shares the date with mobile-network-standard)

- [x] **32. Name a pre-web online service or network** · `pre-web-online-service` · everyday · entry 2 · ~80 · *(two agents merged)*
  - head: AOL, CompuServe, Prodigy, ARPANET, Minitel
  - tail: GEnie → BIX → FidoNet → BITNET → eWorld → AppleLink → Prestel → Quantum Link
  - Bit Flip: Project Cybersyn (Chile, 1971) or Quantum Link · WOMM: none
  - source: Wikipedia "Pre–World Wide Web online services", Videotex, History of the Internet
  - why: "You've got mail" for anyone over 30, and a lost world of walled gardens.
  - risks: cut-off before 1993, no individual BBSes, and ordinary dial-up ISPs need a ruling. The WELL is in social-network.
  - calendar: 10-29 (first ARPANET message, 1969)

- [x] **33. Name a video game controller or accessory** · `console-accessory` · everyday · entry 1 · ~200 · *(two merged)*
  - head: Kinect, Wii Remote, Zapper, DualShock, Joy-Con, Power Glove
  - tail: Rumble Pak → Game Boy Camera → EyeToy → R.O.B. → Super Scope → 64DD → Satellaview
  - Bit Flip: Satellaview or NES Hands Free · WOMM: none (Power Glove is too famous now)
  - source: Wikipedia per-console accessory categories
  - why: nostalgia head, and a deep tail of failed peripherals. It pairs with video-game-console.
  - risks: named products only. Rule on Game Genie (in) and 32X/Sega CD (they overlap the console banks).

- [x] **34. Name a Web API** · `web-api` · languages-tools · entry 2 · ~120 API-level (~800 interfaces)
  - head: fetch, localStorage, WebSocket, Canvas, Geolocation, XMLHttpRequest
  - tail: IndexedDB → Service Worker → IntersectionObserver → WebRTC → WebTransport → Web Serial
  - Bit Flip: Ink (`navigator.ink`) · WOMM: none
  - source: mdn/browser-compat-data `api/`, MDN Web APIs index
  - why: every web developer knows fetch, and the tail follows browser releases.
  - risks: granularity (AudioContext vs Web Audio API): pick API-level and alias interfaces. The head is gentler than the
    vetoed HTML element, but check it against that veto.

- [x] **35. Name a Python built-in** · `python-builtin` · languages-tools · entry 2 · ~155
  - twin of python-stdlib-module: 0/153 shared answers, but a second Python day
  - head: print, len, range, input, int, list
  - tail: enumerate → zip → isinstance → divmod → memoryview → breakpoint → aiter
  - Bit Flip: `__build_class__` · WOMM: Ellipsis
  - source: `dir(builtins)` for one pinned version + the docs pages
  - why: tight and bounded, and every Python user scores.
  - risks: the tail is modest and exception-heavy. Rule on site-added names (exit, quit, credits).

- [x] **36. Name a probability distribution** · `probability-distribution` · data-graphics-algorithms · entry 2 · ~150
  - head: normal, uniform, binomial, Poisson, exponential
  - tail: Student's t → beta → gamma → Weibull → Cauchy → Dirichlet → Gumbel → Kumaraswamy
  - Bit Flip: Tracy–Widom · WOMM: none
  - source: scipy.stats distribution list (~130), Wikipedia list
  - why: anyone who passed a stats class can enter, and scipy keeps the computing frame.
  - risks: aliases (Gaussian = normal). Some may call it maths, not computing.

- [x] **37. Name a type of chart or plot** · `chart-type` · data-graphics-algorithms · entry 1 · ~120
  - head: bar chart, pie chart, line chart, scatter plot, histogram
  - tail: box plot → heatmap → treemap → Sankey → violin → streamgraph → Marimekko → Chernoff faces
  - Bit Flip: Andrews plot · WOMM: none
  - source: Wikipedia statistical charts category, Data Viz Catalogue, Vega-Lite gallery
  - why: anyone who has used a spreadsheet can enter.
  - risks: strip the "chart/plot/diagram" suffixes. Rule UML and flowcharts out.
  - calendar: 05-12 (Nightingale's birthday)

- [x] **38. Name a 3D modeling or animation program** · `3d-modeling-software` · data-graphics-algorithms · entry 1 · ~120
  - head: Blender, Maya, 3ds Max, Cinema 4D, SketchUp, ZBrush
  - tail: Houdini → LightWave → Softimage → Wings 3D → MagicaVoxel → trueSpace → Imagine
  - Bit Flip: Imagine (Amiga) · WOMM: OpenSCAD ("I model in code")
  - source: Wikipedia list + category, Repology graphics
  - why: much deeper than the rejected image editor, with an Amiga-to-VFX tail.
  - risks: the boundary with renderers and CAD needs a scope.
  - calendar: SIGGRAPH (early Aug)

- [ ] **39. Name an Apache Software Foundation project** · *(dropped 2026-12-02: a cut across 15 banks, 30/80 already score)* · `apache-project` · data-graphics-algorithms · entry 2 · ~350
  - head: Apache HTTP Server, Kafka, Hadoop, Spark, Tomcat, Cassandra
  - tail: ZooKeeper → Lucene → Airflow → Arrow → Thrift → Struts → Pig → Mesos
  - Bit Flip: Apache Wave (Google Wave's afterlife in the Attic) · WOMM: Apache Gump
  - source: projects.apache.org JSON + attic.apache.org (official, machine-readable)
  - why: about the cleanest source on the sheet, and every developer knows three.
  - risks: cross-tags with web-server, build-tool, database and stream-processing. "Apache" is optional in matching.
  - calendar: late March (ASF founded, 1999)

- [x] **40. Name a semiconductor company still in business** · `semiconductor-company` · hardware-security-history · entry 1 · ~150 · *(re-scoped 2026-12-02)*
  - head: Intel, AMD, NVIDIA, TSMC, Qualcomm, Samsung
  - tail: Texas Instruments → Broadcom → MediaTek → NXP → Infineon → Renesas → Zilog (now in Littelfuse) → Padauk
  - Bit Flip: an operating deep cut (Padauk, WDC) · WOMM: none
  - source: Wikipedia list + per-country categories
  - why: in the news weekly, and the tail is Silicon Valley's family tree.
  - risks: re-scoped to companies still operating, because 17/50 of the wider set (Fairchild, MOS, Mostek, Cyrix,
    Transmeta, 3dfx, ATI) already score in defunct-computer-company. The deep history tail goes with it.
  - calendar: 07-18 (Intel founded, 1968)

- [x] **41. Name an IBM computer** · `ibm-computer` · hardware-security-history · entry 2 · ~150
  - twin of dec-computer; 5/40 in supercomputer-pre-2000 and home-computer-1980s (System/360, PCjr, SP2)
  - head: IBM PC, System/360, Deep Blue, AS/400, ThinkPad
  - tail: IBM 701 → 1401 → 7090 → 7030 Stretch → PCjr → RS/6000 → 5100 → 1620
  - Bit Flip: IBM 1620 ("CADET") or 7950 Harvest · WOMM: IBM 5100 (John Titor)
  - source: Wikipedia IBM computers + mainframes categories, IBM Archives
  - why: a sibling for the approved dec-computer with a much broader head.
  - risks: overlaps supercomputer-pre-2000 and computer-pre-1960. Rule on ThinkPads after 2005.
  - calendar: 04-07 (System/360, 1964: shares with Heartbleed)

- [x] **42. Name an AWS service** · `aws-service` · os-systems · entry 2 · ~250
  - overlap: 11/48 across database, ci-service, monitoring-system (DynamoDB, Redshift, CloudWatch, CodeBuild): cross-tags
  - head: EC2, S3, Lambda, RDS, DynamoDB, CloudFront
  - tail: Route 53 → SQS → Kinesis → Fargate → Glacier → Outposts → Braket
  - Bit Flip: AWS Ground Station · WOMM: Snowmobile (a truck of drives, retired 2024)
  - source: botocore service models, AWS products page, What's New for retirements
  - why: the most under-served modern area in the bank (cloud). Cloud engineers can name dozens.
  - risks: one vendor, and it churns. "Amazon X"/"AWS X" aliases. Accept retired services.
  - calendar: re:Invent (late Nov–early Dec)

- [x] **43. Name a backup tool** · `backup-tool` · os-systems · entry 1 · ~120
  - head: Time Machine, rsync, Veeam, Acronis, tar, Dropbox
  - tail: Borg → restic → Duplicity → Bacula → rsnapshot → Clonezilla → Amanda
  - Bit Flip: Amanda (1991) · WOMM: none
  - source: Wikipedia list + category, Debian/Repology backup packages
  - why: **calendar fix:** `bank/themes.md` pins the retired `erasure-code` on 03-31 (World Backup Day). This replaces it.
  - risks: rule on sync services (Dropbox) and on "RAID is not a backup" (a quip, not an answer).

- [ ] **44. Name a cipher machine** · *(demoted: near-duplicate, see risks; #51 PyPI takes its place)* · `cipher-machine` · hardware-security-history · entry 2 · ~100
  - head: Enigma, Lorenz SZ42, Purple, SIGABA, Typex
  - tail: M-209 → Hagelin C-36 → Siemens T52 → KL-7 → Fialka → Hebern → NEMA
  - Bit Flip: NEMA (Swiss, 1947) · WOMM: none
  - source: Crypto Museum (a very large catalogue), Wikipedia cipher/rotor machine categories
  - why: everyone knows the WWII story, and Crypto Museum is a clean, deep source.
  - risks: **near-duplicate:** checked, and historical-cipher ("classical or mechanical cipher system") already holds
    Enigma, Lorenz, Purple, SIGABA and Typex. Build it only if you'd rather move the machines out of historical-cipher.

- [x] **45. Name a PDA or handheld computer** · `pda` · everyday · entry 2 · ~150
  - head: PalmPilot, Apple Newton, iPAQ, Psion Organiser, BlackBerry
  - tail: Handspring Visor → Sharp Zaurus → Sony CLIÉ → HP Jornada → Dell Axim → Apple eMate → Tandy Zoomer
  - Bit Flip: Tandy Zoomer · WOMM: none
  - source: Wikipedia PDA category, Palm OS device list
  - risks: weaker for players under 30. Model vs line aliases. Devices only (mobile-operating-system has the platforms).
  - calendar: 08-02 (Newton MessagePad, 1993)

- [x] **46. Name an app store or game store** · `app-store` · everyday · entry 1 · ~80
  - head: App Store, Google Play, Steam, Microsoft Store, Epic Games Store
  - tail: GOG → itch.io → F-Droid → Amazon Appstore → Cydia → Ovi Store → Stardock Central
  - Bit Flip: Stardock Central · WOMM: Cydia
  - source: Wikipedia distribution-platform lists
  - risks: the tail is near the lower bound. Package managers are out (that bank exists).
  - calendar: 07-10 (App Store, 2008)

- [x] **47. Name a display resolution** · `display-resolution` · everyday · entry 1 · ~80 · *(data + everyday merged)*
  - head: 1080p, 4K, 720p, VGA, HD, 8K
  - tail: SVGA → XGA → QHD → WUXGA → QVGA → CGA → Hercules → WHUXGA
  - Bit Flip: WQUXGA or WHUXGA · WOMM: none
  - source: Wikipedia "Graphics display resolution" tables, VESA, CTA-861
  - why: fills a gap that display-technology's scope explicitly excludes ("resolutions … are out").
  - risks: heavy aliases (1080p = Full HD = FHD). Raw "1920x1080" is refused, or mapped to its name.

- [x] **48. Name a GUI widget** · `gui-widget` · everyday · entry 1 · ~120
  - head: button, checkbox, slider, drop-down list, radio button, scrollbar
  - tail: combo box → spinner → tree view → ribbon → breadcrumb → toast → pie menu
  - Bit Flip: pie menu · WOMM: none
  - source: WAI-ARIA 1.2 roles, Wikipedia "Graphical control element", GTK/Qt class lists
  - why: everyone has clicked every head answer. Real UI vocabulary without the HTML obscurity you vetoed.
  - risks: **descriptive two-word names and many synonyms** (dropdown/select/picklist): the heaviest alias load in the top
    50, and close to your "definitions are hard" line.

- [x] **49. Name a music streaming service** · `music-streaming-service` · everyday · entry 1 · ~90
  - head: Spotify, Apple Music, YouTube Music, Pandora, SoundCloud, Tidal
  - tail: Deezer → Last.fm → Rhapsody → Grooveshark → Rdio → Songza → Turntable.fm → MOG
  - Bit Flip: MOG · WOMM: none
  - source: Wikipedia comparison + defunct online music services
  - risks: rule on internet radio (Shoutcast). Napster is in both this bank and file-sharing.

- [x] **50. Name a single-board computer** · `single-board-computer` · hardware-security-history · entry 1 · ~200
  - overlap: KIM-1 and Apple I already in home-computer-1980s (4/26)
  - head: Raspberry Pi, BeagleBone, Jetson Nano, Orange Pi, Arduino (ruled in or out)
  - tail: ODROID → Banana Pi → Pine64 → Tinker Board → Cubieboard → Parallella → KIM-1
  - Bit Flip: KIM-1 (MOS, 1976) · WOMM: none
  - source: kernel device-tree board list, Armbian supported boards, Wikipedia comparison
  - risks: Arduino is a microcontroller board, so rule it in or out up front. Run this or the microcontroller category, not both.
  - calendar: 02-29 (Raspberry Pi launch, 2012: shares leap day with timekeeping-bug)

---

## B. Drafted, held back (55)

Ranked too, best first. Each could be ticked into the 50. The note says why it sits here.

- [ ] **51. Name a PyPI package** · *(dropped 2026-12-02: rust-crate's mechanic again, and its head scores in 11 banks; 15/50)* · `pypi-package` · lang · e2 · numpy, requests → jmespath. Source: top-pypi-packages.
  The sibling of rust-crate; download rank isn't recall rank.
- [x] **52. Name a video container format** · *(promoted 2026-12-02; overlap 3/23)* · `video-container-format` · data · e1 · MP4, MKV, AVI → Bink, Smacker, RoQ.
  Check that video-codec doesn't already accept containers.
- [x] **53. Name a cloud storage service** · *(promoted 2026-12-02; overlap 1/22)* · `cloud-storage` · everyday · e1 · Dropbox, iCloud → SpiderOak, Wuala. Overlaps
  backup-tool; rule on one-click hosters.
- [x] **54. Name a mobile phone maker** · *(promoted 2026-12-02; overlap 1/22)* · `phone-maker` · everyday · e1 · Apple, Nokia → Sendo, Vertu. WOMM: Nothing (a real
  brand). Brand vs ODM is fuzzy.
- [ ] **55. Name a document or ebook file format** · `document-file-format` · everyday · e1 · PDF, DOCX, EPUB → DjVu, LIT.
  Overlaps markup-language.
- [ ] **56. Name a laptop or laptop line** · `laptop` · hw · e1 · MacBook, ThinkPad → GRiD Compass. Line vs model, and overlap
  with apple-macintosh-model.
- [ ] **57. Name a keyboard shortcut** · `keyboard-shortcut` · everyday · e1 · Ctrl+C, Alt+F4 → Win+Ctrl+Shift+B. A great head,
  but notation matching (^C/⌘C/control-c) is real engineering; it is samey next to keyboard-key.
- [ ] **58. Name an April Fools' RFC** · `april-fools-rfc` · os · e3 · RFC 1149, 2324 → RFC 748. Only ~55 answers, but a
  perfect one-day pin for 04-01.
- [ ] **59. Name a computer magazine** · `computer-magazine` · history · e2 · Byte, Wired, 2600 → The Transactor. Needs a
  magazine vs zine vs journal boundary.
- [ ] **60. Name an npm package** · `npm-package` · lang · e2 · react, lodash → js-tokens. WOMM: left-pad. Pick npm or PyPI,
  not both.
- [ ] **61. Name a CNCF project** · `cncf-project` · os · e3 · Kubernetes, Helm → in-toto. Clean landscape.yml boundary; the
  head is k8s people only.
- [ ] **62. Name a query language** · `query-language` · data · e1 · SQL, GraphQL → QUEL. **Duplicate:** 22/29 already in domain-specific-language.
- [ ] **63. Name a remote desktop tool or protocol** · `remote-desktop` · os · e1 · TeamViewer, RDP → XDMCP. ~80 answers.
- [ ] **64. Name a machine learning framework** · `ml-framework` · data · e1 · PyTorch, TensorFlow → Shogun. WOMM:
  micrograd. An open ecosystem.
- [ ] **65. Name a VPN protocol or VPN software** · `vpn` · os · e1 · WireGuard, OpenVPN → CIPE. Commercial VPN brands must
  be ruled out.
- [ ] **66. Name an editor color scheme** · `color-scheme` · lang · e1 · Solarized, Monokai → Wombat, zellner. The vim-plugin
  problem: fix the sources (base16 + iTerm2 collection) up front.
- [ ] **67. Name an image scaling algorithm** · `image-scaling-algorithm` · data · e2 · bilinear, Lanczos → hqx, xBR,
  Kopf–Lischinski. Perfect for pixel art, but only ~45 answers.
- [ ] **68. Name a microcontroller** · `microcontroller` · hw · e2 · ATmega328P, ESP32 → TMS1000. Or #50, not both.
- [ ] **69. Name an online gaming service** · `online-gaming-service` · everyday · e2 · Xbox Live, Battle.net → GameLine.
  Overlaps app-store.
- [ ] **70. Name a CSS property** · `css-property` · lang · e2 · color, margin → -webkit-box-reflect. It may fail your
  HTML-element head veto.
- [ ] **71. Name a cloud provider** · `cloud-provider` · os · e1 · AWS, Azure → Joyent. IaaS/PaaS/CDN membership is fuzzy.
- [ ] **72. Name a container technology** · `container-technology` · os · e2 · Docker, LXC → Linux-VServer. ~50 answers;
  blurs into hypervisor.
- [x] **73. Name a DRM or copy-protection scheme** · *(promoted 2026-12-02; overlap 0/20)* · `copy-protection` · games · e2 · Denuvo, SecuROM → Lenslok. Generic
  techniques (CD key, dongle) must be excluded.
- [ ] **74. Name an authentication protocol** · `authentication-protocol` · security · e2 · OAuth, Kerberos → Wide Mouth
  Frog. **Near-duplicate:** 14/24 already in network-protocol.
- [ ] **75. Name a 3D renderer** · `3d-renderer` · data · e2 · Cycles, V-Ray → Manuka; WOMM smallpt. Overlaps #38.
- [ ] **76. Name a firewall** · `firewall` · os · e2 · iptables, ufw → ipfwadm. ~70 answers; rule appliance vendors in or out.
- [x] **77. Name a supercomputer built since 2000** · *(promoted 2026-12-02; overlap 0/25)* · `supercomputer-post-2000` · hw · e3 · Frontier, Fugaku → ASCI Q. Clean
  TOP500 source; thin head.
- [ ] **78. Name an integrated circuit (not a CPU)** · `integrated-circuit` · hw · e3 · 555, 741 → μA709. Clean 7400/4000
  lists; the head suits electronics people.
- [ ] **79. Name a hacker or security conference** · `security-conference` · hw · e2 · DEF CON, Black Hat → SummerCon.
  Modest tail.
- [ ] **80. Name a cryptography library** · `cryptography-library` · hw · e3 · OpenSSL, libsodium → SSLeay. ~60–80 answers.
- [ ] **81. Name a password manager** · `password-manager` · everyday · e1 · 1Password, KeePass → Password Safe. ~60: the
  same thin tail you rejected word processor for.
- [ ] **82. Name a video hosting site** · `video-hosting-site` · everyday · e1 · YouTube, Vimeo → Revver. Heavy overlap with
  social-network.
- [ ] **83. Name a game controller** · *(merged into #33)*.
- [ ] **84. Name a desktop environment** · `desktop-environment` · os · e2 · GNOME, KDE → Looking Glass. ~45; near-duplicate of
  window-manager.
- [ ] **85. Name a GCC or Clang warning flag** · `compiler-warning-flag` · lang · e3 · -Wall → -Wtrigraphs; WOMM -Weverything.
- [ ] **86. Name a C++ keyword** · `cpp-keyword` · lang · e2 · class, template → compl. Only ~100.
- [ ] **87. Name a message broker or queue** · `message-broker` · (three agents) · e2 · Kafka, RabbitMQ → Disque, TIBCO
  Rendezvous. ~60; overlaps stream-processing.
- [ ] **88. Name an infrastructure-as-code tool** · `iac-tool` · (three agents) · e2 · Terraform, Ansible → CFEngine,
  LCFG. ~45–60; build only if the sweep finds 60+.
- [ ] **89. Name a keyboard switch** · `keyboard-switch` · everyday · e2 · Cherry MX Blue → Micro Switch SD. A hobby;
  variant fuzz.
- [ ] **90. Name a sound card or sound chip** · `sound-chip` · everyday/hw · e3 · Sound Blaster, SID → Covox. Only Sound
  Blaster is truly known.
- [ ] **91. Name a workstation computer** · `workstation` · hw · e3 · SPARCstation, SGI Indy → PERQ. A weak head for players
  under 35.
- [ ] **92. Name a machine learning dataset** · `ml-dataset` · data · e2 · MNIST, ImageNet → USPS digits. Churns.
- [ ] **93. Name a data visualization library** · `dataviz-library` · data · e2 · matplotlib, D3 → Protovis. An open
  ecosystem.
- [ ] **94. Name a PostgreSQL extension** · `postgres-extension` · data · e3 · PostGIS, pgvector → earthdistance.
- [ ] **95. Name a parallel programming model** · `parallel-programming-model` · data · e2 · CUDA, MPI → BrookGPU.
- [ ] **96. Name an NP-hard problem** · `np-hard-problem` · data · e3 · TSP, SAT → 3-dimensional matching; WOMM
  Minesweeper. Overlaps dynamic-programming-problem.
- [ ] **97. Name a standard test image or model** · `test-model` · data · e2 · Utah teapot, Stanford bunny → Fertility.
  Charming but ~50; Lenna is contested.
- [ ] **98. Name a MIME type** · `mime-type` · os · e3 · text/html → message/rfc822. Matcher trap: "json" collides with
  serialization-format.
- [ ] **99. Name a computing mascot** · `computing-mascot` · os · e1 · Tux, Clippy → Tuz. Fun but small and fuzzy.
- [ ] **100. Name a software development methodology** · `development-methodology` · lang · e1 · Agile, Scrum → Cleanroom.
  Your folklore/definitions veto.
- [ ] **101. Name an MMORPG** · `mmorpg` · everyday · e1 · WoW, RuneScape → Meridian 59. Game culture, not computing.
- [ ] **102. Name a piece of interactive fiction** · `interactive-fiction` · games · e3 · Zork → Rameses. Probably off-theme.
- [ ] **103. Name a LaTeX package** · `latex-package` · lang · e3 · amsmath, tikz → fancyvrb; WOMM tikzducks.
- [ ] **104. Name an ESLint rule / Go stdlib package / Python PEP** · lang · e3–4 · narrow heads.
- [ ] **105. Name a loss function / hardware hacking gadget / signals-intelligence codename** · e3 · each thin, open-ended
  or politically loaded.

---

## C. New domains (proposal; tick to do)

**First, a correction to the premise:** a domain does one thing. It caps a domain at `MAX_PER_DOMAIN = 3` prompts a day
(`src/data/schedule.ts:21`). It sets no quota and no weight, so **splitting a domain doesn't change how often an area
comes up**. Only the number of categories in an area does. A split helps only when one cluster can stack into a samey
day, or when a domain label is misleading. Each split costs about an hour: `git mv` the files, edit the `domain:`
lines, extend `DOMAINS`, run `bank:index` and `bank:schedule`. Frozen past days are kept.

- [ ] **`security-crypto`: security and cryptography. Recommended now.** It is the biggest samey cluster, and it sits
  across two domains, so no cap applies to it: upcoming days already pair block-cipher with cryptographic-hash-function.
  Moves about 15: block-cipher, stream-cipher, cryptographic-hash-function, cryptographic-attack, cpu-side-channel-attack,
  elliptic-curve, exploit-mitigation, fuzzer, malware-family, penetration-testing-tool, post-quantum-signature-scheme,
  historical-cipher, web-attack, disassembler, cryptographic-hardness-assumption. New categories #8–10 and #44 would go here.
- [ ] **`history`: computing history and people. Recommended now, together with security-crypto.** In observance months
  the six people categories are boosted 3×, and they share a domain with ARM cores and x86 instructions. The cap then
  pushes the hardware deep cuts out. Moves about 11: the six people categories, turing-award-winner,
  defunct-computer-company, dec-computer, home-computer-1980s, supercomputer-pre-2000, apple-macintosh-model. New #11, #41
  and #59 would go here.
  → What is left of `hardware-security-history` becomes **`hardware`** (about 19: CPUs, ISAs, x86-*, memory, buses,
  firmware).
- [ ] **`network-internet`: optional.** It would split the IANA/IETF cluster (network-protocol, routing-protocol,
  dns-record-type, http-status-code, ieee-802-standard, tcp-congestion-control, top-level-domain, web-server) out of a
  Linux-heavy os-systems. Weak today, because the cap rarely binds there. It would grow fast if #2, #3 and #14 land.
- **`games`: later**, at 8+ categories (consoles, engines, emulators, #28, #33). **`cloud-devops`: not yet.** Three
  categories never hit the cap, so build #42 and its siblings in os-systems first. A domain there would be structure
  whose upkeep outruns its benefit.
- With 8+ domains a cap of 3 almost never binds; consider `MAX_PER_DOMAIN = 2`. Your call.

**Bug found on the way:** `scripts/bank/build.py:46` hardcodes `DOMAINS` without `everyday-computing`, so
`bank:build new … --domain everyday-computing` is refused, and so would any new domain be. It should read the list
from `src/data/bank-format.ts`. Say the word and I'll fix it with a regression test.

---

## D. Calendar additions (if the categories are ticked)

| when | pin | category |
|---|---|---|
| 01-28 | Data Privacy Day | data-breach |
| 02-15 | ENIAC unveiled | computer-pre-1960 |
| 03-14 | Pi Day (shared) | calculator |
| 03-31 | World Backup Day | **backup-tool, replacing the retired erasure-code** |
| 04-01 | April Fools | april-fools-rfc (if ticked from B) |
| 04-03 | first handheld mobile call | mobile-network-standard / pre-iphone-phone |
| 04-07 | Heartbleed / System/360 | named-vulnerability |
| 05-11 | Deep Blue beats Kasparov | chess-engine |
| 05-23 | Java's debut | java-exception |
| 06-26 | first UPC scan | barcode-symbology |
| 11-20 | Windows 1.0 / Mandelbrot's birthday | windows-accessory / fractal |
| 11-30 | Computer Security Day | antivirus or hacker-group |
| 12-26 | Conway's birthday | game-of-life-pattern |

---

## E. Rejected before (don't re-propose)

From the 2026-11-29 sheet (archived at `/tmp/nullion-review/categories-2026-11-29.md`) and the triage cuts:

- **HTML element**: "Too obscure for the head."
- **Programmer folklore/jargon**: "definitions are hard."
- **Word processor, image editor**: "Too little of a tail, not rewarding enough." **Pointing device**: "Not
  rewarding enough."
- **Cryptocurrency**: "fluctuates too much and meme coin drops etc. are hard to keep up with."
- **Famous video game glitch**: "'Famous' and 'rare' are somewhat contradictory."
- **Language named after a woman**: "small set."
- Kept as conditions on built ones: emulator ("define sources well and upfront … have a criterion"); Windows version
  (state up front whether canary and debug builds count).
- Triage cuts: ioctl, NVMe, Mach-O, TLS extension, DHCP option, BGP attribute, EAP method, TPM2, UEFI protocol, Windows
  kernel object type, KDF, logic gate, public-key encryption scheme, mesh simplification, query-optimization technique,
  interconnect topology, vim plugin.
