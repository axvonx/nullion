# Scope: Name a Unix shell
id: unix-shell · by: claude (draft: the owner may veto any line)

A program that reads and runs commands for people and scripts on any Unix-like system, current or historical: the Bourne, C, Korn and rc families, modern interactive shells, and small shells built for embedded systems. A name counts when people say it as the shell, by its program name or its project name.

## Sub-kinds
- Bourne family: sh, bash, dash (Debian's /bin/sh), ash and BusyBox ash, yash, posh (Debian Policy shell)
- C family: csh, tcsh
- Korn family: ksh88, ksh93, mksh, pdksh, oksh
- Modern interactive: fish, zsh, elvish, nushell (nu), xonsh (Python-based), osh and ysh from Oil
- Plan 9 and rc family: rc, es
- Historical Unix: Thompson shell (sh v1), Mashey shell (PWB), Bourne's original sh
- Embedded and minimal: hush (BusyBox), ash, dash
- Shells built on another language: scsh (Scheme shell), xonsh

## In
- Any Unix-like system, current or historical: Linux, macOS, the BSDs, illumos, AIX and Plan 9 all count.
- A shell by its program name or its project name ("ksh", "Korn shell", "Almquist shell").
- Shell variants and forks with their own name (mksh, oksh, pdksh, dash, yash).

## Out
- Terminal emulators: xterm, iTerm2, Terminal.app, GNOME Terminal, Alacritty.
- Language REPLs and interpreters: python, node, irb, ghci.
- Multiplexers and prompt or plugin frameworks: tmux, screen, oh-my-zsh, prezto, starship.
- Windows command interpreters: cmd.exe, PowerShell.
- Shell builtins, syntax and config files: cd, `set`, heredocs, .bashrc, /etc/shells.
- Login programs and roles: login, getty, rbash (a restricted mode, not a separate shell), "login shell".
- BusyBox itself, which is one multi-call binary. Its ash applet counts as ash.
- Paths and instances: /bin/sh, /usr/local/bin/bash.

## Examples
- off-by-one: bash, sh, zsh, fish, csh
- npe: ksh, tcsh, dash, ash, rc
- leak: es, elvish, nushell, xonsh, scsh
- race: pdksh, oksh, yash, osh, posh
- heisenbug: Thompson shell, Mashey shell, hush, ksh93
