# Scope: Name a hardware defect or design flaw
id: hardware-flaw · by: claude (draft: the owner may veto any line)

A named hardware defect or design flaw that affected many units of a product or chip family: a silicon bug or erratum, a soldering or packaging fault, a battery or power-delivery failure, or a mechanical or thermal design fault. The answer is the named incident or flaw (Red Ring of Death, Joy-Con drift, Antennagate, Pentium FDIV bug), not a single broken unit. Any vendor, era or kind of device counts, from CPUs and consoles to phones, drives and laptops. Software bugs and attacks that exploit speculative execution or side channels are not in scope.

## Sub-kinds
- CPU and chip errata: named silicon bugs and errata in processors and chipsets (Pentium FDIV bug, Pentium F00F bug, Cyrix coma bug, Cougar Point SATA bug, Raptor Lake Vmin instability)
- Solder, packaging and thermal failures: joints, bumps or heat that kill many units (Red Ring of Death, Nvidia GeForce 8 "bumpgate", Yellow Light of Death on PS3)
- Battery and power faults: cells or power connectors that overheat, swell or ignite across a product line (Galaxy Note 7 fires, Nvidia 12VHPWR melting connector)
- Mechanical and structural flaws: parts that wear, bend or break by design (Joy-Con drift, Bendgate, butterfly keyboard failures)
- Radio and antenna design flaws: reception lost through the physical design (Antennagate)
- Memory and storage cell flaws: DRAM or flash failing through cell design (Rowhammer, accepted as a DRAM cell-disturbance flaw; IBM Deskstar "Deathstar" drive failures)

## In
- Consumer product defects such as connectors, overheating, swelling batteries, bending or antenna faults, if they affected many units. One broken unit does not count.
- Named chip errata and silicon bugs, with their aliases: "Intel 6-series SATA bug" = Cougar Point; "13th/14th gen instability" = Raptor Lake Vmin.
- Rowhammer, as a physical DRAM cell-disturbance flaw (charge leaks between adjacent rows). Ruling is the recommended one and awaits the owner's confirmation.
- Xbox 360 overheating, as an alias of Red Ring of Death. Generic symptoms count only as aliases of a named incident.
- Recalls and class-action defects when the cause is in the hardware (Galaxy Note 7, MacBook butterfly keyboard).

## Out
- Speculative-execution and side-channel attacks (Spectre, Meltdown, cache side channels): these belong to cpu-side-channel-attack, and the prompt wording should say so.
- Pure software bugs, such as Heartbleed, and firmware or driver bugs with no hardware fault.
- System disasters whose cause is software or process, such as Therac-25 and Ariane 5.
- Generic symptoms with no named incident ("overheating", "bad solder", "dead pixels").
- A single failed unit, or a failure from misuse, wear or damage by the owner.
- Attacks on hardware that abuse correct behaviour rather than a physical flaw.

## Examples
- off-by-one: Red Ring of Death, Joy-Con drift, Antennagate, Pentium FDIV bug, Galaxy Note 7 fires
- npe: Bendgate, Pentium F00F bug, Yellow Light of Death, butterfly keyboard failures, Nvidia 12VHPWR melting connector
- leak: Rowhammer, IBM Deskstar "Deathstar", Nvidia bumpgate, Cougar Point SATA bug, Raptor Lake Vmin instability
- race: Cyrix coma bug, AMD Barcelona TLB bug, Intel Atom C2000 clock-signal failure, Intel Sandy Bridge-E VT-d erratum, Seagate 7200.11 firmware-and-drive failures
- heisenbug: Intel Skylake hyper-threading erratum, Pentium 4 Prescott thermal throttling, Apple 2011 MacBook Pro GPU failures, AMD Ryzen segfault bug, Sony PSP yellow-screen defect
