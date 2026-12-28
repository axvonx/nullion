# Scope: Name a Mac-only Terminal command (one that ships with macOS and isn't standard on Linux)
id: macos-command · by: claude (draft: the owner may veto any line)

A command-line program, typed by name in a shell, that is Apple-specific and ships or once shipped with macOS (including Mac OS X) or Apple's Command Line Tools, and is not a standard command on Linux. Removed and deprecated commands count. Standard Unix, BSD, POSIX and GNU commands do not count, even where the macOS version behaves differently.

## Sub-kinds
- desktop, files and media: open, pbcopy, pbpaste, say, screencapture, afplay, afconvert, sips, textutil, qlmanage, mdfind, mdls, mdutil, ditto, xattr, SetFile, GetFileInfo
- disks, boot and backup: diskutil, hdiutil, tmutil, bless, asr, fdesetup, nvram
- settings, power and system information: defaults, plutil, caffeinate, pmset, systemsetup, scutil, sw_vers, system_profiler, ioreg
- services, users, logs and automation: launchctl, dscl, sysadminctl, log, osascript, automator, shortcuts
- network: networksetup, networkQuality, dns-sd, airport, wdutil
- security and management: security, codesign, spctl, csrutil, tccutil, profiles
- software, installation and kernel extensions: softwareupdate, installer, pkgutil, pkgbuild, productbuild, lsbom, kextload, kmutil, systemextensionsctl
- developer and diagnostic tools: xcode-select, xcrun, xcodebuild, otool, lipo, install_name_tool, lldb, fs_usage, sample, vmmap, leaks

## In
- Apple-specific commands included with macOS, whether or not they are on the default PATH (airport).
- Command Line Tools commands that meet the same test: xcrun, xcode-select, otool, lipo, install_name_tool, SetFile.
- codesign, launchctl and diskutil: Apple's own tools, shipped with macOS.
- lldb: shipped by Apple in the Command Line Tools and not standard on Linux, although LLVM builds it there too.
- xcodebuild and xctrace: macOS provides their command names, although running them needs full Xcode.
- Removed or deprecated commands: airport, srm, systemkeychain, kextload.
- The base command with any subcommand or flags: "defaults write" counts as defaults, "diskutil list" as diskutil.
- osascript, as the command that runs AppleScript.
- open: the macOS command for opening files and apps. Linux's usual counterpart is xdg-open.
- dtrace: it ships with macOS and is not standard on Linux, which is what the prompt asks, though Sun wrote it. (owner, 2026-12-28)

## Out
- ls, cd, grep, cat, chmod: standard commands or shell built-ins that Linux also has.
- ps, sudo, killall: standard on Linux too, whatever the differences in options or behaviour.
- sysctl: a BSD command that Linux also has.
- top, ping, ssh, curl, rsync, vim, nano, zsh, bash, git, make, clang: cross-platform, even when shipped by Apple.
- brew, port, mas, wget and other third-party tools or package managers: they do not ship with macOS.
- Tools that come only inside full Xcode with no macOS command name of their own: simctl, devicectl, actool. "xcrun simctl" counts as xcrun.
- AppleScript, Automator actions and individual Shortcuts: languages or items, not commands. The automator and shortcuts commands are In.
- Keyboard shortcuts, GUI menu items and apps, Spotlight, Siri and recovery key combinations: not Terminal commands.
- Daemons that users do not run as commands: mds, configd, WindowServer.

## Examples
- off-by-one: open, pbcopy, say, diskutil, defaults
- npe: caffeinate, pbpaste, launchctl, screencapture, softwareupdate, osascript
- leak: mdfind, pmset, hdiutil, sips, networksetup, system_profiler, tmutil
- race: scutil, dscl, spctl, ditto, textutil, ioreg, otool
- heisenbug: asr, lsbom, wdutil, GetFileInfo, systemkeychain, dns-sd
