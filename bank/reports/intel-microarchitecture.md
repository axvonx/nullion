# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Intel.

## intel-microarchitecture

33 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Skylake | 7 | 16 | 45 | 1.00 | off-by-one | counts | off-by-one | — |
| Haswell | 2 | 12 | 48 | 0.92 | off-by-one | counts | off-by-one | — |
| Sandy Bridge | 4 | 9 | 15 | 0.89 | off-by-one | counts | off-by-one | — |
| Cascade Lake | 1 | 6 | 24 | 0.79 | npe | counts | leak | — |
| Nehalem | 5 | 7 | 5 | 0.76 | off-by-one | judge | off-by-one | — |
| Broadwell ⚠ counts said npe | 0 | 11 | 15 | 0.74 | race | judge (override) | race | — |
| Ivy Bridge | 2 | 3 | 12 | 0.66 | npe | counts | npe | — |
| Ice Lake ⚠ counts said npe | 1 | 4 | 12 | 0.66 | race | judge (override) | race | — |
| Alder Lake | 5 | 4 | 2 | 0.60 | npe | judge | npe | — |
| Westmere | 0 | 1 | 3 | 0.28 | leak | judge | leak | — |
| Tiger Lake | 3 | 1 | 0 | 0.27 | race | judge | race | — |
| Kaby Lake | 2 | 0 | 1 | 0.21 | leak | judge | leak | — |
| Coffee Lake | 0 | 0 | 4 | 0.20 | leak | judge | leak | — |
| P6 | 5 | 0 | 0 | 0.20 | leak | judge | leak | — |
| Larrabee | 0 | 2 | 0 | 0.18 | bitflip | pin | heisenbug | — |
| Comet Lake | 1 | 0 | 1 | 0.16 | leak | judge | leak | — |
| Golden Cove | 1 | 0 | 1 | 0.16 | race | judge | race | — |
| Cooper Lake | 0 | 0 | 1 | 0.09 | race | judge | race | — |
| Goldmont | 0 | 0 | 1 | 0.09 | npe | judge | npe | — |
| Whiskey Lake | 0 | 0 | 1 | 0.09 | leak | judge | leak | — |
| Cannon Lake | 1 | 0 | 0 | 0.08 | leak | judge | leak | — |
| Nova Lake | 1 | 0 | 0 | 0.08 | race | judge | race | — |
| Panther Lake | 1 | 0 | 0 | 0.08 | race | judge | race | — |
| Silvermont | 1 | 0 | 0 | 0.08 | npe | judge | npe | — |
| Bonnell ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Goldmont Plus | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Gracemont | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Lion Cove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetBurst ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Penryn | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Sunny Cove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tremont ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Willow Cove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Broadwell (counts said npe, now race), Ice Lake (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## intel-microarchitecture
_Name an Intel microarchitecture_

Works on my machine:
- [ ] Gracemont
- [ ] Larrabee
- [ ] Penryn
- [ ] Goldmont Plus
- [ ] Cooper Lake
- [ ] Whiskey Lake
- [ ] other: 

Bit Flip:
- [ ] Willow Cove
- [ ] Cooper Lake
- [ ] Goldmont Plus
- [ ] Larrabee
- [ ] Penryn
- [ ] Gracemont
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 0 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 17 |
| obvious | done | 13 |
| recall | failed | 66 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:31 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/intel-microarchitecture.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Larrabee; Penryn, Gracemont, Goldmont Plus): the owner vets them
- scripts/bank/obvious-draft/intel-microarchitecture.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 33, pass B kept 33 of 325 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/intel-microarchitecture-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | PASS | 56/65 answers have a verified link (86%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 65 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 9 | 9 |
| Memory leak | 11 | 11 |
| Race condition | 19 | 19 |
| Heisenbug | 17 | 17 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## intel-microarchitecture
_Name an Intel microarchitecture_

Works on my machine:
- [ ] Gracemont
- [ ] Larrabee
- [ ] Penryn
- [ ] Goldmont Plus
- [ ] Cooper Lake
- [ ] Whiskey Lake
- [ ] other: 

Bit Flip:
- [ ] Willow Cove
- [ ] Cooper Lake
- [ ] Goldmont Plus
- [ ] Larrabee
- [ ] Penryn
- [ ] Gracemont
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 44 |
| harvest | done | 0 |
| filter | done | 56 |
| compare | done | 0 |
| escalate | done | 13 |
| merge | done | 17 |
| obvious | done | 13 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 29 |
| precision | done | 21 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:12 UTC (Sonnet; precision check 0/2; flagged (stayed in the Inbox): Meteor Lake (Intel's codename for a client processor platform (the Core Ultra Series 1 SoC), not a core microarchitecture. The scope excludes platforms. The only evidence is a same-titled Wikipedia article, and the names of its cores (Redwood Cove, Crestmont) are the designs that should be named instead. Specialist-level tier is plausible.); Lunar Lake (Intel's codename for a low-power client platform (Core Ultra Series 2), not a core microarchitecture. The scope excludes platforms. The only evidence is a same-titled Wikipedia article, and its cores (Lion Cove, Skymont) are the designs that should be named instead. Specialist-level tier is plausible.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (16): Meteor Lake, Lunar Lake, Amber Lake, Arrow Lake, Cougar Cove, Coyote Cove, Darkmont, Diamond Rapids, Emerald Rapids, Granite Rapids, Palm Cove, Panther Cove, Quark, Raptor Cove, Saltwell, Tukwila.
- Folded into an existing answer as an alias (3): Broadwell-E -> Broadwell, Comet Lake-W -> Comet Lake, Skylake-X -> Skylake.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 4.
- Left for you in the Inbox: 43 (43 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Cedar Mill, Kittson, Presler, Sapphire Rapids, Sierra Forest, Silverthorne, Smithfield, Wildcat Lake, iAPX 432, Core.
- Folded into an existing answer as an alias (3): Bonnell Saltwell -> Bonnell, Coffee Lake Refresh -> Coffee Lake, Gemini Lake Refresh -> Goldmont Plus.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 0.
- Left for you in the Inbox: 36 (36 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-18 01:59 UTC (Sonnet; its 35 unsure to Opus, which answered 35; precision check 2/10, second sample 0/10; below 90%: every accepted line reviewed (9 more, 0 more flagged); flagged (stayed in the Inbox): Clarkdale (Westmere-based desktop product/die codename, not its own core design.); Bloomfield (Die/product codename for Nehalem-based Core i7-900, not a separate core design; the core is Nehalem.); Lakefield (Hybrid SoC product codename combining Sunny Cove and Tremont cores; not a core design.); Harpertown (Xeon product codename on the Penryn/Core microarchitecture, not a core design itself.); Tulsa (Xeon 7100 die/product codename on NetBurst, not a distinct core design.); Dempsey (Xeon product/die codename on the NetBurst core, not a distinct microarchitecture.); Apollo Lake (SoC/platform codename built on Goldmont; the core design is Goldmont (the article redirects there), so it is an alias.); Elkhart Lake (Tremont-based Atom SoC platform codename; the core design is Tremont.); Lynnfield (Lynnfield is the Nehalem-based desktop Core i5/i7 product codename; the design is Nehalem.); Arrandale (Arrandale is a mobile processor (Westmere-based) product codename, not its own core design; the microarchitecture is Westmere. Listed on the Wikipedia microarchitecture list but as a die/product variant.); Woodcrest (Woodcrest is the Xeon 5100 server product codename using the Core microarchitecture, not a distinct core design.); i860 (The i860 is a RISC processor, not an x86 core design in the intended sense; it is a product line, not a named microarchitecture codename in the Intel CPU core lineage the category covers.); Kentsfield (Kentsfield is the quad-core Core 2 product (two Conroe dies); the microarchitecture is Core, so it is a product/die codename.); Clarksfield (Clarksfield is the mobile quad-core Nehalem product codename, not a distinct core design; microarchitecture is Nehalem.); Cedarview (Cedarview is the Atom platform/die (Saltwell core) for netbooks; the core design is Saltwell, so this is a product/platform variant.); Diamondville (Diamondville is an Atom die/product codename using the Bonnell core; the design is Bonnell, so out as a die variant.); Gainestown (Gainestown is the Nehalem-EP Xeon 5500 server product codename, not a separate core design.); Gulftown (Gulftown is the 6-core Westmere die/product codename (Core i7-980X); the microarchitecture is Westmere, so it is a die variant.))

- Accepted into their suggested tiers as (auto), no source names them (11): Beckton, Centerton, Clovertown, Dunnington, Gemini Lake, Jasper Lake, Lincroft, Wolfdale, XScale, Yorkfield, i960.
- Folded into an existing answer as an alias (4): P54C -> P5, Arrow Lake-U -> Arrow Lake, Panther Cove X -> Panther Cove, Enhanced Pentium M -> Yonah.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 3.
- Left for you in the Inbox: 18 (18 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 05:34 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 4/5; flagged (stayed in the Inbox): Gallatin (Gallatin was a Pentium 4 Extreme Edition core variant (Northwood-derived, Xeon MP), a die/SKU variant rather than a distinct microarchitecture; not clearly a separate design. Unsure, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (4): Knights Hill, Lakemont, Mendocino, Tillamook.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 0.
- Left for you in the Inbox: 19 (19 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:19 UTC (Sonnet; its 397 unsure to Opus, which answered 270; precision check 6/10, second sample 7/10; below 90%: every accepted line reviewed (20 more, 8 more flagged); flagged (stayed in the Inbox): Covington (Codename for the first Celeron (Pentium II-based, no L2 cache) core, a product variant of Deschutes rather than a distinct core design. Evidence is model memory plus a codename list. Not a separate microarchitecture.); Cranford (Codename for a Xeon MP server processor SKU/platform (Pentium 4 Netburst Xeon MP, Cranford), a product on the Nocona/Prescott core rather than its own core design.); Montpelier (Itanium 2 Montecito-based platform/product codename (Montvale/Montecito-era DP Itanium), not a core design of its own. Listed only on a codename list.); Potomac (Codename for a Xeon MP product based on Pentium 4 Netburst (Cranford successor with L3 cache), a product variant, not a distinct core design.); Intel Core (A brand name, which is out of scope. The microarchitecture itself is Merom/Conroe, covered by other entries.); Intel i960 (A separate RISC processor family and ISA, not a named x86 core microarchitecture codename.); Cloverview (A Clover Trail SoC or platform codename. The core is Saltwell, and it is not on the microarchitectures list.); Deerfield (Deerfield was a planned/cancelled Xscale/IXP or Itanium-related product codename (Deerfield Itanium 2 low-voltage SKU), a product variant rather than a distinct core design; the Wikipedia page is a disambiguation.); Dixon (Dixon was a Pentium MMX mobile module/Tillamook-based cache variant (Pentium II PE with on-die L2), a product/package variant rather than a named core design; the Wikipedia page is a disambiguation.); Paxville MP (Paxville MP is a Xeon MP product/SKU variant of the Paxville core. It is a variant of another entry, not a separate design.); Cotulla (Cotulla was the StrongARM SA-1110-based XScale/ARM chip codename (Intel PXA210/PXA250 family), not an x86 core design in the intended sense; it is an ARM design, so fails the scope that treats named Intel core designs. The Wikipedia hit is about a Texas town.); Cascades (Cascades is a Pentium III Coppermine-based Xeon/platform codename, not a core design; the Wikipedia hit is a disambiguation page. The Cascades core was Coppermine; this is a product/SKU name.); Paxville DP (Paxville DP is a Xeon dual-core product/SKU variant of the Paxville core (NetBurst Smithfield-class). It is a platform-specific variant, not a separate design; any real entry would be Paxville.); Intel i860 (The i860 is a RISC processor product line, a distinct architecture rather than a named Intel x86 core codename. It is listed as a microprocessor, not under Intel microarchitectures, and 'Intel i860' is a product name.); Pentium (Pentium is a brand/product name, which the scope excludes. The original design is P5, which is a separate entry; Pentium (original) is the category article title, but the bare brand name is out.))

- Accepted into their suggested tiers as (auto), no source names them (25): Apollo Lake, Arrandale, Bloomfield, Cedarview, Clarkdale, Clarksfield, Dempsey, Diamondville, Elkhart Lake, Gainestown, Gulftown, Harpertown, Kentsfield, Lakefield, Lynnfield, Tulsa, Woodcrest, i860, Gallatin, Allendale, Montvale, P55C, Timna, Whitefield, Pineview.
- Folded into an existing answer as an alias (42): Drake -> Deschutes, Fanwood -> Madison, Foster -> Willamette, Irwindale -> Prescott, Jayhawk -> Tejas, Nocona -> Prescott, Paxville -> Prescott, Prestonia -> Northwood, Tanglewood -> Tukwila, Tanner -> Katmai, Amber Lake Y -> Amber Lake, Arrow Lake Refresh -> Arrow Lake, Arrow Lake-H -> Arrow Lake, Arrow Lake-HX -> Arrow Lake, Arrow Lake-HX Refresh -> Arrow Lake, Arrow Lake-S Refresh -> Arrow Lake, Aubrey Isle -> Knights Ferry, Auburndale -> Nehalem, Broadwell-EP -> Broadwell, Broadwell-Y -> Broadwell, Ivy Bridge-E -> Ivy Bridge, Ivy Bridge-EN -> Ivy Bridge, Ivy Bridge-EP -> Ivy Bridge, Ivy Bridge-EX -> Ivy Bridge, Jasper Forest -> Nehalem, Kaby Lake-R -> Kaby Lake, Merom-L -> Merom, Meteor Lake-H -> Meteor Lake, Meteor Lake-PS -> Meteor Lake, Meteor Lake-U15 -> Meteor Lake, Meteor Lake-U9 -> Meteor Lake, Penryn-3M -> Penryn, Penryn-L -> Penryn, Penryn-QC -> Penryn, Prescott-2M -> Prescott, Sandy Bridge-E -> Sandy Bridge, Sandy Bridge-EN -> Sandy Bridge, Sandy Bridge-EP -> Sandy Bridge, Tejas and Jayhawk -> Tejas, Wolfdale-3M -> Wolfdale, Wolfdale-CL -> Wolfdale, Wolfdale-DP -> Wolfdale.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 361.
- Left for you in the Inbox: 142 (142 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:17 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/intel-microarchitecture.md: 15.
- Left for you in the Inbox: 127 (127 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
