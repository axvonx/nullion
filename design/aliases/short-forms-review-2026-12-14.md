# Short forms that are dictionary words: keep or drop (2026-12-14)

**Applied 2026-12-28:** items 1 to 9 dropped, the other 44 kept.

The short-forms pass (2026-12-09) added 53 one-word aliases that are also English dictionary words, all to `(auto)` lines. The Sonnet guard passed each one. A dictionary word as an alias means a player who types the plain word scores that answer: "Tutor" scores the Tomy Tutor.

From now on the pass drops a Title Case dictionary word that ends a product name (owner, 2026-12-14). That rule would have caught 21 of these. Claude's own read differs: most of those are the name people really use (Impala, Geode, Seam), and only the 9 below read as the plain word. Claude's reads are guessed from memory, not checked against sources.

**Order:** the drops Claude recommends first, then the ones the new rule would catch, then the rest. Each group is ordered by category.

**How to hand back:** a tick keeps the alias and an untick drops it. Then tell Claude: it drops the unticked ones through bankedit (`drop_aliases`, `(auto)` lines only) and regenerates `bank/near.json`. Nothing changes before you say so.

## Needs you: Claude recommends dropping these

- [ ] **1. Poly → Poly/ML** · `compiler` · the new rule misses it
  - needs you: recommend drop: "Poly" is a prefix and several other things (Poly Network, Polymer); Poly/ML is said in full
  - why: a player typing "poly" would score Poly/ML
- [ ] **2. Tach → HD Tach** · `computing-benchmark` · the new rule catches it
  - needs you: recommend drop: the tool is always "HD Tach"; "tach" is a tachometer
  - why: a player typing "tach" would score HD Tach
- [ ] **3. Valley → Unigine Valley** · `computing-benchmark` · the new rule catches it
  - needs you: recommend drop: the benchmark is "Unigine Valley" or "Valley benchmark"; "valley" alone isn't how anyone names it
  - why: a player typing "valley" would score Unigine Valley
- [ ] **4. Tutor → Tomy Tutor** · `home-computer-1980s` · the new rule catches it
  - needs you: recommend drop: to a player "tutor" is the word, and Tomy Tutor is obscure enough that nobody shortens it
  - why: a player typing "tutor" would score Tomy Tutor
- [ ] **5. Che → Eclipse Che** · `ide` · the new rule catches it
  - needs you: recommend drop: "Che" alone is a person's name to most players; the product is "Eclipse Che"
  - why: a player typing "che" would score Eclipse Che
- [ ] **6. Slingshot → Facebook Slingshot** · `instant-messenger` · the new rule catches it
  - needs you: recommend drop: the app is "Facebook Slingshot"; "slingshot" is the toy
  - why: a player typing "slingshot" would score Facebook Slingshot
- [ ] **7. Chopper → China Chopper** · `penetration-testing-tool` · the new rule catches it
  - needs you: recommend drop: the web shell is "China Chopper"; "chopper" is a helicopter
  - why: a player typing "chopper" would score China Chopper
- [ ] **8. Retire → Retire.js** · `static-analysis-tool` · the new rule misses it
  - needs you: recommend drop: the tool is "Retire.js"; "retire" is the verb
  - why: a player typing "retire" would score Retire.js
- [ ] **9. Trial → Twisted Trial** · `test-framework` · the new rule catches it
  - needs you: recommend drop: "trial" reads as the word; Python people say "Twisted Trial" or "trial runner"
  - why: a player typing "trial" would score Twisted Trial

## Claude's calls: keep (untick to drop)

- [x] **10. Virtuoso → Cadence Virtuoso** · `cad-software` · the new rule would catch it
  - why: Cadence Virtuoso is called Virtuoso in EDA
- [x] **11. Geode → Apache Geode** · `database` · the new rule would catch it
  - why: Apache Geode is called Geode
- [x] **12. Impala → Apache Impala** · `database` · the new rule would catch it
  - why: Apache Impala is called Impala
- [x] **13. Stretch → IBM Stretch** · `instruction-set-architecture` · the new rule would catch it
  - why: IBM 7030 Stretch is "Stretch" in histories
- [x] **14. Pineapple → WiFi Pineapple** · `penetration-testing-tool` · the new rule would catch it
  - why: pentesters say "the Pineapple"
- [x] **15. Scuttlebutt → Secure Scuttlebutt** · `social-network` · the new rule would catch it
  - why: Secure Scuttlebutt is mostly called Scuttlebutt
- [x] **16. Stretch → IBM 7030 Stretch** · `supercomputer-pre-2000` · the new rule would catch it
  - why: IBM 7030 Stretch is "Stretch" in histories
- [x] **17. Axion → Google Axion** · `system-on-chip` · the new rule would catch it
  - why: Google Axion is announced as Axion
- [x] **18. Indaba → Deep Learning Indaba** · `tech-conference` · the new rule would catch it
  - why: Deep Learning Indaba is "the Indaba" to attendees
- [x] **19. Loopy → Casio Loopy** · `video-game-console` · the new rule would catch it
  - why: Casio Loopy is "the Loopy"
- [x] **20. Cocoon → Apache Cocoon** · `web-framework` · the new rule would catch it
  - why: Apache Cocoon was called Cocoon
- [x] **21. Sling → Apache Sling** · `web-framework` · the new rule would catch it
  - why: Apache Sling is called Sling
- [x] **22. Seam → JBoss Seam** · `web-framework` · the new rule would catch it
  - why: JBoss Seam was called Seam
- [x] **23. Vaunt → Intel Vaunt** · `xr-headset` · the new rule would catch it
  - why: Intel Vaunt is the Vaunt
- [x] **24. Strider → Strider CI** · `ci-service` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **25. Woodpecker → Woodpecker CI** · `ci-service` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **26. Decap → Decap CMS** · `cms` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **27. Anemic → anemic domain model** · `code-smell` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **28. Boustrophedon → Boustrophedon cell decomposition** · `computational-geometry-algorithm` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **29. Mealy → Mealy machine** · `computational-model` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **30. Mimer → Mimer SQL** · `database` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **31. Teletype → Teletype Corporation** · `defunct-computer-company` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **32. Chakra → Chakra UI** · `frontend-ui-library` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **33. Harfang → HARFANG 3D** · `game-engine` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **34. GLINT → 3Dlabs GLINT** · `graphics-card` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **35. KIM → KIM-1** · `home-computer-1980s` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **36. Monal → Monal IM** · `instant-messenger` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **37. SimpleX → SimpleX Chat** · `instant-messenger` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **38. Moler → Cleve Moler** · `language-designer` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **39. Fourer → Robert Fourer** · `language-designer` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **40. MARIA → MARIA XML** · `markup-language` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **41. NoteWorthy → NoteWorthy Composer** · `music-software` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **42. ERIKA → ERIKA Enterprise** · `operating-system` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **43. TurnKey → TurnKey Linux Virtual Appliance Library** · `operating-system` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **44. Cain → Cain & Abel** · `penetration-testing-tool` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **45. Fern → Fern WiFi Cracker** · `penetration-testing-tool` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **46. Farseer → Farseer Physics** · `physics-engine` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **47. Stackless → Stackless Python** · `process-vm` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **48. Petal → Petal Search** · `search-engine` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **49. LAPSE → OWASP LAPSE** · `static-analysis-tool` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **50. Needleman → Needleman-Wunsch** · `string-similarity-measure` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **51. Tapia → Richard Tapia Celebration of Diversity in Computing** · `tech-conference` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **52. Buster → Buster.JS** · `test-framework` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
- [x] **53. sMash → WebSphere sMash** · `web-framework` · the new rule passes it
  - why: the short name is how the thing is referred to, and the plain word is rarely typed for this prompt
