# Scoring: macos-command (Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux))

170 answers (Bit Flip and Works on my machine left out); 15 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 4 | 0 |
| npe | 63 (37%) | 15 | 0 |
| leak | 12 (7%) | 23 | 0 |
| race | 8 (5%) | 56 | 0 |
| heisenbug | 86 (51%) | 72 | 0 |

Same tier as today: 82/170 (48%).

## Off-by-one (1)

open 4.5 [0c 0q 6f 0s 0p]

## Null pointer exception (63)

mdfind 4.1 [0c 6q 0f 0s 0p], softwareupdate 3.8 [0c 183q 0f 0s 0p], defaults 3.7 [0c 3700q 0f 0s 0p], pbcopy 3.6 [0c 34q 0f 0s 0p], diskutil 3.5 [7288c 253q 0f 0s 0p], screencapture 3.4 [0c 1022q 0f 0s 0p], xcode-select 3.4 [0c 3q 0f 0s 0p], say 3.3 [0c 3876q 0f 0s 0p], airport 3.2 [0c 0q 0f 0s 0p], xcrun 3.2 [0c 159q 0f 0s 0p], sw_vers 3.2 [0c 0q 0f 0s 0p], pbpaste 3.2 [0c 0q 0f 0s 0p], log 3.0 [0c 0q 0f 0s 0p], xattr 3.0 [0c 214q 2f 0s 0p], security 3.0* [0c 0q 0f 0s 0p], launchctl 3.0 [1097c 188q 1f 0s 0p], osascript 3.0 [2734c 9200q 0f 0s 0p], trash 3.0 [0c 0q 0f 0s 0p], system_profiler 2.9 [0c 22q 0f 0s 0p], networksetup 2.9 [0c 10q 0f 0s 0p], pmset 2.8 [334c 0q 0f 0s 0p], caffeinate 2.7 [0c 0q 2f 0s 0p], hdiutil 2.7 [0c 36q 0f 0s 0p], systemsetup 2.6 [0c 0q 0f 0s 0p], PlistBuddy 2.6 [0c 22q 0f 0s 0p], otool 2.6 [0c 136q 0f 0s 0p], csrutil 2.5 [0c 0q 0f 0s 0p], mdutil 2.5 [0c 0q 0f 0s 0p], dns-sd 2.5 [0c 495q 6f 0s 0p], ditto 2.5 [0c 0q 5f 0s 0p], srm 2.5 [0c 0q 0f 0s 0p], plutil 2.5 [872c 0q 1f 0s 0p], xcodebuild 2.5 [0c 1412q 1f 0s 0p], java_home 2.5 [0c 621q 0f 0s 0p], dscacheutil 2.4 [0c 0q 0f 0s 0p], leaks 2.4 [0c 0q 0f 0s 0p], vm_stat 2.4 [0c 66q 0f 0s 0p], nettop 2.4 [0c 8q 2f 241s 0p], codesign 2.3 [0c 590q 0f 0s 0p], fdesetup 2.3 [0c 0q 0f 0s 0p], ioreg 2.3 [0c 0q 0f 0s 0p], mdimport 2.3 [0c 0q 0f 0s 0p], dscl 2.3 [0c 26q 0f 0s 0p], mdls 2.3 [0c 12q 0f 0s 0p], afplay 2.2 [0c 0q 0f 0s 0p], lipo 2.2 [0c 69q 0f 0s 0p], pkgutil 2.2 [0c 0q 0f 0s 0p], scutil 2.2 [0c 0q 0f 0s 0p], xip 2.1 [0c 0q 0f 0s 0p], GetFileInfo 2.1 [0c 0q 0f 0s 0p], tmutil 2.1 [0c 0q 0f 0s 0p], dseditgroup 2.1 [0c 0q 0f 0s 0p], nvram 2.1 [0c 5q 0f 0s 0p], fs_usage 2.0 [0c 0q 0f 0s 0p], hostinfo 2.0 [0c 0q 3f 0s 0p], powermetrics 2.0 [0c 0q 0f 0s 0p], mount_apfs 2.0 [0c 0q 0f 0s 0p], qlmanage 2.0 [0c 0q 0f 0s 0p], automator 2.0 [0c 1378q 0f 0s 0p], xed 2.0* [536c 0q 0f 0s 0p] ...

## Memory leak (12)

instruments 1.9 [0c 1832q 0f 0s 0p], pkgbuild 1.9 [0c 167q 1f 0s 0p], sips 1.9 [0c 41q 0f 0s 0p], install_name_tool 1.5 [0c 61q 0f 0s 0p], ipconfig 1.2 [0c 227q 1f 0s 0p], productbuild 1.1 [0c 78q 0f 0s 0p], lldb 1.0* [0c 1965q 0f 0s 0p], profiles 1.0* [0c 1878q 0f 0s 0p], syslog 1.0* [0c 2433q 0f 0s 0p], rosetta 1.0* [0c 86q 1f 0s 0p], sharing 1.0* [0c 1374q 2f 1847s 0p], ibtool 0.9 [0c 39q 1f 8s 0p]

## Race condition (8)

sdef 1.8 [0c 16q 0f 0s 0p], vmmap 1.7 [0c 29q 2f 0s 0p], dsymutil 1.6 [0c 20q 0f 0s 0p], dtruss 1.6 [0c 21q 0f 0s 0p], memory_pressure 1.5 [0c 26q 0f 0s 0p], afconvert 1.1 [0c 10q 0f 0s 0p], productsign 1.0 [0c 11q 0f 0s 0p], malloc_history 0.7 [0c 10q 0f 0s 0p]

## Heisenbug (86)

SetFile 1.9 [0c 0q 0f 0s 0p], dot_clean 1.9 [0c 0q 0f 0s 0p], kextstat 1.9 [0c 0q 0f 0s 0p], path_helper 1.9 [0c 0q 0f 0s 0p], purge 1.9 [0c 0q 2f 0s 0p], spctl 1.9 [0c 0q 0f 0s 0p], systemkeychain 1.8 [0c 0q 0f 0s 0p], asr 1.8 [37c 0q 0f 0s 0p], fsck_hfs 1.8 [0c 0q 0f 0s 0p], fsck_apfs 1.8 [0c 0q 0f 0s 0p], osacompile 1.8 [0c 0q 0f 0s 0p], nicl 1.8 [0c 0q 0f 0s 0p], kextcache 1.7 [0c 0q 0f 0s 0p], pwpolicy 1.7 [0c 0q 0f 0s 0p], xar 1.7 [0c 0q 0f 0s 0p], textutil 1.6 [0c 0q 0f 0s 0p], xctrace 1.6 [0c 0q 0f 0s 0p], sample 1.6 [0c 0q 0f 0s 0p], lsappinfo 1.6 [0c 0q 0f 0s 0p], tccutil 1.6 [0c 0q 1f 553s 0p], sandbox-exec 1.6 [0c 0q 0f 0s 0p], drutil 1.6 [0c 0q 0f 0s 0p], afinfo 1.6 [0c 0q 0f 0s 0p], lsregister 1.6 [0c 0q 0f 0s 0p], kextunload 1.6 [0c 0q 0f 0s 0p], hdid 1.6 [0c 0q 0f 0s 0p], createhomedir 1.5 [0c 0q 0f 0s 0p], scselect 1.5 [0c 2q 0f 0s 0p], kextfind 1.5 [0c 0q 0f 0s 0p], kextload 1.4 [0c 0q 0f 0s 0p], dsconfigad 1.4 [0c 0q 0f 0s 0p], sysadminctl 1.4 [0c 0q 0f 0s 0p], atos 1.4 [0c 0q 0f 0s 0p], spindump 1.3 [0c 0q 0f 0s 0p], kextutil 1.3 [0c 0q 0f 0s 0p], authopen 1.3 [0c 2q 0f 0s 0p], cvfsck 1.2 [0c 0q 0f 0s 0p], networkQuality 1.2 [0c 0q 0f 0s 0p], lsbom 1.2 [0c 0q 0f 0s 0p], SystemStarter 1.2 [38c 0q 0f 0s 0p], kmutil 1.2 [0c 0q 0f 0s 0p], csreq 1.2 [0c 0q 0f 0s 0p], systemextensionsctl 1.2 [0c 0q 0f 0s 0p], fsck_fskit 1.1 [0c 0q 0f 0s 0p], mcxquery 1.1 [0c 0q 0f 0s 0p], zprint 1.1 [0c 0q 3f 0s 0p], mdmclient 1.1 [0c 0q 0f 0s 0p], xml2man 1.1 [0c 0q 1f 0s 0p], niutil 1.1 [0c 0q 0f 0s 0p], chkpasswd 1.1 [0c 0q 0f 0s 0p], lsmp 1.1 [0c 0q 0f 0s 0p], metal 1.0* [0c 0q 2f 0s 0p], wait4path 1.0 [0c 0q 0f 0s 0p], dnctl 1.0 [0c 0q 0f 0s 0p], atsutil 1.0 [0c 0q 0f 0s 0p], zlog 1.0 [0c 0q 7f 0s 0p], vtool 1.0 [0c 0q 0f 0s 0p], newfs_apfs 1.0 [0c 0q 0f 0s 0p], osalang 1.0 [0c 0q 0f 0s 0p], dsimport 1.0 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
