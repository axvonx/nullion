# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: display, screen.

## display-technology

59 candidates; 33 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Liquid-crystal display | 2 | 176 | 15 | 1.00 | off-by-one | counts | off-by-one | — |
| OLED | 1 | 215 | 34 | 0.93 | off-by-one | counts | off-by-one | — |
| LED display | 6 | 77 | 8 | 0.88 | off-by-one | counts | npe | — |
| Segment display | 3 | 15 | 10 | 0.78 | npe | counts | npe | — |
| Holographic display | 0 | 86 | 41 | 0.78 | npe | counts | leak | — |
| E Ink | 2 | 26 | 5 | 0.74 | npe | counts | off-by-one | — |
| Volumetric display ⚠ counts said npe | 0 | 61 | 6 | 0.63 | race | judge (override) | race | — |
| Plasma display ⚠ counts said leak | 0 | 113 | 1 | 0.50 | off-by-one | judge (override) | off-by-one | — |
| TFT LCD | 0 | 25 | 1 | 0.38 | leak | counts | npe | — |
| Cathode ray tube | 2 | 5 | 0 | 0.35 | off-by-one | judge | off-by-one | — |
| MicroLED | 0 | 3 | 2 | 0.28 | npe | judge | npe | — |
| Electrowetting | 0 | 10 | 0 | 0.20 | heisenbug | counts | race | — |
| Field-emission display | 0 | 7 | 0 | 0.18 | leak | judge | leak | — |
| Fog display | 0 | 6 | 0 | 0.16 | heisenbug | judge | heisenbug | — |
| Quantum dot display | 0 | 1 | 1 | 0.16 | leak | judge | leak | — |
| Digital light processing | 0 | 0 | 2 | 0.16 | npe | judge | npe | — |
| Electroluminescent display | 0 | 5 | 0 | 0.15 | leak | judge | leak | — |
| STN display | 1 | 0 | 0 | 0.13 | race | judge | race | — |
| Dot-matrix display | 0 | 3 | 0 | 0.12 | leak | judge | leak | — |
| Liquid crystal on silicon | 0 | 2 | 0 | 0.09 | npe | judge | npe | — |
| Vacuum fluorescent display | 0 | 2 | 0 | 0.09 | npe | judge | npe | — |
| In-plane switching | 0 | 2 | 0 | 0.09 | leak | judge | leak | — |
| Storage tube | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Split-flap display | 0 | 1 | 0 | 0.06 | race | judge | race | — |
| Twisted nematic field effect | 0 | 1 | 0 | 0.06 | npe | judge | npe | — |
| Fiber-optic display | 0 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| 3LCD ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Nixie tube | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| Flip-disc display ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Surface-conduction electron-emitter display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transflective liquid-crystal display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ferroelectric liquid crystal display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blue phase mode LCD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dynamic scattering mode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Segmented liquid-crystal display ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Eidophor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Heliodisplay ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grating light valve ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Interferometric modulator display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Virtual retinal display ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Liquid vapor display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Scotophor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Skiatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Charactron | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| Chromatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Penetron ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beam-index tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Aiken tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dekatron ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nimo tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Magic eye tube ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Trinitron ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Gyricon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Guest-host display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phosphorescent organic light-emitting diode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Crystal LED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flying-spot store ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Quintrix ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lightguide display ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Plasma display (counts said leak, now off-by-one), Volumetric display (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## display-technology
_Name a display technology_

Works on my machine:
- [ ] Nixie tube
- [ ] E Ink
- [ ] Split-flap display
- [ ] E-ink
- [ ] DLP
- [ ] e-ink
- [ ] VFD
- [ ] electrowetting
- [ ] other: 

Bit Flip:
- [ ] Scotophor
- [ ] Skiatron
- [ ] Charactron
- [ ] Chromatron
- [ ] Gyricon
- [ ] electrowetting
- [ ] split-flap display
- [ ] SED
- [ ] Tektronix storage tube
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 17 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 15 |
| aliases | done | 16 |
| recall | failed | 68 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## display-technology
_Name a display technology_

Works on my machine:
- [ ] Nixie tube
- [ ] E Ink
- [ ] Split-flap display
- [ ] E-ink
- [ ] DLP
- [ ] e-ink
- [ ] VFD
- [ ] electrowetting
- [ ] other: 

Bit Flip:
- [ ] Scotophor
- [ ] Skiatron
- [ ] Charactron
- [ ] Chromatron
- [ ] Gyricon
- [ ] electrowetting
- [ ] split-flap display
- [ ] SED
- [ ] Tektronix storage tube
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 17 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 15 |
| aliases | done | 16 |
| recall | failed | 0 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-11-30 22:18 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): VA, PALC, Neon segment display, Self-scan panel, Electrochromic display, Ch-LCD, ZBD.
- Folded into an existing answer as an alias (3): CNT-FED -> Field-emission display, AFFS -> In-plane switching, PLS -> In-plane switching.
- Rejected to design/inbox-rejected/display-technology.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-01 03:11 UTC (Sonnet; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (1): Light-emitting polymer display -> OLED.
- Rejected to design/inbox-rejected/display-technology.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-04 05:09 UTC (Sonnet; precision check 2/2)

- Accepted into their suggested tiers as (auto), no source names them (2): Mini-LED, Numitron.
- Folded into an existing answer as an alias (1): Super AMOLED -> OLED.
- Rejected to design/inbox-rejected/display-technology.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:09 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Indiglo (Indiglo is a Timex brand name for an electroluminescent backlight, a product trademark rather than a technology name; it is the product-family name for electroluminescent lighting. Under the scope spec, product-family names people use for the technology are accepted, but Indiglo is a brand of watch backlighting, not a display making an image. Reject as a brand/backlight.))

- Accepted into their suggested tiers as (auto), no source names them (21): Blue phase LCD, Liquid-crystal light valve, ALiS, Autostereoscopic display, CRT projector, Carbon nanotube field-emission display, Digital Microshutter Display, Electroluminescent quantum dots (QD-EL), Ferroelectric LCD (FLCD), LED, Laser projection, Laser-powered phosphor display, Light field display, Light-emitting electrochemical cell, Magic lantern, Organic light-emitting transistor, QD-LED, Super LCD, Thick-film dielectric electroluminescent, Reflective LCD, Transflective LCD.
- Folded into an existing answer as an alias (7): LED-backlit LCD -> liquid-crystal display, Digital paper -> E Ink, Flexible OLED -> OLED, Liquid crystal -> liquid-crystal display, Swept-volume display -> volumetric display, TFT -> TFT LCD, Digital micromirror device -> Digital light processing.
- Rejected to design/inbox-rejected/display-technology.md: 6.
- Left for you in the Inbox: 23 (22 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:27 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): 9-segment (A bare variant of the segment display kind (seven-, nine-, fourteen- and sixteen-segment). It is a spelling of a numbered subtype and not a distinct technology name; the segment display entry covers it.))

- Accepted into their suggested tiers as (auto), no source names them (14): Film-type patterned retarder (FPR), Fourteen-segment display, Holographic screen, Indiglo, LCD projection, Laser Phosphor Display, Laser TV, Quantum dot, Sixteen-segment display, MicroTiles, 7-segment, Autostereoscopic, Lenticular display, Retinal projection.
- Folded into an existing answer as an alias (2): Electroluminescent -> electroluminescent display, TFT IPS -> in-plane switching.
- Rejected to design/inbox-rejected/display-technology.md: 5.
- Left for you in the Inbox: 18 (17 unsure, 1 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:25 UTC (Sonnet; precision check 8/10, second sample 2/3; flagged (stayed in the Inbox): LCD rear-projection (Listed on Comparison of display technology, but it is an LCD-based projection TV product type, a variant of LCD/projection rather than its own technology.); Quattron (Sharp's marketing name for a four-colour LCD subpixel scheme (adds yellow), a product feature rather than a distinct display technology.); 9-segment (A 9-segment display is a segment layout of character display, not a distinct display technology; the technology is e.g. LED, VFD or LCD. Evidence is only a Display device page mention. Too niche and not a technology name, so it is not a member.); below 90%: nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/display-technology.md: 1.
- Left for you in the Inbox: 52 (51 unsure, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:40 UTC (Sonnet; its 17 unsure to Opus, which answered 17; precision check 9/10; flagged (stayed in the Inbox): Tactile electronic display (Refreshable braille/tactile output, not a technology that makes a visual image; generic descriptive phrase and plural alias from a list.))

- Accepted into their suggested tiers as (auto), no source names them (46): Bistable LCD, Nipkow disk, Computer-generated holography, Hologram, LCD rear-projection, Light valve, Spatial light modulator, Stereoscopic, Time-multiplexed optical shutter, Vane display, 14-segment, 16-segment, 9-segment, Electroluminescence, PenTile, 7JP4, Active shutter 3D, Alternate Lighting of Surfaces, Aperture grille, Calligraphic projection, Diamond Vision, Digital planar holography, Displair, Field-induced polymer electroluminescent, Field-sequential color, HR3D, IZ3D, Iconorama, Infitec, LED film, Liquid Fidelity, Low-temperature polycrystalline silicon, Mechanical television, Multi-primary color display, NXTPAPER, Parallax barrier, Perovskite light-emitting diode, Polarized 3D system, Quattron, RealD 3D, Scophony, SmartSlab, Super Fine TFT, Telechrome, Triniscope, Vector display.
- Folded into an existing answer as an alias (1): FD Trinitron -> cathode ray tube.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/display-technology.md: 3.
- Left for you in the Inbox: 2 (1 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:22 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): Tactile electronic display, Burroughs Self-Scan, MVA, OCB, PDLC, PVA, Passive-matrix LCD, SXRD, Shadow-mask CRT.
- Folded into an existing answer as an alias (2): PLED -> OLED, TFEL -> electroluminescent display.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/display-technology.md: 0.
- Left for you in the Inbox: 1 (0 unsure, 0 proposed aliases, 1 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 00:52 UTC (Sonnet; its 40 unsure to Opus, which answered 40; precision check 9/10; flagged (stayed in the Inbox): LTPO (LTPO is a TFT backplane technology that drives OLED panels rather than a display technology that makes the image itself. It is listed on the OLED page only as a component, so it is a neighbouring concept.))

- Accepted into their suggested tiers as (auto), no source names them (32): CromaClear, Diamondtron, Dual-cell LCD, Electrofluidic display, Laser beam scanning, Lixie display, Memory LCD, Micro-OLED, NanoCell, Pepper's ghost, Persistence of vision display, Photonic crystal display, QNED, Quick Response Liquid Powder Display, SiPix, Talaria projector, Tandem OLED, Telescopic pixel display, Triluminos, Trivision, Waveguide display, Additron tube, Eight-segment display, Geer tube, Computer-generated holographic display, Mini-LED backlit LCD, Neon lamp, Plasmonic display, Quantum-dot LED (QD-LED), Rear-projection display, TDEL, QD-LCD.
- Folded into an existing answer as an alias (19): CSTN -> STN display, Dynamic AMOLED -> OLED, E Ink Carta -> E Ink, E Ink Gallery -> E Ink, E Ink Kaleido -> E Ink, E Ink Pearl -> E Ink, E Ink Spectra -> E Ink, E Ink Triton -> E Ink, FSTN -> STN display, MLA OLED -> OLED, Neo QLED -> QLED, P-OLED -> OLED, Blue Phase -> liquid-crystal display, Electric paper -> E Ink, Electromechanical flip-dot display -> flip-disc display, Ink -> E Ink, Light-emitting capacitor -> electroluminescent display, Radar CRT -> cathode ray tube, Flexible OLED (FOLED) -> OLED.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/display-technology.md: 61.
- Left for you in the Inbox: 9 (6 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:12 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (8): Electronic paper (e-paper) -> E Ink, OLEDoS -> Micro-OLED, Talaria -> Talaria projector, CRT (cathode ray tube) -> cathode ray tube, Additron -> Additron tube, IMOD (interferometric modulator display) -> interferometric modulator display, Nine-segment display -> Eight-segment display, Rear-projection -> Rear-projection display.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/display-technology.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

## Precision sample

20/20 sampled answers are members (100%); 16/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-30 22:19 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/display-technology.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Charactron; Nixie tube): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 60, pass B kept 66 of 1419 harvested lines |
| obvious coverage | PASS | 18/18 obvious answers accepted |
| head recall | PASS | head 33/34 common and mid probe answers playable (97%); all depths 51/55 (93%); 4 Inbox-only, 0 added to the Inbox; misses: Light-emitting polymer display, Blue phase LCD, Liquid-crystal light valve, Bistable LCD (design/recall/display-technology-probe.md) |
| link coverage | PASS | 47/74 answers have an article (0 found now) (64%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 16/20 with acceptable tier |
| answer count | PASS | 74 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 12 | 12 |
| Memory leak | 13 | 13 |
| Race condition | 21 | 21 |
| Heisenbug | 21 | 21 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

Source gaps (report only, adopting a source is the owner's call): 4 listed answers the bank lacks; 10 proposed sources exist (design/source-audit/display-technology.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Charactron**: A real 1950s shaped-beam CRT that projected pre-formed character stencils, so almost nobody would name it, yet it is well documented.
- **Works on my machine: Nixie tube**: Glowing numeral tubes with a cult following in retro and clock-building circles, a famous oddity that show-offs reach for to sound like hardware nerds.

Contenders:

- Bit Flip: Scotophor: A real phosphor that holds a dark image rather than emitting light, but it is a material name that few people would type.
- Bit Flip: Skiatron: A real dark-trace CRT built on scotophor, verifiable but far too obscure to be a crowd-pleaser.
- Bit Flip: Chromatron: A real 1950s colour tube that used focusing wires instead of a shadow mask, rare enough to be exotic but documented.
- Works on my machine: Split-flap display: Clattering departure boards with a strong nostalgia and in-joke appeal, though less of a show-off reach than the Nixie tube.
- Works on my machine: E Ink: Widely known as e-reader paper, so it is safe rather than clever, and most players would name it without thinking.
- Works on my machine: Vacuum fluorescent display: A retro glowing-green display found in old hi-fi and car stereos, recognisable to enthusiasts but not a famous story.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## display-technology
_Name a display technology_

Works on my machine:
- [ ] Nixie tube
- [ ] E Ink
- [ ] Split-flap display
- [ ] E-ink
- [ ] DLP
- [ ] e-ink
- [ ] VFD
- [ ] electrowetting
- [ ] other: 

Bit Flip:
- [ ] Scotophor
- [ ] Skiatron
- [ ] Charactron
- [ ] Chromatron
- [ ] Gyricon
- [ ] electrowetting
- [ ] split-flap display
- [ ] SED
- [ ] Tektronix storage tube
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 17 |
| filter | done | 51 |
| compare | done | 0 |
| escalate | done | 25 |
| merge | done | 15 |
| aliases | done | 21 |
| recall | done | 0 |
| links | done | 0 |
| precision | done | 27 |
| search | done | 0 |
| report | running |  |
