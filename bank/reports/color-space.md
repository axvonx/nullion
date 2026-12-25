# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: color space.

## color-space

57 candidates; 43 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| sRGB | 1 | 1 | 27 | 0.80 | npe | counts | off-by-one | — |
| CIELAB | 0 | 26 | 18 | 0.80 | npe | counts | off-by-one | — |
| IPT | 0 | 1 | 1 | 0.55 | race | judge | race | — |
| CIELUV | 0 | 3 | 0 | 0.40 | womm | pin | npe | — |
| Oklab | 0 | 0 | 5 | 0.40 | womm | pin | leak | — |
| ACES | 0 | 0 | 1 | 0.15 | leak | judge | leak | — |
| Adobe RGB (1998) | 0 | 0 | 1 | 0.15 | npe | judge | npe | — |
| Apple RGB | 0 | 0 | 1 | 0.15 | leak | judge | leak | — |
| ColorMatch RGB | 0 | 0 | 1 | 0.15 | race | judge | race | — |
| DCI-P3 | 0 | 0 | 1 | 0.15 | npe | judge | npe | — |
| Rec. 2020 | 0 | 0 | 1 | 0.15 | npe | judge | npe | — |
| CAM16-UCS | 0 | 0 | 1 | 0.15 | race | judge | race | — |
| ProPhoto RGB | 0 | 0 | 1 | 0.15 | npe | judge | npe | — |
| Adobe Wide Gamut RGB ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Best RGB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beta RGB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Canon Cinema Gamut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DCDM XYZ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Display P3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Don RGB 4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ECI RGB v2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ekta Space PS 5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rec. 709 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Nikon N-Gamut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NTSC ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| PAL/SECAM ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Panasonic V-Gamut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PLASA ANSI E1.54 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Russell RGB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMPTE 240M ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SMPTE-C ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CAM02-UCS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CIE UCS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CIE UVW ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DIN99 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hdr-CIELAB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hdr-IPT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hunter Lab ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ICaCb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IgPgTg | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Jzazbz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OSA-UCS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sUCS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Wide Gamut RGB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CIE RGB ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| DaVinci Wide Gamut ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| DJI D-Gamut ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EBU 3213-E ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ITU-R BT.470 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Max RGB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| P3-D65 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Xtreme RGB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CIE xyY ⚠ no evidence | 1 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Hunter Rdab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ProLab ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ragoo 2021 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Yrg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: PAL/SECAM (Two distinct TV colour encodings joined by a slash, not one named kind. The alias pal_secam is an identifier, not a name. Keep PAL and SECAM as separate entries if they are wanted.), ICaCb (I cannot confirm this as an established colour space name, and the rule says to reject when unsure it exists.).

## Pipeline report

Generated 2026-11-27 22:58 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/color-space.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (IgPgTg; Oklab, CIELUV): the owner vets them
- scripts/bank/obvious-draft/color-space.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| obvious coverage | PASS | 30/30 obvious answers accepted |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 37/73 answers have a verified link (51%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 73 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 2 | 0 |
| Null pointer exception | 22 | 22 |
| Memory leak | 8 | 8 |
| Race condition | 17 | 17 |
| Heisenbug | 18 | 18 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 1.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## color-space
_Name a color space_

Works on my machine:
- [ ] Oklab
- [ ] CIELUV
- [ ] Display P3
- [ ] CAM16-UCS
- [ ] ICaCb
- [ ] Ekta Space PS5
- [ ] other: 

Bit Flip:
- [ ] Jzazbz
- [ ] IgPgTg
- [ ] DIN99
- [ ] Russell RGB
- [ ] Don RGB 4
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 13 |
| harvest | done | 3 |
| filter | done | 44 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 7 |
| obvious | done | 33 |
| dupes | done | 0 |
| links | done | 19 |
| precision | done | 22 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:10 UTC (Sonnet; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): ICtCp.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/color-space.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 05:12 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): SECAM (SECAM is an analog TV broadcast system/standard, not a color space per se; the colour-science file pal_secam is an RGB colourspace named PAL/SECAM, so SECAM alone is an alias/partial of that, and tier of null pointer exception is too common.))

- Accepted into their suggested tiers as (auto), no source names them (32): British Standard Colour, CIECAM02, CAM16, CIE 1931 color space, CIE 1964 color space, CMY, ColorADD, Coloroid, HCL, HSLuv, LMS, Munsell color system, NTSC-J, Natural Color System, Ostwald color system, PCCS, RYB, Rec. ITU-R BT.2100, TSL, CIE 1964 UVW, Wide-gamut RGB, YCoCg, YDbDr, ECI-RGB, iCAM, sYCC, xvYCC, TSL color space, CIE 1976 UCS, Hexachrome, YJK, CIECAM16.
- Folded into an existing answer as an alias (2): HSL and HSV -> HSL, RGBA -> RGB.
- Rejected to design/inbox-rejected/color-space.md: 4.
- Left for you in the Inbox: 15 (13 unsure, 2 titles to name, 0 clash with a tiered name).

### 2026-12-07 12:41 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (67): NCS, Pantone Matching System, RAL, DIC Color Guide, Federal Standard 595, HKS color system, Spot Matching System, CAM02-LCD, CAM02-SCD, CAM16-LCD, CAM16-SCD, ACES2065-1, ACEScc, ACESproxy, ARRI Wide Gamut 3, ARRI Wide Gamut 4, Blackmagic Wide Gamut, Rec. 2020 (BT.2020), Rec. 709 (BT.709), Cinema Gamut, Dragon Color, Dragon Color 2, EBU Tech 3213-E, ERIMM RGB, FilmLight E-Gamut, F-Gamut, F-Gamut C, H.273 Generic Film, NTSC 1987, GoPro Protune Native, RED Color, RED Color 2, RED Color 3, RED Color 4, RED Wide Gamut RGB, Sharp RGB, Sony S-Gamut, Sony S-Gamut3, Sony S-Gamut3.Cine, Sony Venice S-Gamut3, Venice S-Gamut3.Cine, Izazbz, ACEScct, ARRI LogC3, Apple Log, Canon Log, Canon Log 2, Canon Log 3, Cineon, F-Log, F-Log2, RED Log3G10, Log3G12, Mi Log, N-Log, OPPO OLog, Panalog, REDLog, REDLogFilm, S-Log, S-Log2, S-Log3, V-Log, Viper Log, LLog, Log3G10, rg chromaticity.
- Folded into an existing answer as an alias (3): YDbDr (SECAM) -> YDbDr, YUV (PAL) -> YUV, DCI-P3 D65 -> DCI-P3.
- Rejected to design/inbox-rejected/color-space.md: 35.
- Left for you in the Inbox: 57 (54 unsure, 3 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:32 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): PAL, SECAM, Log3G10 encoding, DCI-P3+, SMPTE ST 2084, Adams chromatic valence color space, Hybrid log-gamma, LMS color space, Practical Color Coordinate System.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/color-space.md: 3.
- Left for you in the Inbox: 51 (48 unsure, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 01:25 UTC (Sonnet; its 27 unsure to Opus, which answered 27; precision check 8/10, second sample 3/6; below 90%: every accepted line reviewed (0 more, 0 more flagged); flagged (stayed in the Inbox): PAL-M (PAL-M is a Brazilian analog TV system, not a color space; tier 'Race condition' is also off. No source line names it.); Protune (Protune is GoPro's capture mode; the listed item is a log decoding function (log_decoding_Protune), not a color space itself, though it's a log encoding curve; ambiguous, treated as function/curve so rejected.); Kim 2009 (colour.XYZ_to_Kim2009 is a function for the Kim et al. 2009 color appearance model, not a color space. Functions never count.); Iab (colour.models.XYZ_to_Iab is a function for a generic Iab opponent-type model, not a distinct named color space. The name is too generic, and the evidence is a function and a disambiguation page.); Hunt (colour.XYZ_to_Hunt is a function for the Hunt color appearance model, not a color space. Functions never count, and the Wikipedia article 'Hunting' is a namesake.))

- Accepted into their suggested tiers as (auto), no source names them (11): Precise Color Communication (PCC), ATD95, Hellwig 2022, IPT Ragoo 2021, LLAB, Nayatani95, RLAB, UCS, ZCAM, BT.470 525, BT.470 625.
- Folded into an existing answer as an alias (18): G18 Rec.709 Scene -> Rec. 709, G22 Adobe RGB Scene -> Adobe RGB (1998), G22 ACES AP1 Scene -> ACES, G22 Rec.709 Scene -> Rec. 709, Linear Adobe RGB Scene -> Adobe RGB (1998), Linear CIE XYZ D65 Scene -> CIE XYZ, Linear P3-D65 Scene -> DCI-P3, Linear Rec.2020 Scene -> Rec. 2020, Linear Rec.709 Scene -> Rec. 709, sRGB AP1 scene -> ACES, sRGB P3 D65 scene -> Display P3, sRGB Rec.709 scene -> sRGB, ITU-R BT.2100 HLG -> Rec. 2100, ITU-R BT.2100 PQ -> Rec. 2100, colour.models.log_encoding_ERIMMRGB -> ERIMM RGB, ARIB STD-B67 -> Hybrid log-gamma, BT.2100 HLG -> Hybrid log-gamma, BT.2100 PQ -> SMPTE ST 2084.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/color-space.md: 13.
- Left for you in the Inbox: 9 (6 unsure, 0 proposed aliases, 3 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 22:58 UTC (Sonnet; its 29 unsure to Opus, which answered 29; precision check 8/10, second sample 6/10; below 90%: every accepted line reviewed (30 more, 7 more flagged); flagged (stayed in the Inbox): FOGRA52 (FOGRA52 is a printing characterization data set/ICC profile (PSO Uncoated v3), not a color space itself.); iCAM06 (iCAM06 is an image color appearance model, not a color space per se, though listed on the color appearance model page; it's a model rather than a space.); Hunt model (A color appearance model, not a color space; sources are empty, and it is a model rather than a space or encoding.); GRACoL (A print characterization/specification (a press standard with reference data), not a color space itself. Source lines are empty.); CAM16-JMh (A coordinate form of the CAM16 color appearance model's JMh representation; a variant of CAM16 rather than a distinct entry.); OKLrCh (Polar (cylindrical) form of OKLab with corrected lightness (Lr); a variant of Oklab/OKLCh rather than a distinct kind.); D-Log (DJI's log transfer curve/encoding, not a color space proper; it is a gamma/log curve, and the evidence is only from memory.); ISCC–NBS (A color-naming system (ISCC–NBS System of Color Designation), not a color space or encoding mapping values to color.); Adobe RGB (1998) linear (Linear-light variant of Adobe RGB (1998) (a98_rgb_linear); alias/variant of an existing entry, not a new one.); Linear sRGB (Variant of sRGB (same primaries, linear transfer), so an alias of sRGB rather than a new entry; Off-by-one tier is also too common.); Linear ProPhoto RGB (Linear-light variant of ProPhoto RGB; an alias or variant of another answer.); Linear Rec. 2020 (Linear-light variant of Rec. 2020; an alias or variant of another answer.); Display P3 Linear (Linear variant of Display P3 (same primaries, linear transfer); a variant of another answer, not a distinct entry.))

- Accepted into their suggested tiers as (auto), no source names them (37): PAL-M, Protune, CIECAM97s, Cubehelix, DIN 6164, DKL, Extended sRGB, FOGRA27, FOGRA39, FOGRA51, Generic RGB, HCT, HPLuv, HSP, I1I2I3, Japan Color 2001, LogC4, MacLeod-Boynton, Okhsl, Okhsv, SWOP, XYB, YCCK, lαβ, opYCC, DIN99o, Hellwig JMh, helmgen, Helmlab, JzCzhz, CIE LCh(uv), MSH, OKLrab, oRGB, Rec. 2100 HLG, Rec. 2100 PQ, sRGB linear.
- Folded into an existing answer as an alias (20): HDR10 (SMPTE ST 2084) -> Rec. 2100, Linear Display P3 -> Display P3, YCoCg-R -> YCoCg, YIQ (NTSC) -> YIQ, YPbPr (MAC) -> YPbPr, HSL P3 -> HSL, HSL Rec.2020 -> HSL, Lab D65 -> CIELAB, LCh P3 -> CIELCh, LCh Rec.2020 -> CIELCh, LCh sRGB -> CIELCh, LCh (D65) -> CIELCh, OKLCH (Rec. 2020) -> Oklab, Rec. 2020 OETF -> Rec. 2020, Rec. 2100 linear -> Rec. 2100, Rec. 709 OETF -> Rec. 709, XYZ absolute D65 -> CIE XYZ, XYZ D50 -> CIE XYZ, CIE XYZ D65 -> CIE XYZ, zcam_jmh -> ZCAM.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/color-space.md: 7.
- Left for you in the Inbox: 27 (22 unsure, 0 proposed aliases, 5 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:10 UTC (Sonnet; its 3 unsure to Opus, which answered 3; precision check 2/4; flagged (rejected): CRPC6 (A CGATS 21 reference printing condition (characterization dataset), not a color space or encoding; akin to the excluded profile names. Evidence is a model suggestion and source lines reading 'None'.); GRACoL 2006 (Kept from memory; a print specification and characterization dataset used through ICC profiles, not a color space.))

- Accepted into their suggested tiers as (auto), no source names them (2): DaVinci Intermediate OETF, Extended Linear sRGB.
- Folded into an existing answer as an alias (3): Japan Color 2001 Coated -> Japan Color 2001, helmgenlch -> helmgen, Helmlab Metric -> Helmlab.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/color-space.md: 17.
- Left for you in the Inbox: 5 (0 unsure, 0 proposed aliases, 5 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
