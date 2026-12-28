# Names one category rejects and a close sibling accepts (trial run, 2026-12-27)

**Settled 2026-12-28: all eight accepted as recommended, and applied.**

The first run of the check that would have caught Difference Engine: 30 names in 25 categories, each judged by two or three separate model calls. Nothing has been changed. Claude read all 30 verdicts; 8 are worth acting on, and those are below. For the other 22 the prompt, subtitle or chips already tell the player (Bootstrap is not a web framework, Redis is not a storage engine).

**Order:** first where our own text contradicts the answer, then clear members, then the arguable one, then rules players are never told.

**How to hand back:** tick what you agree with, then tell Claude: it corrects the rules, adds the answers and scores them.

## Needs you

- [x] **1. YAML** · `domain-specific-language`
  - needs you: recommend: accept
  - why: the ✓ chip under this prompt says "markup and query" count, and YAML is rejected. The judges wanted it kept out, but they were not shown the chip
- [x] **2. GATT → Generic Attribute Profile** · `bluetooth-profile`
  - needs you: recommend: accept as another name
  - why: "Generic Attribute Profile" is already an answer, and GATT is its abbreviation. Two of the simulated players named it
- [x] **3. Snapdragon 8 Gen 3** · `microprocessor`
  - needs you: recommend: accept
  - why: phone chips of the same kind are in (Exynos 2100, Dimensity 9000, Kirin). "Snapdragon" alone stays out, as a brand
- [x] **4. dtrace** · `macos-command`
  - needs you: recommend: accept
  - why: the prompt asks for a command that "ships with macOS and isn't standard on Linux", and it is one. Our hidden rule wanted it to be Apple's own invention
- [x] **5. regedit** · `windows-command`
  - needs you: recommend: accept
  - why: people type it, and mstsc and cleanmgr, which also open a window, are in
- [x] **6. GitBook** · `documentation-generator`
  - needs you: recommend: accept, but it is close
  - why: the original GitBook was a tool that built books from Markdown; today's is a website. The three judges gave three different answers

## Rules players are never told

- [x] **7. Two new subtitles** · `amd-microarchitecture`, `calculator`
  - needs you: recommend: add both
  - amd-microarchitecture: "Core designs like Zen, not chips or product lines like Ryzen" (Vermeer is rejected and nothing says why)
  - calculator: "A calculating machine or slide rule, not an abacus"
- [x] **8. A ✗ chip, "data structures"** · `computational-geometry-algorithm`
  - needs you: recommend: add
  - why: "k-d tree" is rejected, and the chips only rule out "general graph algorithms"
