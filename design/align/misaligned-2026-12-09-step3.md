# Misaligned rows from align's full run (2026-12-09-step3)

`scripts/bank/align-misaligned.py` (owner, 2026-12-09: "yes" to step 3). Two Sonnet calls per category judged each guess (alias / widen / subtitle / redirect); where they disagreed, Opus decided (the doc's route for a split). **Veto any line**: strike it or tell Claude the name.

4 alias, 3 alias dropped, 9 redirect, 17 subtitle, 10 widened.

## aapi-computing-pioneer: Name an Asian American or Pacific Islander computing pioneer

Subtitle: ~~Founders, executives and researchers all count~~ → **Founders, executives and researchers all count; Japanese-born only if Asian American**

- Takeo Kanade: **subtitle** — Player cannot infer the Asian American requirement; Kanade is Japanese, US-based, but nationality-classified.

## bug: Name a type of bug

Subtitle: ~~A kind of code defect, not a symptom like a crash or lag, nor a process like debugging~~ → **A code defect type, not a symptom (crash, lag), process (debugging), test term, incident**

- goto fail: **subtitle** — Apple's goto fail is one specific instance of a bug, not a kind
- regression: **subtitle** — Regression is a process/practice term; a player cannot infer exclusion from the prompt

## cache-replacement-policy: Name a cache replacement policy

- LIFO: **widened: new answer** (Null pointer exception) — Named eviction rule, the mirror of FIFO; Pseudo-LIFO is already accepted.

## clustering-algorithm: Name a clustering algorithm

- Leiden: **widened: new answer** (Race condition) — Players call it graph clustering; Chinese whispering and MCL already count.
- Louvain: **widened: new answer** (Heisenbug) — Players call it graph clustering; Chinese whispering and MCL already count.

## complexity-class: Name a complexity class

- exponential ★: **alias dropped: a single common English word** — Shorthand for exponential time, the class EXP.

## computational-geometry-algorithm: Name a computational geometry algorithm

Subtitle: ~~Named methods, not formulas, data structures or shapes~~ → **Named algorithms, not problems, formulas, data structures or shapes**

- Delaunay triangulation ★: **redirect (problem)** — Object built by many answers (Bowyer–Watson, Fortune's, Lawson flip), not one method

## consensus-protocol: Name a consensus protocol

Subtitle: ~~A named protocol, not proof of work or two-phase commit~~ → **A named protocol, not any proof-of-anything (like proof of work) or two-phase commit**

- PoS ★: **subtitle** — Mechanism like proof of work; subtitle should generalize beyond PoW.
- Proof of Authority: **subtitle** — Mechanism like proof of work; subtitle should generalize beyond PoW.
- Proof of Stake ★: **subtitle** — Mechanism like proof of work; subtitle should generalize beyond PoW.

## cryptographic-hardness-assumption: Name a cryptographic hardness assumption

Subtitle: ~~A specific hard problem a proof relies on, not a family, P≠NP or one-way functions~~ → **A specific hard problem a proof relies on, not a goal or family: P≠NP, one-way functions**

- SHA-256 collision: **subtitle** — Collision resistance is a security goal; a hash collision isn't a named hardness assumption.

## elliptic-curve: Name an elliptic curve

Subtitle: ~~The curve itself, not signature or key-exchange schemes built on it~~ → **A specific named curve, not a general model or signature or key-exchange scheme built on it**

- Edwards curve: **subtitle** — Form/model, not a named curve; player can't infer exclusion
- Montgomery curve: **subtitle** — Form/model, not a named curve; player can't infer exclusion
- Twisted Edwards: **subtitle** — Form/model, not a named curve; player can't infer exclusion
- Weierstrass curve: **subtitle** — Form/model, not a named curve; player can't infer exclusion
- y^2 = x^3 + 7: **alias of secp256k1** — Equation defining exactly secp256k1's curve form; specific instance of one answer

## exploit-mitigation: Name an exploit mitigation

- Spectre mitigation: **alias of retpoline** — Spectre mitigations like retpoline are the retpoline answer; mitigation form of one answer

## fuzzer: Name a fuzzer

Subtitle: ~~Not web proxies or scanners like Burp Suite or OWASP ZAP~~ → **Not web proxies or scanners like Burp Suite or OWASP ZAP; not ClusterFuzz or OSS-Fuzz**

- ClusterFuzz ★: **redirect (other)** — Opus tie-break: Infrastructure behind OSS-Fuzz that runs several listed fuzzers. (Sonnet: widen, then redirect)
- OSS-Fuzz ★: **redirect (other)** — Opus tie-break: A service running several listed fuzzers (libFuzzer, AFL++, honggfuzz), not one fuzzer. (Sonnet: widen, then redirect)

## game-engine: Name a game engine

Subtitle: ~~An engine you can name, not a library, framework or API~~ → **An engine you can name, not a library, framework, API or rendering library**

- Ogre3D: **subtitle** — Ogre is a rendering library; subtitle excludes libraries, but a player can't tell it from an engine.

## gpu-microarchitecture: Name a GPU microarchitecture

- Alchemist: **alias dropped: a single common English word** — Alchemist is the Xe-HPG-based product line; Battlemage already aliases Xe2, so map similarly

## join-algorithm: Name a join algorithm

Subtitle: ~~How rows get matched, not join types like inner or left~~ → **How rows get matched, not join types like inner or left; a bare family like Hash won't do**

- Hash: **redirect (family)** — Names a building block; maps to several hash joins, none in particular
- In-memory hash join: **alias of hash join** — Plain hash join run entirely in memory; same algorithm, not a separate variant
- Merge: **alias dropped: a single common English word** — Opus tie-break: Bare 'merge' commonly names merge join; pandas clause misapplied (Sonnet: alias, then redirect)

## linux-device-node: Name a Linux device node

Subtitle: ~~A fixed path under /dev, not numbered instances like /dev/sda1~~ → **A fixed device file path under /dev, not numbered instances like /dev/sda1**

- /dev/fd: **subtitle** — Opus tie-break: Resolves to the /proc/self/fd directory, like /dev/shm or /dev/pts; not a device. (Sonnet: subtitle, then widen)
- /dev/shm: **subtitle** — It's a tmpfs directory, not a device node; the subtitle should say so.

## linux-kernel-thread: Name a Linux kernel thread

- irq/9-acpi: **widened: new answer** (Heisenbug) — Opus tie-break: Threaded-IRQ handlers are real kernel threads; add the irq family, this instance aliasing it. (Sonnet: widen, then redirect)
- swapper: **widened: new answer** (Heisenbug) — PID 0 idle task is a kernel thread players would reasonably name.

## media-player: Name a media player

Subtitle: ~~Player apps, not streaming services, servers or devices~~ → **Player apps, not streaming services, servers, devices, libraries or engines**

- Video.js: **subtitle** — Video.js is an embeddable web player library; the subtitle never excludes libraries.

## microprocessor: Name a microprocessor

Subtitle: ~~A specific CPU chip, not a brand, architecture, or microcontroller~~ → **A specific CPU chip, not a brand (Pentium, Athlon), architecture, or microcontroller**

- AMD Athlon: **redirect (brand)** — Athlon spans K7, Athlon 64 and others; several answers.
- Apple M1 ★: **widened: new answer** (Null pointer exception) — Apple M3 and M5 already accepted; M1 is the same kind of chip.
- Apple M2: **widened: new answer** (Null pointer exception) — Sibling of accepted Apple M3 and M5; same level, belongs in.
- Athlon: **redirect (brand)** — Athlon spans K7, Athlon 64 and others; several answers.
- Intel Pentium: **redirect (brand)** — Pentium brand maps to many answers: II, III, 4, D, M, Pro.
- M1: **alias of Apple M1 (widened to an answer it already is)** — Short form of Apple M1; same chip, add with Apple M1.
- Pentium ★: **redirect (brand)** — Pentium brand maps to many answers: II, III, 4, D, M, Pro.

## physics-engine: Name a physics engine

Subtitle: ~~The physics library itself, not a game engine or robot simulator~~ → **The physics library itself, not a game engine, robot simulator, or a binding/wrapper**

- Pymunk: **subtitle** — Pymunk wraps Chipmunk; a player can't infer bindings are excluded from the prompt.

## portable-media-player: Name a portable media player

- MiniDisc ★: **widened: new answer** (Heisenbug) — Device category like MP3 player and Portable CD player; players are the intent.

## programming-contest: Name a programming contest or online judge (not a national or regional olympiad)

Subtitle: ~~Worldwide contests and judges, not just algorithm puzzle sites~~ → **Worldwide contests and judges, not just algorithm puzzle sites; no series like Codeforces Round**

- Codeforces Round: **redirect (series)** — Maps to many rounds of Codeforces; not a specific answer, so a series-level guess.

## software-failure: Name a software failure

- CrowdStrike ★: **widened: new answer** (Off-by-one) — Opus tie-break: Named defective-update failure with a famous story; bank already includes AT&T 1990 crash. (Sonnet: widen, then subtitle)

## software-metric: Name a software metric

Subtitle: ~~Name a specific software engineering measure, not a family like complexity, or FPS or ping~~ → **Name a specific software engineering metric, not a raw count, family like complexity, FPS or ping**

- open issues: **subtitle** — Raw count like bug or commit count; not a named metric.

## tech-conference: Name a tech conference or trade show

- NAB Show: **widened: new answer** (Heisenbug) — Recurring industry trade show with substantial digital technology content; fair player counts it.

★ named by both reader families unprompted, or missed by a real player.
