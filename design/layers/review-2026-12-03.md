# Endless layers: the kernel split, additions and names (2026-12-03)

Three sections, ranked by how much each decision changes later work: the kernel split first (it adds layers and
needs art), then candidate additions, then renames (text only). Inside a section, the most consequential or most
jarring item is first. `[x]` is Claude's recommendation. Tick, untick or write notes under any item, then tell
Claude: it changes nothing until you do. Rules behind this sheet are pinned in `docs/decisions.md` ("Machines, zones
and layer names").

Scope: the 29 Endless layers on the default machine (`x86_64-linux-gnu`). Daily's ten names are locked and
untouched. Layer ids don't change in any rename (the naming desk and the Field Manual key on them).

How the facts are known: the current names, thresholds and prop ids were read from `src/core/layers.ts` and
`src/layers/` on 2026-12-03. The kernel call path is from memory, not from a captured backtrace; capture one
(`/proc/<pid>/stack` of a blocked reader) before any of section A is built.

## A. Splitting "Kernel Core" along one request

The kernel is not layered, but one request through it is. The proposal follows a `read()` or `write()` that has to
wait for the disk. "Backtrace" is meant loosely: the block layer has already returned by the time the task sleeps,
so this is the request's journey, not one literal stack.

**One risk to decide first.** The zone's depth stays fixed (frames 605 to 1,035 today, pinned). Userspace plus three
kernel layers gives bands of about 105 frames. At depth 800 an answer pushes about 12.7 × its tier's frames
(`ENDLESS_FRAME_CURVE`): Race condition 63, Heisenbug 101, Bit Flip 165. With six kernel layers a band is about 55
frames, so one Race condition answer jumps a whole layer and a Bit Flip jumps three. Fewer, thicker layers are
skipped less.

- [x] **A1. Split it into five layers** (System call entry · Virtual file system · Memory management · Block layer ·
  Scheduler), then Interrupts as today. Bands of about 55 frames.
  - why: each is a place a kernel developer would name, each has props already drawn, and the order is the order a
    disk request meets them.
  - risk: thin bands (above); two new modules to draw (Virtual file system, Block layer), though the family prop
    pool (pinned 2026-12-03) is meant to carry most of that.
- [ ] **A2. A lighter split into three** (System call entry · File systems, holding VFS and the block layer · Memory
  and scheduling), then Interrupts. Bands of about 80 frames.
  - why: no thinner than today's bands by much, one new module.
  - risk: "Memory and scheduling" is a compound again, the thing the naming rule forbids.
- [ ] **A3. A separate Filesystem layer (ext4) between Virtual file system and Memory management.**
  - why: the journal is a good setting. Why not: a sixth band of about 45 frames, and it ties the layer to one
    filesystem.

The layers of A1, top to bottom, with the boundary label on the line above each and where today's props would go:

| Layer | Boundary | Today's props that belong there |
|---|---|---|
| System call entry (id `kernel-entry`) | `syscall` | `ke-gatehouse`, `ke-seccomp`, `ke-cred`, `ke-uaccess`, `ke-ptrace`, `ke-ioctl`, `ke-vdso`, `kr-systable`, `ka-syscall` |
| Virtual file system (new) | `vfs_read` | `kr-vfsmanifold`, `kr-dentry`, `ke-fdtable`, `ke-vfs-mount`, `kr-rolodex` |
| Memory management (id `kernel`) | `page fault` | `kr-pagetable`, `kr-buddyblocks`, `kr-slabtray`, `kr-rationbox`, `kr-numabridge` |
| Block layer (new) | `submit_bio` | `kr-elevator` |
| Scheduler (new) | `schedule()` | `kr-schedwheel`, `kr-metronome`, `kr-mutex`, `kr-semaphore`, `kr-watchdog` |
| Interrupts (id `kernel-arch`) | `IRQ` | `ka-idt`, `ka-apic`, `ka-apicbank`, `ka-nmi`, `ka-ipi`, `kr-irqbell` |

- [ ] **A4. Later: the run's seed picks the path** (file, network or page fault), so the kernel differs per run.
  - why: honest about the kernel being a graph, and replay variety. Why not now: three paths of art, and the
    variant mechanism it shares with machines is pinned as "not until a second machine is being drawn".

## B. Candidate additions

Each new layer is a module with a setpiece, critters, sound and 20 prop types, and thins its zone's bands.

- [x] **B1. Microcode,** between the ME's MINIX kernel and Microarchitecture.
  - why: a real, famous layer that is missing; the `μop` boundary label already sits on that line; it has stories
    (the Pentium FDIV fix, Spectre patches shipped as microcode).
  - risk: the deep silicon zone goes from six bands to seven.
- [ ] **B2. C library,** between Libraries and Dynamic linker.
  - why: it is where the `syscall` instruction lives. Why not: it sits beside "Libraries" and reads as a duplicate
    to most players.
- [ ] **B3. vDSO,** just above System call entry.
  - why: kernel code mapped into every process, so some calls never enter the kernel. Why not: `ke-vdso` already
    tells that story as a prop, and it would be a thin band.
- [ ] **B4. ACPI,** between UEFI and the virtual devices.
  - why: firmware bytecode the kernel interprets. Why not: `ACPI` is already the boundary label into Firmware.

## C. Renames

Rule (pinned): one noun phrase a practitioner would say, three words at most, no `&` or `/`; the detail that falls
off goes to the blurb or the boundary label. Sentence case, as Daily's "OS userspace" already is.

- [x] **C1. Kernel Entry & VFS Gate → System call entry.** The owner's. VFS is not at the entry.
- [x] **C2. Photolithography & Lattice → Silicon lattice.** Lithography is how the chip was made, not something
  under the transistors.
- [x] **C3. RTL & Logic Gates → Logic gates.** RTL is a description language.
- [x] **C4. Arch & Interrupt Core → Interrupts.** "Arch" is a source directory.
- [x] **C5. MEI / HECI Mailbox → Management Engine.** This is where Ring −3 begins; the mailbox is its door and
  suits the boundary label (`HECI`, today `ME`).
- [x] **C6. SMI Trap & Freeze → System Management Mode.** The SMI is the boundary, already labelled.
- [x] **C7. VMX Root Core → Hypervisor.** VMX root is Intel's name for where it runs; `VM exit` stays on the line.
- [x] **C8. Heap & GC → Garbage collector.**
- [x] **C9. CMOS & Metal Layers → Transistors.**
- [x] **C10. EPT & IOMMU → Extended page tables.** The IOMMU is a second thing; it can be a prop.
- [x] **C11. VMM & Virtual Devices → Virtual devices.**
- [x] **C12. SMRAM Vault (TSEG) → SMRAM.**
- [x] **C13. JIT & Inline Caches → JIT compiler.**
- [x] **C14. AST & Bytecode → Bytecode.**
- [x] **C15. PCIe / DMA Fabric → PCI Express.** `DMA` stays on the line.
- [x] **C16. Firmware / UEFI → UEFI.**
- [x] **C17. Dynamic Linker / ABI → Dynamic linker.**
- [x] **C18. Internet / BGP → Internet.**
- [x] **C19. Browser / Compositor → Browser.**
- [x] **C20. Bandgap & Tunneling → Band gap.**
- [x] **C21. ME MINIX 3 Userspace → MINIX 3 userspace; MINIX 3 Microkernel → MINIX 3 microkernel.**
- [x] **C22. Sentence case for the rest:** Device drivers, Landauer limit. Unchanged: Application, Libraries,
  OS userspace, Microarchitecture.
