var e=`# Name a Unix shell
id: unix-shell · domain: os-systems · status: approved
> Any named command interpreter that runs scripts or interactive sessions on a Unix-like system, including historic and niche shells.

## Off-by-one
- bash | Bourne Again shell | GNU bash | Born Again Shell | GNU Bourne-Again SHell | GNU Born-Again Shell (auto)
- sh | Bourne shell | Bourne | POSIX sh | jsh (auto)

## Works on my machine
- seashell
  note: hold it to your ear and you can hear $PATH.

## Null pointer exception
- dash | Debian Almquist shell | Debian shell (auto)
- ash | Almquist shell | Almquist | busybox ash | busybox sh | A Shell (auto)
- ksh | Korn shell | Korn | KornShell (ksh) | kornshell .com (auto)
- zsh | Z shell (auto)
- fish | fish shell | Friendly Interactive Shell (auto)
- csh | 44bsd-csh | C shell (auto)
- nushell | Nu (auto)
- PowerShell | PowerShell on Linux | pwsh | PowerShell Core | MSH | Monad shell | Microsoft PowerShell (auto)
- xs (auto)

## Memory leak
- elvish | elvish shell (auto)
- tcsh | TENEX C shell | Tenex csh (auto)
- xonsh | xonsh shell (auto)
- hotwire | Hotwire shell (auto)
- rc | Plan 9 rc | Plan 9 shell | rc shell (auto)
- Eshell | Emacs shell eshell (auto)

## Race condition
- mksh | MirBSD Korn shell | MirOS Korn shell | MirBSD ksh | MirOS ksh (auto)
- oksh | OpenBSD Korn shell | OpenBSD ksh (auto)
- yash | yet another shell (auto)
- murex (auto)
- brush (auto)
- Closh (auto)
- execline (auto)
- Qshell | ISeries QSHELL | Qshell Scripting Language for IBM i (auto)
- Cicada (auto)
- Oh | https://github.com/michaelmacinnis/oh (auto)

## Heisenbug
- ksh93 | ast-ksh | Korn shell 93 | ksh93u+m | KornShell 93 (ksh93) | github .com /ksh93 /ksh (auto)
- heirloom-sh | Heirloom Bourne shell (auto)
- sash | Stand-alone shell (auto)
- ion | Ion shell (auto)
- rush | Restricted Unix shell (auto)
- v7sh | Version 7 Unix shell (auto)
- nsh | NuttX shell (auto)
- lshell | Limited shell (auto)
- bosh (auto)
- etsh (auto)
- mpibash (auto)
- mrsh (auto)
- fizsh (auto)
- ysh | Oil shell YSH | Yorick shell | YSH (Oil shell) | Gradually Upgrading Shell to YSH (auto)
- hush | BusyBox hush | hush shell (auto)
- es | es shell | extensible shell (auto)
- pdksh | Public domain Korn shell | public domain ksh (auto)
- posh | Policy-compliant Ordinary SHell | Debian Policy shell (auto)
- Oils | osh | Oil shell | oil | Oils for Unix (auto)
- loksh (auto)
- scsh | Scheme shell (auto)
- psh (auto)
- ksh88 (auto)
- Mashey shell | PWB shell (auto)
- Hilbish (auto)
- lksh | Legacy Korn shell | legacy ksh (auto)
- schemesh (auto)
- Ergonomica (auto)
- Marcel (auto)
- Smoosh (auto)
- Gash (auto)
- Shill | http://shill.seas.harvard.edu/ (auto)
- Plash | http://www.cs.jhu.edu/~seaborn/plash/html/ (auto)
- klish (auto)
- ibsh (auto)
- NYoSh (auto)
- Zrc (auto)
- cash (auto)
- daudin (auto)
- Dancer's Shell | DSH / Dancer's Shell (auto)
- Janet Shell (auto)
- Shok | http://shok.io/ (auto)
- Shell++ | https://github.com/alexst07/shell-plus-plus (auto)
- shed | https://github.com/km-clay/shed (auto)
- Neugram | https://github.com/neugram/ng/blob/master/docs/shell.md (auto)
- dtksh | Desktop Korn shell (auto)
- SHCL (auto)
- Zoidberg (auto)
- ksh86 (auto)
- tksh (auto)
- wksh (auto)
- ksh2020 (auto)
- lash (auto)
- Nash (auto)
- dgsh | Directed graph shell | dgsh (Directed Graph Shell) | https://www.spinellis.gr/sw/dgsh/ (auto)
- toysh (auto)
- NGS | Next Generation Shell (auto)
- Crush | liljencrantz/crush (auto)
- Mash | Another Mash Shell (auto)
- Inferno shell | Inferno sh (auto)
- rash (auto)

## Bit Flip
- Thompson shell | v6shell | https://github.com/JNeitzel/v6shell
  note: Ken Thompson's shell was the first Unix shell (1971). Its 'if' and 'goto' were separate external programs, and goto worked by seeking within the shell's own input file.

## Inbox
- Gerbil Shell (gsh) | GSH (suggested: heisenbug)
- mash (Inferno shell) | Inferno mash shell (suggested: heisenbug)
- Adventure Shell (suggested: heisenbug)
- Akanga (suggested: heisenbug)
- Android shell (mksh) | Android's shell and utilities (suggested: leak)
- KornShell 88 (ksh88) | ksh88 man page (suggested: leak)
`;export{e as default};