# Prompts: the fixes that still matter (rechecked 2026-12-28)

**Applied 2026-12-28** (owner: "yes to all"): items 1 to 19. Item 20 is open, in `REVIEW.md`. Five rewords drop or bury the noun
players put after an answer ("Dolphin emulator"), so those prompts kept it in a `strip:` line, as did two whose old full noun
changed.

Rechecked from the 2026-12-05 vet of 222 prompts (`design/vet/2026-12-05/review.md`). Of its 42 open fixes, 19 still matter
and are items 1 to 18 (item 7 covers two); 23 are closed, because today's chips or subtitle already say it, a later ruling went
the other way, or the gain is too small. The recheck compared each fix with today's scope, chips and accepted answers; no
simulated players were run again.

**Ranking.** Rulings first, because each changes which answers score. Then rewords, by how many sensible guesses the
prompt turns away with no chip to warn the player. Then scope rows that can't ship.

**How to hand back:** ticked = Claude recommends it. Untick to leave a prompt as it is, or write your own in the
`owner:` line. Then tell Claude "apply the prompts sheet".

## 1. Rulings: the scope and the answers disagree

- [x] **1. Name a proof system: take both logic and zero-knowledge systems** · `proof-system`
  - needs you: the scope line describes only zero-knowledge systems, while most answers are formal logics
  - today: accepts Natural deduction (Off-by-one), Sequent calculus and Agda, and also zk-SNARK, STARK and Bulletproofs
  - recommend: widen the scope line to both, and show "✓ logics count · ✓ zero-knowledge counts". Nothing is removed.
  - instead: logic only (the vet's fix), which removes 7 zero-knowledge answers.
- [x] **2. Name a type of bug: keep the security attacks** · `bug`
  - needs you: the scope rules SQL injection out, yet it scores as Off-by-one, with 43 other attack names
  - today: also accepts Cross-site scripting, Path traversal and Clickjacking
  - recommend: keep them and fix the scope line. Players type them, and a refusal costs more than an odd reveal.
  - instead: remove all 44 (the vet's fix).
- [x] **3. Name an image filter: accept blur, grayscale, brightness, contrast, invert and sharpen** · `image-filter`
  - needs you: this reverses a line in the scope and its subtitle ("not a plain effect like blur or grayscale")
  - today: sepia and pixelate score, but blur does not
  - recommend: accept them. They are named filters in CSS and photo editors, and the first thing many players type.
- [x] **4. Name a test framework: accept Selenium** · `test-framework`
  - needs you: the scope rules it out as a browser driver
  - today: three of the four simulated players typed it. Cypress, WebdriverIO and Playwright Test already score.
  - recommend: accept it. The line between those and Selenium is one few players could guess.
- [x] **5. Name a lossless compression algorithm: accept gzip and zip as DEFLATE** · `lossless-compression-algorithm`
  - needs you: bzip2 scores while gzip is refused, and the scope lists bzip2 as both in and out
  - recommend: make gzip and zip other names for DEFLATE, the method they use. 7z and rar stay out: each is a format with several methods.
- [x] **6. Name an instruction set architecture: keep the virtual ones** · `instruction-set-architecture`
  - needs you: the scope rules out WebAssembly, JVM bytecode and PTX, yet all three score, and so does eBPF
  - recommend: keep the four and fix the scope line: each is a published instruction set, only run by software.
  - instead: remove the four (the vet's fix).
- [x] **7. Name a stream cipher, and a non-cryptographic hash: remove two leftovers** · `stream-cipher` · `non-cryptographic-hash-function`
  - needs you: both answers score though their own scopes rule them out
  - today: one-time pad (Null pointer exception) is a method, not a named cipher; SipHash (Race condition) is a keyed function
  - recommend: remove one-time pad and SipHash.

## 2. Rewords: the prompt invites guesses it refuses

- [x] **8. Name an Apple Macintosh model** · `apple-macintosh-model`
  - needs you: you typed Apple I, Apple II, Apple III and Lisa, and no chip warns about them
  - prompt: "Name a Mac model from any era (not an Apple II or Lisa)"
- [x] **9. Name an Intel microarchitecture** · `intel-microarchitecture`
  - needs you: you typed Atom and Itanium; the chip "✗ specific CPU models" doesn't say what does count
  - prompt: "Name an Intel CPU microarchitecture (a design's codename, like Skylake)"
- [x] **10. Name a front-end UI library** · `frontend-ui-library`
  - needs you: Qt, GTK, Swing, wxWidgets, LVGL and Dear ImGui are refused with no warning
  - prompt: "Name a web front-end library or framework"
- [x] **11. Name an emulator** · `emulator`
  - needs you: Android Emulator, iOS Simulator, BlueStacks and VirtualBox are refused; the chip only warns about frontends
  - prompt: "Name an emulator of a computer, console or arcade machine"
- [x] **12. Name a storage engine** · `storage-engine`
  - needs you: B-tree, LSM tree, NTFS and ZFS are refused; the chip only warns about full databases
  - prompt: "Name a database storage engine (like InnoDB)"
- [x] **13. Name an approximate nearest neighbor index** · `approximate-nearest-neighbor-index`
  - needs you: Pinecone, Weaviate, Milvus, Qdrant, Chroma and pgvector are refused with no warning
  - prompt: "Name an approximate nearest neighbor search method or library (not a vector database)"
- [x] **14. Name a web attack** · `web-attack`
  - needs you: phishing, brute force and man in the middle are refused; the chip only warns about floods
  - prompt: "Name an attack on web applications"
- [x] **15. Name a monitoring system** · `monitoring-system`
  - needs you: HWMonitor, HWiNFO and Core Temp are refused; the chip only warns about process viewers
  - prompt: "Name a server or app monitoring system"
- [x] **16. Name a Linux network interface type** · `linux-network-interface-type`
  - needs you: eth0, lo, docker0, wg0 and tun0 are refused with no warning
  - prompt: "Name a Linux network interface type (the kind, not a name like eth0)"
- [x] **17. Name a column encoding scheme** · `column-encoding-scheme`
  - needs you: UTF-8, ASCII, UTF-16 and Latin1 are refused with no warning
  - prompt: "Name a columnar data encoding (as used in Parquet or ORC)"
- [x] **18. Name a software failure** · `software-failure`
  - needs you: its "✗ service outages" chip is gone (2026-12-28: it ruled out CrowdStrike, which scores), so outages need a hint again
  - prompt: "Name a famous computer bug or software failure"

## 3. Scope rows

- [x] **19. Six prompts whose drafted chips name an answer: ship these shorter rows** · 6 prompts
  - needs you: the first drafts were held because a chip's words matched an accepted answer; these pass that check
  - systemd directive: ✗ systemctl commands
  - stream processing system: ✗ batch-only frameworks
  - top-level domain: ✗ file extensions
  - map app or GIS program: ✓ libraries count
  - logging library: ✗ monitoring services
  - ELF section: ✓ toolchain extensions · ✗ program headers · ✗ symbol names
- [ ] **20. Name a software license: do Creative Commons licenses count?** · `software-license`
  - needs you: CC BY, CC0 and 18 more score, while the chip says "✗ non-software licenses"
  - recommend: keep them and drop the chip (that is what a tick does). Their inclusion follows license lists such as SPDX (guessed, not checked).
  - instead: remove them, except CC0, which is also used for software.
