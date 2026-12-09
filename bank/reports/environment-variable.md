# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: environment variable, environment.

## environment-variable

21 candidates; 16 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| TERM | 2 | 332 | 8945 | 1.00 | off-by-one | counts | off-by-one | — |
| MAIL | 3 | 41 | 36 | 1.00 | bitflip | pin | race | — |
| HOME | 1 | 1231 | 1247 | 0.93 | off-by-one | counts | off-by-one | — |
| TEMP | 2 | 10 | 8 | 0.70 | npe | counts | npe | — |
| USERNAME | 0 | 0 | 7 | 0.23 | npe | judge | npe | — |
| USERPROFILE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PS1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| COMPUTERNAME ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| USERDOMAIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LD_LIBRARY_PATH ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| XDG_RUNTIME_DIR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XDG_CONFIG_HOME ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XDG_CACHE_HOME ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XDG_DATA_HOME ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| XDG_STATE_HOME ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PATHEXT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LOGONSERVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_MOD_PATH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_HDR_PATH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_PATH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSTEMD_UNIT_PATH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## environment-variable
_Name an environment variable_

Works on my machine:
- [ ] PS1
- [ ] TEMP
- [ ] COMPUTERNAME
- [ ] PATHEXT
- [ ] LOGONSERVER
- [ ] MAIL
- [ ] INSTALL_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_HDR_PATH
- [ ] LD_LIBRARY_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] XDG_CONFIG_HOME
- [ ] other: 

Bit Flip:
- [ ] MAIL
- [ ] USERDOMAIN
- [ ] PS1
- [ ] LOGONSERVER
- [ ] INSTALL_HDR_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_PATH
- [ ] XDG_STATE_HOME
- [ ] XDG_DATA_HOME
- [ ] XDG_CACHE_HOME
- [ ] SYSTEMD_UNIT_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 31 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 26 |
| aliases | done | 9 |
| recall | failed | 174 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## environment-variable
_Name an environment variable_

Works on my machine:
- [ ] PS1
- [ ] TEMP
- [ ] COMPUTERNAME
- [ ] PATHEXT
- [ ] LOGONSERVER
- [ ] MAIL
- [ ] INSTALL_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_HDR_PATH
- [ ] LD_LIBRARY_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] XDG_CONFIG_HOME
- [ ] other: 

Bit Flip:
- [ ] MAIL
- [ ] USERDOMAIN
- [ ] PS1
- [ ] LOGONSERVER
- [ ] INSTALL_HDR_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_PATH
- [ ] XDG_STATE_HOME
- [ ] XDG_DATA_HOME
- [ ] XDG_CACHE_HOME
- [ ] SYSTEMD_UNIT_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 31 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 26 |
| aliases | done | 9 |
| recall | failed | 21 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Re-source report

2026-12-06 23:50 UTC, scripts/bank/resource.py (pipeline v1, 89501fba). Everything added is `(auto)`: skim it, flagged lines first.

- Answers: 31 -> 31 (0 added). Scope: existing.
- Head recall (probe of 64): 19 -> 19 playable. Still missed (no source names them; add by hand if they belong): EDITOR, PWD, IFS, OLDPWD, CDPATH, PS4, LC_ALL, LC_CTYPE, LANGUAGE, TZDIR, NLSPATH, LOCPATH, LC_NUMERIC, LD_PRELOAD, DYLD_LIBRARY_PATH, LD_DEBUG, DYLD_INSERT_LIBRARIES, MALLOC_ARENA_MAX, MALLOC_CHECK_, LD_BIND_NOW, GLIBC_TUNABLES, LD_AUDIT, CC, CFLAGS, LDFLAGS, CPATH, SOURCE_DATE_EPOCH, PKG_CONFIG_PATH, PYTHONPATH, CLASSPATH, GOPATH, PYTHONHOME, CARGO_HOME, JAVA_TOOL_OPTIONS, RUBYLIB, DISPLAY, TMPDIR, SSH_AUTH_SOCK, LOGNAME, XAUTHORITY, DBUS_SESSION_BUS_ADDRESS, WAYLAND_DISPLAY, %APPDATA%, %COMSPEC%, %SYSTEMDRIVE%.
- Precision on added answers: nothing added: no proposed source verified (the source-gap report lists what was proposed).
- Sources added to the plan: none.
- Cost: 1 calls, 6,227 tokens in, 15,224 out; 56 s wall (memory 55s).

### Added, by tier

## environment-variable
_Name an environment variable_

Works on my machine:
- [ ] PS1
- [ ] TEMP
- [ ] COMPUTERNAME
- [ ] PATHEXT
- [ ] LOGONSERVER
- [ ] MAIL
- [ ] INSTALL_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_HDR_PATH
- [ ] LD_LIBRARY_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] XDG_CONFIG_HOME
- [ ] other: 

Bit Flip:
- [ ] MAIL
- [ ] USERDOMAIN
- [ ] PS1
- [ ] LOGONSERVER
- [ ] INSTALL_HDR_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_PATH
- [ ] XDG_STATE_HOME
- [ ] XDG_DATA_HOME
- [ ] XDG_CACHE_HOME
- [ ] SYSTEMD_UNIT_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 31 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 26 |
| aliases | done | 9 |
| recall | failed | 136 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## environment-variable
_Name an environment variable_

Works on my machine:
- [ ] PS1
- [ ] TEMP
- [ ] COMPUTERNAME
- [ ] PATHEXT
- [ ] LOGONSERVER
- [ ] MAIL
- [ ] INSTALL_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_HDR_PATH
- [ ] LD_LIBRARY_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] XDG_CONFIG_HOME
- [ ] other: 

Bit Flip:
- [ ] MAIL
- [ ] USERDOMAIN
- [ ] PS1
- [ ] LOGONSERVER
- [ ] INSTALL_HDR_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_PATH
- [ ] XDG_STATE_HOME
- [ ] XDG_DATA_HOME
- [ ] XDG_CACHE_HOME
- [ ] SYSTEMD_UNIT_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 31 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 26 |
| aliases | done | 9 |
| recall | failed | 30 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 02:21 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (136): EDITOR, PWD, OLDPWD, IFS, VISUAL, PAGER, SHLVL, CDPATH, MANPATH, PROMPT_COMMAND, PS2, HISTSIZE, MAILCHECK, COLUMNS, LC_ALL, LC_CTYPE, LC_MESSAGES, LC_COLLATE, LC_TIME, LC_NUMERIC, LC_MONETARY, TZDIR, NLSPATH, LANGUAGE, LOCPATH, LC_PAPER, LC_MEASUREMENT, LD_PRELOAD, DYLD_LIBRARY_PATH, MALLOC_ARENA_MAX, LD_DEBUG, DYLD_INSERT_LIBRARIES, MALLOC_CHECK_, LD_BIND_NOW, LD_AUDIT, MALLOC_PERTURB_, MALLOC_TRIM_THRESHOLD_, MALLOC_MMAP_THRESHOLD_, LD_TRACE_LOADED_OBJECTS, GLIBC_TUNABLES, DYLD_FRAMEWORK_PATH, DYLD_FALLBACK_LIBRARY_PATH, CC, CFLAGS, LDFLAGS, MAKEFLAGS, PKG_CONFIG_PATH, CPPFLAGS, CXXFLAGS, CPATH, SOURCE_DATE_EPOCH, C_INCLUDE_PATH, CPLUS_INCLUDE_PATH, GCC_COLORS, MAKELEVEL, MFLAGS, COMPILER_PATH, GCC_EXEC_PREFIX, LD_RUN_PATH, SDKROOT, MACOSX_DEPLOYMENT_TARGET, PYTHONPATH, CLASSPATH, GOPATH, VIRTUAL_ENV, PYTHONHOME, PYTHONUNBUFFERED, PYTHONDONTWRITEBYTECODE, PYTHONSTARTUP, PYTHONHASHSEED, PYTHONIOENCODING, GOROOT, GOOS, GOARCH, GOFLAGS, GOMAXPROCS, JAVA_TOOL_OPTIONS, NODE_OPTIONS, CARGO_HOME, RUSTFLAGS, RUST_BACKTRACE, DISPLAY, TMPDIR, LOGNAME, SSH_AUTH_SOCK, XDG_DATA_DIRS, XDG_CONFIG_DIRS, XDG_SESSION_TYPE, XDG_CURRENT_DESKTOP, WAYLAND_DISPLAY, XAUTHORITY, DBUS_SESSION_BUS_ADDRESS, SSH_CONNECTION, SSH_TTY, NOTIFY_SOCKET, LISTEN_FDS, %APPDATA%, %COMSPEC%, %LOCALAPPDATA%, %PROGRAMFILES%, %PROGRAMDATA%, %HOMEDRIVE%, %HOMEPATH%, %SystemDrive%, %NUMBER_OF_PROCESSORS%, %PROCESSOR_ARCHITECTURE%, %ALLUSERSPROFILE%, %PUBLIC%, %SESSIONNAME%, %PSModulePath%, MAILPATH, PS4, BASH_ENV, TERMINFO, LC_IDENTIFICATION, GODEBUG, SSH_ORIGINAL_COMMAND, %ProgramW6432%, %DIRCMD%, %PROCESSOR_ARCHITEW6432%, BEGINLIBPATH, ENDLIBPATH, ERRORLEVEL, LIBPATH, OS, PROMPT, WINDIR, ARFLAGS, DATEMSK, ENV, EXINIT, FCEDIT, FFLAGS, HISTFILE, TMP, BROWSER.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/environment-variable.md: 1.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 15:07 UTC (Sonnet; precision check 8/9; flagged (stayed in the Inbox): %CommonProgramW6432% (Variant of the CommonProgramFiles family only in the 64-bit sense, but it is a distinct documented Windows variable, so it is a separate entry.))

- Accepted into their suggested tiers as (auto), no source names them (8): SWITCHAR, ALLUSERSAPPDATA, LC_IDENTIFICATION, ENDLIBPATH, %CommonProgramFiles%, DEFAULTUSERPROFILE, HOSTNAME, LESS.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/environment-variable.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

## environment-variable
_Name an environment variable_

Works on my machine:
- [ ] PS1
- [ ] TEMP
- [ ] COMPUTERNAME
- [ ] PATHEXT
- [ ] LOGONSERVER
- [ ] MAIL
- [ ] INSTALL_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_HDR_PATH
- [ ] LD_LIBRARY_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] XDG_CONFIG_HOME
- [ ] other: 

Bit Flip:
- [ ] MAIL
- [ ] USERDOMAIN
- [ ] PS1
- [ ] LOGONSERVER
- [ ] INSTALL_HDR_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_PATH
- [ ] XDG_STATE_HOME
- [ ] XDG_DATA_HOME
- [ ] XDG_CACHE_HOME
- [ ] SYSTEMD_UNIT_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 31 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 26 |
| aliases | done | 43 |
| recall | done | 30 |
| links | done | 0 |
| precision | done | 44 |
| search | done | 1 |
| report | running |  |

## Precision sample

20/20 sampled answers are members (100%); 13/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-07 05:08 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/environment-variable.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (MAIL; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 15, pass B kept 21 of 3678 harvested lines |
| obvious coverage | PASS | 7/7 obvious answers accepted |
| head recall | PASS | head 22/22 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 112/113 (99%); 1 Inbox-only, 0 added to the Inbox; misses: LC_IDENTIFICATION (design/recall/environment-variable-probe.md) |
| link coverage | WARN | 2/164 answers have an article (0 found now) (1%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 13/20 with acceptable tier |
| answer count | PASS | 164 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 6 | 6 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 35 | 35 |
| Memory leak | 33 | 33 |
| Race condition | 36 | 36 |
| Heisenbug | 53 | 53 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 6.

Source gaps (report only, adopting a source is the owner's call): 1 listed answers the bank lacks; 14 proposed sources exist (design/source-audit/environment-variable.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: MAIL**: oddity: POSIX sh and bash poll the file named in MAIL (every 60 seconds by default in bash via MAILCHECK) and announce new mail at the prompt, a time-sharing-era feature still in modern shells.
- **Works on my machine: none**: Every proposed name is either a plain textbook variable that ordinary tech-literate players type sincerely (PS1, TEMP, PATHEXT, LD_LIBRARY_PATH, XDG_CONFIG_HOME) or an obscure one with no in-joke reputation (LOGONSERVER, INSTALL_MOD_PATH), so none passes all three tests.

Contenders:

- Bit Flip: PATHEXT: oddity: Windows' default PATHEXT lists .COM before .EXE, so when foo.com and foo.exe sit in the same directory, typing 'foo' runs the .COM file, a DOS-era precedence that is still in force.
- Bit Flip: XDG_STATE_HOME: first: XDG_STATE_HOME was added in version 0.8 of the XDG Base Directory Specification (2021), the first new base directory in that spec in over a decade.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## environment-variable
_Name an environment variable_

Works on my machine:
- [ ] PS1
- [ ] TEMP
- [ ] COMPUTERNAME
- [ ] PATHEXT
- [ ] LOGONSERVER
- [ ] MAIL
- [ ] INSTALL_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_HDR_PATH
- [ ] LD_LIBRARY_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] XDG_CONFIG_HOME
- [ ] other: 

Bit Flip:
- [ ] MAIL
- [ ] USERDOMAIN
- [ ] PS1
- [ ] LOGONSERVER
- [ ] INSTALL_HDR_PATH
- [ ] INSTALL_MOD_PATH
- [ ] INSTALL_PATH
- [ ] XDG_STATE_HOME
- [ ] XDG_DATA_HOME
- [ ] XDG_CACHE_HOME
- [ ] SYSTEMD_UNIT_PATH
- [ ] XDG_RUNTIME_DIR
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 24 |
| harvest | done | 31 |
| filter | done | 16 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 26 |
| aliases | done | 43 |
| recall | done | 30 |
| links | done | 0 |
| precision | done | 20 |
| search | done | 4 |
| report | running |  |
