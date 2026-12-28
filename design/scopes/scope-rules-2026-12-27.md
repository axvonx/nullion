# Answers our own category rules wrongly reject (2026-12-27)

**Settled 2026-12-27: all 30 accepted as recommended, and applied.** Where a rule widened, the answers its own "Out" lines had named came in with it: WeChat, LINE and KakaoTalk; Azure Blob Storage and CrashPlan; GTT; .NET's Controller and WebApplication; zsh, ls, launchd and diskutil; the VS Code Marketplace; the 48 other common Java exceptions.

Found by replaying every guess the simulated players made that a judge called "ruled out by the scope" (447 of them). Most are fine: the prompt, subtitle or chips already say so. These are the ones where they do not, or where they say the opposite. Each name was checked against the game today and is rejected.

**Order:** first where our own text promises the answer, then where nothing warns the player, then the smaller or more arguable ones. Last, spellings of answers already accepted.

**How to hand back:** tick what you agree with, then tell Claude: it corrects each category's rule, adds the answers and scores them. Tiers come from the usual scoring.

## Needs you: the rule or the answer has to change

- [x] **1. Pathfinding, state machine** · `game-ai-technique`
  - needs you: recommend: accept both, "pathfinding" at the lowest tier
  - why: the ✓ chip under this prompt says "pathfinding counts", and the game rejects "pathfinding". "Finite state machine" is accepted, "state machine" is not
- [x] **2. Ghidra, IDA Pro, radare2** · `static-analysis-tool`
  - needs you: recommend: accept
  - why: the ✓ chip says "binary analyzers" count, and angr is accepted
- [x] **3. Eventual and strong consistency, read your writes** · `memory-consistency-model`
  - needs you: recommend: accept eventual and strong consistency, or change the chip
  - why: the ✓ chip says "distributed models count" and causal consistency is accepted, while the subtitle says "not databases": the two disagree
- [x] **4. HDFS** · `filesystem`
  - needs you: recommend: accept
  - why: the ✓ chip says "network filesystems" count; Ceph, Lustre and GlusterFS are accepted
- [x] **5. Zero knowledge proof** · `proof-system`
  - needs you: recommend: accept
  - why: the ✓ chip says "zero-knowledge counts"
- [x] **6. WhatsApp, Signal, Messenger, Viber, Telegram, Slack** · `video-calling`
  - needs you: recommend: accept
  - why: the prompt asks for an app "used to make voice or video calls over the internet"; all do that, and Discord is accepted. Nothing tells the player otherwise
- [x] **7. Amazon S3, Backblaze, Google Cloud Storage, Carbonite, iDrive** · `cloud-storage`
  - needs you: recommend: accept
  - why: the prompt says "cloud storage"; nothing tells the player that developer storage or backup is out
- [x] **8. NullPointerException, OutOfMemoryError, Exception** · `java-stdlib-class`
  - needs you: recommend: accept
  - why: they are public classes in java.lang; nothing says exceptions are out
- [x] **9. DbContext, Form** · `dotnet-class`
  - needs you: recommend: accept
  - why: both are real .NET classes and the prompt has no limit
- [x] **10. GPS** · `wireless-technology`
  - needs you: recommend: accept
  - why: it is wireless and not cellular, which is all the prompt asks
- [x] **11. vim, ssh** · `mac-bundled-app`
  - needs you: recommend: accept, or add "with a window" to the prompt
  - why: the prompt says "a program that came with a Mac", and both did
- [x] **12. rsync** · `unix-command`
  - needs you: recommend: accept
  - why: the category's own scope lists it as an example, but it never reached the bank
- [x] **13. Resolution** · `game-graphics-setting`
  - needs you: recommend: accept
  - why: it is in nearly every video menu; fullscreen and windowed are accepted
- [x] **14. Cogent, Level 3** · `isp`
  - needs you: recommend: accept
  - why: both sell or sold internet access; nothing says backbone carriers are out
- [x] **15. Op amp computer** · `analog-computer`
  - needs you: recommend: accept
  - why: it is the usual kind of electronic analog computer
- [x] **16. Verilog, VHDL** · `programming-language`
  - needs you: recommend: accept
  - why: no subtitle or chip says hardware languages are out
- [x] **17. Ryzen, Core i7** · `microprocessor`
  - needs you: recommend: keep out, and add a subtitle: "A chip or design, not a brand like Ryzen or Core i7"
  - why: the design rule is fine, but players are never told
- [x] **18. Inner join, left join** · `join-algorithm`
  - needs you: recommend: keep out, and add a subtitle: "How a database runs a join, not SQL join types"
  - why: they are not algorithms, but players are never told
- [x] **19. Proof of Work, Proof of Stake** · `consensus-protocol`
  - needs you: recommend: accept as low-tier answers
  - why: most people name these first; the ✗ chip only rules out "blockchain coins"
- [x] **20. Chrome Web Store** · `app-store`
  - needs you: recommend: accept
  - why: it is a store with apps in it
- [x] **21. The Soul of a New Machine, Hackers, The Cuckoo's Egg** · `cs-book`
  - needs you: recommend: accept
  - why: famous books about computing; the prompt says "about computer science or programming", so this widens it a little
- [x] **22. discordrb, gosu** · `ruby-gem`
  - needs you: recommend: accept
  - why: real published gems, left out only by a download cut-off
- [x] **23. Proxmox, Jenkins** · `self-hosted-app`
  - needs you: recommend: accept
  - why: both are run on your own server through a web page
- [x] **24. npx** · `npm-command`
  - needs you: recommend: accept
  - why: it ships with npm and is in npm's own command docs

## Claude's calls: other spellings of accepted answers

- [x] **25. ed25519 → Curve25519** · `elliptic-curve`
  - fix: accept as another name
  - why: everyone calls the curve by the signature scheme's name
- [x] **26. crontab → cron** · `job-scheduler`
  - fix: accept as another name
  - why: same tool
- [x] **27. localhost → 127.0.0.1** · `well-known-ip-address`
  - fix: accept as another name
  - why: same address
- [x] **28. CONFIG_BPF → BPF, for every option** · `linux-kernel-config-option`
  - fix: accept the CONFIG_ prefix
  - why: the prefix is part of the symbol's real name
- [x] **29. java.lang.NullPointerException** · `java-exception`
  - fix: accept the package prefix
  - why: it is the full name of an accepted answer
- [x] **30. sfc /scannow → sfc** · `windows-command`
  - fix: accept as another name
  - why: the usual way that command is typed
