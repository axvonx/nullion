# Align panel: grow it, fix what it finds, rerun until it settles

Owner, 2026-12-08: "incrementally scale to a few more categories to find more issues and then re-run the changes on
older categories we've done until things settle for a full bank run." `docs/category-card.md` has the method.

**The loop.**
1. Run `scripts/bank/align.py` on the panel with `--probes-from` the panel's last run and `--compare` against it, so
   the same probes are re-judged and every class that moved is listed.
2. Read what moved and a sample of each class. Fix what is wrong in align (a rule, a prompt, a judge), with a
   regression test.
3. Add the next round's categories (fresh probes), and repeat.

**Settled** means the earlier rounds' rerun moves less than 5% of probes, and a read sample of gap and misaligned is
at least 80% right. Then run on the whole bank.

## Round 1 (2026-12-08)
The six spike categories; the four with the most misaligned in Phase 0; the three whose junk Phase 0 exposed; the
largest gap and split counts.
consensus-protocol cryptographic-hardness-assumption debugger lossless-compression-algorithm software-metric web-attack
microprocessor linux-kernel-thread linux-boot-parameter video-game-console-1990s fuzzer bootloader turing-award-winner
graphics-card software-failure it-outage

## Round 2 (2026-12-08)
Fresh probes for the categories behind the blind-spot issues (#2 to #11), whose misses are known, plus lock.
Round 1 reruns on its own probes.
black-computing-pioneer operating-system malware-family bug computational-geometry-algorithm display-technology
monitoring-system memory-consistency-model process-vm linux-sysctl-key ci-service lock


## Round 3 (2026-12-08)
Fresh probes for a spread of kinds (people, hardware, protocols, tools, algorithms, formats, languages), including
categories Phase 0 found clean, to catch false positives. Rounds 1–2 rerun on round 2's probes.
language-designer home-computer-1980s routing-protocol text-editor sorting-algorithm frontend-ui-library
defunct-computer-company unix-daemon language-feature image-file-format database elliptic-curve
