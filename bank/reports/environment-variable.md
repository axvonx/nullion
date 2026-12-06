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

## Pipeline report

Generated 2026-12-05 19:56 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

**INCOMPLETE RUN: stage recall failed: GATE FAILED: head recall: head 10/24 well-known probe answers playable (42%, bar 80% for claude-sonnet-5-5); all depths 26/137 (19%); 110 Inbox-only, 1 added to the Inbox; misses: EDITOR, PWD, OLDPWD, IFS, VISUAL, PAGER, SHLVL, CDPATH, MANPATH, PROMPT_COMMAND, PS2, HISTSIZE ... (design/recall/enviro**

Needs a human look:
- scripts/bank/plans/environment-variable.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (MAIL; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 15, pass B kept 21 of 3678 harvested lines |
| obvious coverage | PASS | 7/7 obvious answers accepted |
| head recall | FAIL | head 10/24 well-known probe answers playable (42%, bar 80% for claude-sonnet-5-5); all depths 26/137 (19%); 110 Inbox-only, 1 added to the Inbox; misses: EDITOR, PWD, OLDPWD, IFS, VISUAL, PAGER, SHLVL, CDPATH, MANPATH, PROMPT_COMMAND, PS2, HISTSIZE ... (design/recall/environment-variable-probe.md): below 80%; promote the Inbox lines into tiers (or fix the plan's sources), then rerun with --from recall |
| answer count | WARN | 31 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip and 0 to 2 Works on my machine: choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 5 | 5 |
| Race condition | 7 | 7 |
| Heisenbug | 6 | 6 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 111.

Source gaps (report only, adopting a source is the owner's call): 111 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/environment-variable.md).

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
| aliases | done | 9 |
| recall | failed | 21 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |
