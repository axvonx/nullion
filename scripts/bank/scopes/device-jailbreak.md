# Scope: Name a console or phone jailbreak exploit
id: device-jailbreak · by: claude (draft: the owner may veto any line)

A named exploit, or a named jailbreak/root tool built on one, that the device's owner runs to make a game console or phone execute unsigned code. This covers consoles and phones of any era, whether iPhone/iOS or Android, and hardware glitch hacks count as well. Software entry points (a game save, a system menu, a boot ROM bug) and the named tools that package them both count. The answer is the exploit or tool by name (checkm8, Twilight Hack, unc0ver), not the bug class, and not a launcher or custom firmware that only runs after the exploit has worked.

## Sub-kinds
- iOS bootrom and low-level exploits: checkm8, limera1n, SHAtter, 24Kpwn, steaks4uce
- iOS jailbreak tools: unc0ver, checkra1n, palera1n, Taurine, evasi0n, Pangu, Absinthe, redsn0w, JailbreakMe
- Android named root exploits: Towelroot, zergRush, GingerBreak, and Dirty COW when named as a root method
- Console boot and firmware exploits: Fusée Gelée, sighax, Henkaku (PS Vita), PSJailbreak (PS3), ninjhax (3DS)
- Console game, save, and media exploits: Twilight Hack, Smash Stack, Letterbomb, Bannerbomb, Indiana Pwns, Wilbrand (Wii), Tonyhax International (PS1), HEN (PS3/PS4)
- Hardware glitch hacks: Reset Glitch Hack (Xbox 360), JTAG hack

## In
- User-run jailbreak and homebrew exploits, and the named tools built on them, for consoles, iPhone/iOS, and Android.
- Android rooting only when it is a named root method (Towelroot, Dirty COW as used to root phones). An unnamed or per-device root bug is Out.
- Hardware glitch hacks that need no added chip (Reset Glitch Hack, JTAG hack).
- ASCII and alias spellings: fusee gelee, Fusee Gelee, Fusée Gelée, checkra1n, evasi0n, Evasi0n.
- Bare launcher names only when they name the exploit entry: Letterbomb and Bannerbomb are In.

## Out
- Homebrew Channel and other launchers, custom firmware, and loaders that run only after an exploit has worked.
- Spyware and attack chains used against victims: Pegasus, Trident, FORCEDENTRY, Triangulation.
- Generic vulnerabilities not used to jailbreak or root: Spectre, Stagefright. Dirty COW is In only as a named Android root method.
- LLM and chatbot jailbreak prompts (DAN).
- Hardware modchips: Xecuter, SX Core. Modchips are installed hardware, unlike glitch hacks.
- Game cracks, piracy tools, and region or DRM patches.
- Package managers and root managers: Cydia, Sileo, Magisk. They are not exploits.
- Hardware revisions and fuzzers sharing a name: Trinity (Xbox 360 motherboard revision, or the Linux syscall fuzzer) is Out. The Reset Glitch Hack that runs on it is In.

## Examples
- off-by-one: checkm8, unc0ver, Twilight Hack, Fusée Gelée, evasi0n
- npe: limera1n, Pangu, PSJailbreak, Letterbomb, checkra1n, Reset Glitch Hack
- leak: SHAtter, Taurine, palera1n, HEN, Smash Stack, Towelroot
- race: JTAG hack, Bannerbomb, Dirty COW, Henkaku, ninjhax, Indiana Pwns
- heisenbug: Wilbrand, Tonyhax International, sighax, zergRush, 24Kpwn
