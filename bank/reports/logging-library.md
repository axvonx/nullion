# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: logging, logger.

## logging-library

25 candidates; 19 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| log4j | 0 | 1 | 4 | 0.80 | off-by-one | judge | off-by-one | — |
| Apache Commons Logging | 0 | 7 | 12 | 0.80 | womm | pin | race | — |
| Logbook | 0 | 0 | 2 | 0.40 | womm | pin | race | — |
| rlog | 0 | 1 | 0 | 0.40 | heisenbug | judge | heisenbug | — |
| SLF4J ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| log4cplus ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| log4cxx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| log4shib ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Avalon LogKit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| JBoss LogManager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Monolog ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Log::Log4perl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| log4cpp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Log::Dispatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Log::Any ⚠ no evidence | 1 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Log::LogLite ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PEAR Log | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Horde_Log ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| spdlog ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Twiggy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vanessa_logger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| liblogging ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| osgi-service-log ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| console_bridge | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Python logging module ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## logging-library
_Name a logging library_

Works on my machine:
- [ ] SLF4J
- [ ] log4cxx
- [ ] JBoss LogManager
- [ ] log4shib
- [ ] liblogging
- [ ] avalon-logkit
- [ ] PEAR Log
- [ ] Horde_Log
- [ ] Log::LogLite
- [ ] log4cpp
- [ ] Log::Any
- [ ] Logbook
- [ ] Apache Commons Logging
- [ ] Twiggy
- [ ] other: 

Bit Flip:
- [ ] Avalon LogKit
- [ ] log4shib
- [ ] log4cplus
- [ ] osgi-service-log
- [ ] jboss-logmanager
- [ ] log4cxx
- [ ] Log::Dispatch
- [ ] log4cpp
- [ ] Log::Any
- [ ] Log::LogLite
- [ ] console_bridge
- [ ] Horde_Log
- [ ] vanessa_logger
- [ ] rlog
- [ ] Twiggy
- [ ] Vanessa logger
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 4 |
| filter | done | 71 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 9 |
| obvious | done | 16 |
| recall | failed | 74 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: vanessa_logger (Not confident this crate or package exists under this name. Strict rule: unsure means false.).

## Pipeline report

Generated 2026-11-29 02:50 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/logging-library.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (console_bridge; Apache Commons Logging, PEAR Log, Logbook): the owner vets them
- scripts/bank/obvious-draft/logging-library.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 23, pass B kept 27 of 3455 harvested lines |
| obvious coverage | PASS | 10/10 obvious answers accepted |
| head recall | PASS | 59/60 real probe answers playable (98%); 0 Inbox-only, 1 added to the Inbox; misses: python-json-logger (design/recall/logging-library-probe.md) |
| duplicates | WARN | 2 likely duplicate pairs: 'log4js' duplicates 'log4j'; 'log4rs' duplicates 'Log4r' |
| link coverage | PASS | 46/72 answers have a verified link (64%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 72 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 7 | 7 |
| Memory leak | 12 | 12 |
| Race condition | 19 | 19 |
| Heisenbug | 26 | 26 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## logging-library
_Name a logging library_

Works on my machine:
- [ ] SLF4J
- [ ] log4cxx
- [ ] JBoss LogManager
- [ ] log4shib
- [ ] liblogging
- [ ] avalon-logkit
- [ ] PEAR Log
- [ ] Horde_Log
- [ ] Log::LogLite
- [ ] log4cpp
- [ ] Log::Any
- [ ] Logbook
- [ ] Apache Commons Logging
- [ ] Twiggy
- [ ] other: 

Bit Flip:
- [ ] Avalon LogKit
- [ ] log4shib
- [ ] log4cplus
- [ ] osgi-service-log
- [ ] jboss-logmanager
- [ ] log4cxx
- [ ] Log::Dispatch
- [ ] log4cpp
- [ ] Log::Any
- [ ] Log::LogLite
- [ ] console_bridge
- [ ] Horde_Log
- [ ] vanessa_logger
- [ ] rlog
- [ ] Twiggy
- [ ] Vanessa logger
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 21 |
| harvest | done | 4 |
| filter | done | 71 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 9 |
| obvious | done | 16 |
| recall | done | 13 |
| dupes | done | 0 |
| links | done | 31 |
| precision | done | 24 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:13 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/logging-library.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:12 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): reload4j.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/logging-library.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:24 UTC (Sonnet; precision check 8/10, second sample 1/1; flagged (stayed in the Inbox): debug (Bare 'debug' is a log level / generic word; the npm 'debug' library exists but the name is a common English word and too generic, and the evidence lines are for the level/debug logging concept.); tint (Listed on awesome-go logging, but 'tint' (lmittmann/tint) is a slog handler that colors output, not a logging library itself, and the name is a common English word, too generic.))

- Accepted into their suggested tiers as (auto), no source names them (9): python-json-logger, Logfire, CocoaLumberjack, glg, go-log, log15, Signale, XCGLogger, Yell.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/logging-library.md: 1.
- Left for you in the Inbox: 9 (9 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:27 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Loggifier, caarlos0/log, kotlin-logging, SwiftyBeaver, swift-log, EasyLogger, charmbracelet/log, phuslu/log, zkits-logger.
- Folded into an existing answer as an alias (1): Apache Log4j 2 -> log4j.
- Rejected to design/inbox-rejected/logging-library.md: 12.
- Left for you in the Inbox: 17 (17 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 02:15 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 2/7; flagged (stayed in the Inbox): slog-zerolog (A slog handler that sends records to zerolog, a binding between two existing libraries and not a separate logging library.); slog-logrus (A slog-to-logrus adapter or bridge, a plain binding between two libraries rather than a named logging library of its own.); slog-multi (A slog handler-composition helper (fanout, routing), not a logging library in its own right; it is a utility around slog.); slog-zap (A slog handler that sends records to zap, a binding between two existing libraries and not a separate logging library.); Pulse (kean/Pulse is a Swift network/log inspection and viewing tool, not a leveled logging library; the alias is a URL, and the evidence is a topic page rather than a logging library list.))

- Accepted into their suggested tiers as (auto), no source names them (2): Perf4J, tint.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/logging-library.md: 10.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:38 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (17): Abseil Logging, Common.Logging, Elixir Logger, JBoss Logging, Katip, Log4s, Nim logging, OCaml Logs, System.Logger, Timbre, ZLogger, apex/log, hslogger, morgan, picologging, simplelog, tools.logging.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/logging-library.md: 0.
- Left for you in the Inbox: 6 (5 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 19:13 UTC (Sonnet; its 9 unsure to Opus, which answered 9; precision check 9/10; flagged (stayed in the Inbox): Napier (I am not sure a logging library called Napier exists. The AAkira/Napier project is an Kotlin Multiplatform logger, but the evidence is memory-only, and the Wikipedia page is only a disambiguation of namesakes. Unsure it is real, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (47): ELMAH, KLogger, Kermit, LibLog, Logary, Logging Application Block, Lograge, Logs, MinLog, NSLogger, Pantheios, Willow, binlog, bole, co-log, defmt, fast-logger, fmtlog, go-logging, js-logger, log.c, log4cats, log4php, logxi, npmlog, onelog, pretty_env_logger, reckless, roarr, simple_logger, spdlog-rs, alterable_logger, Android Log, call_logger, clang_log, context-logger, db_logger, ftail, log-to-defmt, Logforth, slog-stdlog, std-logger, stderrlog, structured-logger, systemd-journal-logger, win_dbg_logger, micrologger.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/logging-library.md: 6.
- Left for you in the Inbox: 7 (6 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:21 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/logging-library.md: 6.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
