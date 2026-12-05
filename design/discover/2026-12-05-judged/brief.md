# Round 4 category proposals: brief

You are proposing new categories for nullion, a daily computing trivia game: 7 prompts a day ("Name a type of
lock"), players type answers, rarer answers push more stack frames. Tiers from common to rare: Off-by-one,
Null pointer exception, Memory leak, Race condition, Heisenbug, Bit Flip (one hand-picked rare AND storied answer),
plus Works on my machine (the joke or insider pick people type to seem clever; often none).

## Why this round

1. **Repetition.** Every category currently recurs about monthly (222 approved). The target is ~700 approved so no
   prompt repeats within 100 days. This round should produce ~200 good candidates.
2. **Everyday-computing is the binding lane.** One prompt a day is always from everyday-computing, which has only 31
   categories. About a third of this round should be everyday-computing at entry 1-2.
3. **Platform bias (owner's diagnosis).** The bank went deep in trenches that are not inherently trenches: "Name an x86
   instruction" but no other ISA; Linux syscalls, sysctl keys, boot parameters, tracing tools, kernel threads, errno,
   capabilities, device nodes, perf events, systemd directives, but almost nothing for Windows, macOS, BSD, Android,
   iOS, mainframes or consoles; Intel microarchitectures but not AMD's; Python stdlib modules and Rust crates but no
   other ecosystem. Fix it two ways:
   - **Peers at the same depth** on other platforms, where a peer has a real, enumerable, sourceable answer set and a
     player can open it (ARM/6502/Z80/MIPS instructions, AMD microarchitectures, Windows services, PowerShell cmdlets,
     macOS versions, Android versions, Windows error/bug-check codes, Java/JavaScript/.NET/Go standard libraries,
     npm packages...).
   - **Platform-neutral heads** that the platform trenches skipped (an AWS/cloud service, a keyboard shortcut, a file
     extension...).
   Don't produce a mirror for every Linux category: a Windows twin of linux-sysctl-key is a second day of the same
   narrow thing. Prefer peers with entry 1-3 and real stories in the tail.

## Rules for a good category

- A named kind with clear membership ("Name a ___" where a judge can say yes/no). Not "Name a thing".
- A head everyone in the audience can enter (3 answers in 30 s for the entry level stated), plus a real deep tail
  (40+ real answers, ideally 80-300).
- A clean source the pipeline can harvest: Wikipedia categories/lists, official registries, man pages, docs indexes.
- Not a near-duplicate of a live category (live list attached, with each one's Accepts line) and not a re-proposal of
  a pending or rejected one (lists attached). If a live category is a twin (same shape, different answers), say so in
  `risks`.
- Entry levels: 1 anyone computer-literate (gamer, student), 2 hobbyist or CS student, 3 working developer, 4 that
  specialty, 5 deep internals only.
- Ranking weights (owner): 1. head everyone can enter plus a deep tail; 2. clean source; 3. no overlap; 4. calendar
  value; 5. low vetting load.

## Item format (exactly this; examples are from memory, the pipeline replaces them)

```
- [x] **N. Name a web browser** · `web-browser` · everyday-computing · entry 1 · ~150 answers
  - head: Chrome, Firefox, Safari, Edge, Opera
  - tail: Opera Presto → Konqueror → Mosaic → Lynx → Ladybird → Arachne → Dillo → NetSurf
  - Bit Flip: <one> (why: rare AND a story) · Works on my machine: <one or none> (why)
  - source: <what the pipeline would harvest>
  - why: <what makes it fun>
  - risks: <scope fuzz, overlap, thin head, twin of a live category>
  - calendar: <a date or observance it fits, or —>
  - peer-of: <the live platform-specific category it balances, or —>
```

Domains: everyday-computing, data-graphics-algorithms, hardware-security-history, languages-tools, os-systems.
Give at least 15 distinct real answer names across head + tail + picks (the overlap checker samples them).
Tick `[x]` the ones you'd recommend, `[ ]` the rest. Write only the items, ordered best first, into your output file.
