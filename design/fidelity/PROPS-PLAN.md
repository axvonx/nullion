# 3D props: the plan (draft, 2026-12-24; not started, waits for the owner's yes)

Decided by the owner on 2026-12-24 (picks: `ideas/props-critters.json`):
- A prop stays in its place and has no face. A critter has a face or limbs and does something.
- **Wakes up:** prop and critter are one thing, made once; it stands there as the prop and wakes on days the critter is drawn.
- **Comes to it:** the critter turns up and uses the prop; the thing they share is made once.
- Four critters become props (corner waiter, ladder, three nets, endless roll); five get a face (`ideas/h24`).
- No new critters until the owner says so.

Order inside each layer: 1. props no critter covers; 2. props shared with a critter, made together with it; 3. props whose idea a critter already tells in another picture (these can wait).
The sorting comes from a model reading descriptions (`ideas/lib/overlap_props.py`), checked by eye only for group 2. Runtime, Kernel and Ring −1 have pilot props (`props3t/`): check them against their full lists. One entry per prop: its Field Manual page, or its name in the code where it has none; copies borrowed by other layers are not listed.

| Filed under | 1. First | 2. With its critter | 3. Can wait |
|---|---|---|---|
| application | Exec Grid, Pinboard, Ping Box, Power Brick, Progress Drum, The Balanced Tree, Theme Palette, Z-Order Pileup, mail, printer | Push Chime |  |
| bandgap | Avalanche Fuse, Fermi Sight-Glass, Positive Absence, Recombination Diode, Ripple Tank, Valence Viaduct | Phantom Wall | Dopant Shaker, Promotion Prism |
| browser | Above the Fold, Box-Model Dolls, DOM Bonsai, Frame Seismograph, Preflight Turnstile, Repaint Roller, Service-Worker Pager, Shadow-DOM Screen | Third-Party Crumb |  |
| bus-fabric | Credit Clicker, Descriptor Carousel (PCIe), Fabric Patchbay, IOMMU Tollbooth, MMIO Pigeonhole, MSI-X Tapper, Root Complex, TLP Capsule |  | Hot-Plug Latch |
| bytecode | Async Promise, Boxed Values, Branch Switch, Bytecode Metronome, Constant Cubbies, Event Loop, Finalizer Queue, Frame Runner, Hash Map, Lexical Closure, Offset Caliper, Opcode Punch, Parse Tree, Reference Counter, Syntax Bonsai, The Collector, Token Guillotine, Turing Spool, Weak Reference | Bytecode Interpreter | Operand Dispenser |
| cmos | Complementary Tub, Dielectric Sandwich, Electromigration Void, Metal Busbar Rack, Metal Manhattan, Planarizing Platen, Quartz Reticle, Wafer Microprobe |  | FinFET Cell |
| drivers | Binary Blob, COM1 Port, DIP Switch, DMA Channel, Descriptor Carousel, Expansion Backplane, Key Matrix, MMIO Register Rack, NVMe Cartridge, PCIe Slot, PS/2 Rodent, Spinning Rust, Third-Try Plug, Twisted Ribbon, Wave Watcher, Whirlwind, eth0 Card, knifeswitch | Silicon Heart | hotplug |
| ept | Cached Address Stamp, DMA Switchstand, Fault Tape Reel, Interrupt Canister, Page Walker, Root Pointer Plaque, Translation Matrix, Two-Level Mail Sorter |  |  |
| firmware | ACPI Power Relay, Boot Selector Dial, Cipher Sentinel, Dual-BIOS Guard Switch, Firmware Capsule, JTAG Header, Option ROM, POST Card, PXE Keystone Jack, ROM Rack, Reset Switch, SOIC Clip, Save Icon Relic, The Master Key, Variable Chest, Vault Keeper | CMOS Cell | POST Beeper, Pre-Boot Terminal |
| internet | AS Milestone, Abyssal Trunkline, BGP Signpost, DNS Rolodex, Datagram Parcel, Default Gateway, Download Arrow, Epoch Calendar, Eventual Cloud, Manila Inode, Modal Dialog, Pasteboard, Peering Exchange, Query Loupe, Small Ben, TLS Cipher Drum, Toast Pop, Video Player | Eternal Spinner, Recycle Goblin | Undo Spike |
| jit | Hot Key Hook, Many-Way Dial, Mid-Run Switch, Register Anvil, Spark Reel, Virtual Table |  | Hotspot Hearth, Uncommon Trap, Warmup Bellows |
| kernel (pilot) | Boiler Core, Buddy Rack, Cgroup Locker, Dijkstra Signal, Dmesg Spooler, Epoll Annunciator, Four-Level Folio, Interrupt Bell, Lock Ness, NUMA Span, PSI Barometer, Slab Tray, Syscall Table, TLB Rolodex, The Watchdog, dentry, elevator, sysrq |  | Jiffy Metronome, Oops Stone, Round-Robin Wheel, VFS Manifold |
| kernel-arch | Core Telegraph, Interrupt Flag, Memory Barrier, Ring Turnstile, Swap Interlock, Unmaskable Flare, Vector Annunciator, Vector Rolodex |  | Busy Wheel, Grace-Period Switch |
| kernel-block | bio, plug, split, tagboard, wbt | pallet |  |
| kernel-entry | Capability Keyring, Ioctl Valve Manifold, Ptrace Periscope, Uaccess Inspection Desk, vDSO Pneumatic Tube |  | Syscall Gatehouse, Syscall Sieve |
| kernel-mm | pagecache, swaptank, writeback | reclaim | readahead |
| kernel-sched | balance, idle, nice, rrwheel, switchto |  | vruntime |
| kernel-vfs | FD Ticket Dispenser, dentry drawer, eloop, fileops, inode rack, pathwalk, superblock |  | VFS Mount Signpost |
| kthread-kabin | antlers, hearth anchor, kettle, lantern, pine, rocker, stump, woodpile |  |  |
| landauer | Demon's Trapdoor, Fin Radiator, Landauer Horizon, Last Shannon, Phase Bellows, Szilard Cylinder, kT Thermometer |  | Ballistic Pendulum, Bomb Calorimeter |
| libraries | ABI Wax Seal, AVL Balance, Archivist’s Inkwell, Autoloader Cart, Dot-A Archive, Dot-C Crates, Linker Loom, Locale Globe, Manpage Lectern, Pkg-Config Tag, Static Archive Bundle, Static Binder, The Cache Rolodex, The Hourglass, The Include Aisle, The Libc Codex, Thread Bobbin, bookdrop | Card Catalogue | Deprecation Stamp, Diamond Dependency, The Dlopen Dumbwaiter |
| linker | ABI Caliper, ELF Header Canister, GOT Key-Rack, PLT Jump-Jack, RPATH Signpost, Relocation Splicer, Symbol Switchboard |  | Deferred Resolver |
| litho | Alignment Reticle, Bitwise Mask, Photoresist Trench, Ruled Grating, Silicon Lattice, Spin Coater, Wafer Boat |  | Silicon Boule |
| me-minix-kern | Drop Annunciator, Endpoint Jack, Grant Token, Priority Ratchet, Reincarnation Bell, Ring Carousel, Tanenbaum Switch |  | Driver Bell, Pneumatic Tube |
| me-minix-user | Escapement Watchdog, Packet Manifold, Pneumatic Dispatch, Port 16992 Dispenser, Process Timeclock, VFS Rotary Index |  | Amber Terrarium, Out-of-Band Intercom, Reincarnation Crank |
| microcode | camshaft, fdiv, fuse, patchram, seal |  | cartridge |
| ring-1 (pilot) | EPT Trip Breaker, Posted-IRQ Annunciator, SR-IOV Manifold, The Symmetry Gate, VM-Exit MSR Dial, VMENTRY Threshold, vCPU Cartridge, vmxon |  | EPT Gear Translator |
| ring-2 | Echo Pinion, Frozen TSC, Latched Pulse, Mid-Cascade, Null Spectrum, Paused Fiber, Preempted Avalanche, SMI Pin Latch, Skewed Chrono, Stopped Metronome, TSEG Barricade, Trap Hook, Unresolved Bit, b2port, clock, smbase, smrr |  | SMRAM Ledger, Suspended Splash |
| ring-3 | Alignment Mark, Capacitor Bank, Clock Pulser, Gold Bondwire, HECI Chute, Hardware Strap, Hidden Beacon, Mask ROM, Microprobe Needle, PLL Multiplier, Quartz Oscillator, Thermal Diode, Through-Hole Vias, bga, fusebank, microswitch |  | AMT Sidecar, Gatekeeper FET |
| rtl | Bucket-Brigade Rack, Clock H-Tree, Clocked Latch, Logic Probe Bench, NAND Press, Signal Switcher, State Drum, Truth Pegboard |  | Carry Abacus |
| runtime (pilot) | Bump Dispenser, Dirty Card Rack, Heap Scaffold, Intern Key Board, Reclamation Furnace, The Racing Bars, Tri-Color Signal, profiler | Safepoint Whistle | Eden Nursery, alarm |
| slab-spa | bamboo, basin, bucket, candle, fountain, gong, incense, lantern, mat, oil, pillow, pool anchor, robe, rocks, sauna, screen, slab, slippers, stool, teapot, towels |  |  |
| smram | D_OPEN Keyway, RSM Latch, SMBASE Compass, SMI Dispatch Desk, SMI# Klaxon, TSEG Bulkhead | One-Way Latch | Save-State Drawer, TSEG Vault Door |
| uarch | Brass Arithmometer, Outbox Card Tray, Page-Flipper Index, Pigeonhole Tag Rack, Quartz Crystal Canister, Quick-Draw Cubby |  | In-Order Ticket Rail, Instruction Pipeline, Switchman's Lever |
| userspace | Domain Socket, Env Tag Rack, Fork Signpost, Journal Ticker, Mmap Cistern, PID Ticket Dispenser, Packet Firewall, Process Skyline, Select Junction, Signal Pennant, Stdout Hydrant, Syscall Booth, Teletype Terminal, Usage Meter, swaptrunk, ulimit, velvet | Shipping Container | Daemon Postbox, Init Spire, Unix Pipe |
| vmm | All-Seeing Lens, Balloon Compactor, Boot Cartridge, Checkpoint Shutter, DMA Gatekeeper, Machine Emulator, Null-Modem Plug, Passthrough Coupler, Ring Conveyor, Sandbox Sphere, Soft-Bridge Hub, The Twin Masks, VMCALL Uplink, Watchdog Bell | Balloon Pump, Phantom PCI, State Polaroid, Trap-and-Emulate | Live-State Transfer, Matryoshka Hypervisor, Virtio Belt Chute |
