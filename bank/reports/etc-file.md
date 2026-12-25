# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: /etc, etc directory, configuration file.

## etc-file

58 candidates; 36 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| networks ⚠ counts said off-by-one | 95 | 20 | 4540 | 1.00 | heisenbug | judge (override) | heisenbug | — |
| security ⚠ counts said off-by-one | 25 | 12 | 984 | 0.97 | race | judge (override) | race | — |
| services ⚠ counts said off-by-one | 10 | 4 | 920 | 0.92 | leak | judge (override) | leak | — |
| daily ⚠ counts said npe | 1 | 2 | 246 | 0.63 | race | judge (override) | race | — |
| group ⚠ counts said leak | 23 | 0 | 737 | 0.55 | off-by-one | judge (override) | off-by-one | — |
| protocols | 32 | 0 | 504 | 0.55 | leak | counts | leak | — |
| hosts ⚠ counts said leak | 47 | 0 | 149 | 0.49 | off-by-one | judge (override) | off-by-one | — |
| profile | 11 | 0 | 261 | 0.46 | leak | counts | leak | — |
| remote ⚠ counts said leak | 11 | 0 | 257 | 0.45 | heisenbug | judge (override) | heisenbug | — |
| defaults | 46 | 0 | 62 | 0.44 | leak | counts | race | — |
| bluetooth | 6 | 0 | 34 | 0.31 | race | counts | race | — |
| rc | 15 | 0 | 11 | 0.29 | race | counts | race | — |
| phones | 0 | 0 | 136 | 0.29 | bitflip | pin | heisenbug | — |
| shells ⚠ counts said race | 7 | 0 | 20 | 0.29 | npe | judge (override) | npe | — |
| monthly | 0 | 0 | 21 | 0.18 | heisenbug | counts | race | — |
| rpc | 4 | 0 | 4 | 0.18 | race | judge | race | — |
| aliases | 3 | 0 | 4 | 0.17 | leak | judge | leak | — |
| ssh | 2 | 0 | 4 | 0.15 | leak | judge | leak | — |
| weekly | 0 | 0 | 12 | 0.15 | heisenbug | counts | race | — |
| fstab ⚠ counts said heisenbug | 17 | 0 | 0 | 0.15 | off-by-one | judge (override) | off-by-one | — |
| rc.d | 9 | 0 | 0 | 0.12 | race | judge | race | — |
| moduli | 0 | 0 | 6 | 0.11 | race | judge | race | — |
| passwd | 7 | 0 | 0 | 0.11 | off-by-one | judge | off-by-one | — |
| syslog.conf | 6 | 0 | 0 | 0.10 | leak | judge | leak | — |
| sysctl.conf | 6 | 0 | 0 | 0.10 | leak | judge | leak | — |
| iscsi | 6 | 0 | 0 | 0.10 | heisenbug | judge | heisenbug | — |
| ttys | 2 | 0 | 0 | 0.06 | race | judge | race | — |
| resolv.conf | 1 | 0 | 0 | 0.04 | npe | judge | npe | — |
| skel | 1 | 0 | 0 | 0.04 | leak | judge | leak | — |
| netconfig | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| auto_master | 1 | 0 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| mtab ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| motd ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| crontab ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nsswitch.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pam.d ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gettytab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ftpusers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| disktab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bootptab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| printcap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| changelist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| netstart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| newsyslog.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| inetd.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pf.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| namedb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mtree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| powerd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ftpchroot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| minfree ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ntpd.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| named.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| man.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| login.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mailer.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| wscons.conf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shrc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): hosts (counts said leak, now off-by-one), fstab (counts said heisenbug, now off-by-one), group (counts said leak, now off-by-one), shells (counts said race, now npe), services (counts said off-by-one, now leak), remote (counts said leak, now heisenbug), networks (counts said off-by-one, now heisenbug), daily (counts said npe, now race), security (counts said off-by-one, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## etc-file
_Name a file in /etc_

Works on my machine:
- [ ] mtab
- [ ] motd
- [ ] services
- [ ] protocols
- [ ] skel
- [ ] rc.d
- [ ] other: 

Bit Flip:
- [ ] moduli
- [ ] disktab
- [ ] phones
- [ ] bootptab
- [ ] ftpchroot
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 32 |
| harvest | done | 17 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 43 |
| aliases | done | 11 |
| recall | failed | 123 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: udev (Udev is a device manager daemon; its config is /etc/udev directory, but the answer names the program, and the evidence is the Wikipedia article about the daemon.).

## etc-file
_Name a file in /etc_

Works on my machine:
- [ ] mtab
- [ ] motd
- [ ] services
- [ ] protocols
- [ ] skel
- [ ] rc.d
- [ ] other: 

Bit Flip:
- [ ] moduli
- [ ] disktab
- [ ] phones
- [ ] bootptab
- [ ] ftpchroot
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 32 |
| harvest | done | 17 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 43 |
| aliases | done | 11 |
| recall | done | 24 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 6 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:53 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): zprofile (/etc/zprofile exists on some systems, but it's commonly /etc/zsh/zprofile on Debian; Arch and macOS ship /etc/zprofile top-level. Unsure of base-system status; not recorded in any source, so rejected.))

- Accepted into their suggested tiers as (auto), no source names them (71): mailer.conf, gshadow, login.defs, securetty, master.passwd, subuid, subgid, hosts.allow, hosts.deny, ethers, host.conf, netgroup, hosts.equiv, mygate, crypttab, rc.local, ld.so.conf, modules, rc.conf, mke2fs.conf, filesystems, ld.so.cache, rc.subr, modprobe.d, machine-id, timezone, locale.conf, environment, lsb-release, issue.net, vconsole.conf, adjtime, locale.gen, papersize, debian_version, redhat-release, bash.bashrc, zshrc, zshenv, csh.login, csh.cshrc, bash_completion, dircolors, manpath.config, bash.bash_logout, anacrontab, rsyslog.conf, logrotate.conf, periodic.conf, cron.allow, cron.deny, at.deny, at.allow, logrotate.d, rsyslog.d, cron.d, sudoers.d, profile.d, default, cron.daily, apparmor.d, tmpfiles.d, ld.so.conf.d, polkit-1, binfmt.d, crypto-policies, cron.hourly, cron.weekly, cron.monthly, sysctl.d, modules-load.d.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/etc-file.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:58 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 9/10; flagged (rejected): afpovertcp (The Apple listing is cited, but the file I know is /etc/afpovertcp.cfg, so this is a truncated name.))

- Accepted into their suggested tiers as (auto), no source names them (85): login.access, mnttab, zprofile, doas.conf, SuSE-release, adduser.conf, alpine-release, alternatives, apk, apt, arch-release, asl.conf, auto_home, autofs.conf, bashrc_Apple_Terminal, ca-certificates.conf, centos-release, debconf.conf, defaultrouter, deluser.conf, devd.conf, devfs.conf, dnf, dpkg, driver_aliases, dumpadm.conf, env.d, fedora-release, freebsd-update.conf, gai.conf, gentoo-release, jail.conf, kcpassword, launchd.conf, ld.so.preload, lvmtab, mac.conf, machine-info, mailname, makepkg.conf, manpaths, manpaths.d, minor_perm, mkinitcpio.conf, name_to_major, nodename, nologin, nsmb.conf, objrepos, pacman.conf, pacman.d, path_to_inst, paths, paths.d, portage, portsnap.conf, qconfig, rc.tcpip, regdomain.xml, request-key.conf, slackware-version, src.conf, swapspaces, synthetic.conf, sysconfig, sysconfigtab, system, system-release, system-release-cpe, sysusers.d, update-motd.d, user_attr, yum.conf, yum.repos.d, zshrc_Apple_Terminal, acct, devfs.rules, fbtab, hesiod.conf, hosts.lpd, libmap.conf, make.conf, pf.os, rctl.conf, resolver.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/etc-file.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:14 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): modprobe.conf.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/etc-file.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Pipeline report

Generated 2026-12-25 10:30 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `approved`: approval is the owner's call.

**INCOMPLETE RUN: stage aliases failed: /opt/homebrew/opt/python@3.15/bin/python3.15 timed out after 3600s**

Needs a human look:
- scripts/bank/plans/etc-file.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip is TRICKY: The current pick 'moduli' fails the notable half. 'phones' and 'ftpusers' both rest on a modest oddity rather than a famous tale. The owner must decide whether a relic or an inverted-name quirk is story enough, or keep looking.
- Bit Flip / Works on my machine are PRELIMINARY (phones; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 56, pass B kept 53 of 836 harvested lines |
| obvious coverage | PASS | 19/19 obvious answers accepted |
| head recall | PASS | head 15/18 well-known probe answers playable (83%, bar 80% for claude-sonnet-5-5); all depths 40/114 (35%); 73 Inbox-only, 1 added to the Inbox; misses: gshadow, login.defs, securetty, master.passwd, subuid, subgid, login.access, hosts.allow, hosts.deny, ethers, host.conf, netgroup ... (design/recall/etc-file-probe.md) |
| link coverage | WARN | 12/142 answers have an article (0 found now) (8%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 227 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 44 | 44 |
| Memory leak | 41 | 41 |
| Race condition | 46 | 46 |
| Heisenbug | 92 | 92 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

Source gaps (report only, adopting a source is the owner's call): 74 listed answers the bank lacks; 21 proposed sources exist (design/source-audit/etc-file.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: phones**: oddity: BSD systems still ship /etc/phones, a directory of phone numbers that tip(1) and cu(1) use to dial remote systems by modem, alongside /etc/remote.
- **Works on my machine: none**: Every plausible pick (mtab, motd, services, protocols, skel, rc.d) is a textbook /etc file that tech-literate players type sincerely, and none has a joke or insider reputation of its own.

Contenders:

- Bit Flip: ftpusers: oddity: Despite its name, /etc/ftpusers lists the users who are denied FTP access; root is conventionally listed so it cannot log in over FTP.
- Bit Flip: moduli: other: On OpenBSD, /etc/moduli holds the Diffie-Hellman primes used by sshd's group-exchange key exchange.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## etc-file
_Name a file in /etc_

Works on my machine:
- [ ] mtab
- [ ] motd
- [ ] services
- [ ] protocols
- [ ] skel
- [ ] rc.d
- [ ] other: 

Bit Flip:
- [ ] moduli
- [ ] disktab
- [ ] phones
- [ ] bootptab
- [ ] ftpchroot
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 32 |
| harvest | done | 17 |
| filter | done | 24 |
| compare | done | 0 |
| escalate | done | 10 |
| merge | done | 43 |
| aliases | failed | 9111 |
| recall | done | 24 |
| links | pending |  |
| precision | done | 9 |
| search | pending |  |
| report | done | 0 |
