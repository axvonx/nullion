# Judged: systems / hardware / networks slice (38 mined candidates)

Ranked by: playable head + deep tail, clean source, distance from the live bank (which is already systems-heavy).
Overlap was checked by grepping `bank/*/*.md` for the examples below. Most strong ideas in this slice are already
round-2 proposals (cloud-provider, ml-framework, microcontroller / single-board-computer, firewall, vpn,
integrated-circuit). The mined evidence doesn't change any of them, so they are listed under Dropped, not repeated.

- [ ] **1. Name a system on a chip** · `system-on-chip` · hardware-security-history · entry 2 · ~250
  - head: Apple M1, Snapdragon, Exynos, Tegra, Apple A17
  - tail: Kirin 9000 → Allwinner A20 → Rockchip RK3399 → Amlogic S905 → OMAP4430 → BCM2835
  - Bit Flip: Qualcomm MSM7201A (it ran the first Android phone, the HTC Dream) · Works on my machine: BCM2835 (the Raspberry Pi's chip, an insider pick typed by people who have read /proc/cpuinfo)
  - source: Category:ARM-based systems on chips. Also the Wikipedia lists of Snapdragon, MediaTek, Exynos, Apple silicon, Tegra and Kirin chips, the linux-sunxi wiki, and the SoC names in the Linux device trees (`arch/arm64/boot/dts/<vendor>/`, e.g. `rk3399.dtsi`, `sun7i-a20.dtsi`). The device trees give a clean, deep source that includes RISC-V SoCs (JH7110, K210).
  - why: everyone owns one and knows their phone's or Mac's chip. The tail goes through cheap tablets, set-top boxes and hobby boards, and the Linux kernel holds hundreds of names.
  - risks: (1) A line or a model? "Snapdragon" vs "Snapdragon 8 Gen 3". Accept both, and rule up front how lines are tiered. (2) Scope fight with live `microprocessor` (its gloss is "a single-chip CPU", which Apple M1 arguably fits; it holds none today). Rule that SoCs go here. (3) vs live `arm-core`: cores are IP (Firestorm, Cortex-A72) and SoCs are chips, so the line is clean; 0 shared examples. (4) Round-2 `single-board-computer` (the Raspberry Pi board vs its BCM2835 chip) and `microcontroller` (ESP32 and RP2040 are MCU-class SoCs: rule MCUs out). (5) Round-2 `semiconductor-company`: a player who types only "Qualcomm" gets nothing here. (6) Churn: new Apple and Qualcomm chips every year, but that only adds answers. Overlap: 0/14 examples appear in the live bank.
  - mined: Category:ARM-based systems on chips · 53 members · head 21510 · covered 2%

- [ ] **2. Name a computer terminal (the hardware)** · `hardware-terminal` · hardware-security-history · entry 4 · ~120 · *(re-scoped from mined "DEC hardware")*
  - head: VT100, VT220, IBM 3270, Teletype Model 33, ADM-3A
  - tail: VT52 → Wyse 60 → Tektronix 4014 → Hazeltine 1500 → IBM 2741 → Datapoint 3300
  - Bit Flip: Datapoint 3300 (a glass teletype whose maker's next machine, the Datapoint 2200, set the design of the Intel 8008 and so of x86) · Works on my machine: none
  - source: Category:DEC hardware (the VT series), Category:Computer terminals, vt100.net's manuals. The cleanest source is ncurses' `terminfo.src`: hundreds of real terminal models, each named and dated, so membership is almost free.
  - why: lore programmers still live with: vi's hjkl and ~ come from the ADM-3A keyboard, ANSI escapes from the VT100, `$TERM` and `tty` from the Teletype. It is history, not trivia about specs.
  - risks: a thin head beyond VT100 and 3270; entry 4. It is a twin of round-2 `workstation` (also "a weak head for players"): run at most one. Brand overlap: Wyse, Hazeltine, TeleVideo, Datapoint and Teletype are in live `defunct-computer-company` as companies, so decide whether a bare brand scores here (cross-tag). Live `terminal-emulator` has x3270 and xterm (emulators, not hardware: a clean line). Scope: rule printing terminals (ASR-33, DECwriter) in, and thin clients (Sun Ray) and videotex (Minitel, likely in round-2 `pre-web-online-service`) out. Overlap: 0/12 examples score as terminals in the live bank.
  - mined: Category:DEC hardware · 67 members · head 776 · covered 19% (dec-computer 5: the computers, not the terminals)

- [ ] **3. Name a circuit design or simulation program** · `eda-tool` · hardware-security-history · entry 3 · ~150
  - head: KiCad, LTspice, Eagle, Logisim, Fritzing
  - tail: Altium Designer → OrCAD → Quartus → Vivado → ModelSim → gEDA → Magic
  - Bit Flip: Magic (Berkeley's 1980s VLSI layout editor, still used for open-source chip tape-outs today) · Works on my machine: none
  - source: Category:Electronic design automation software. Also Wikipedia's "Comparison of EDA software", "List of free electronics circuit simulators" and "List of HDL simulators", the FPGA vendors' toolchains, and Debian's `electronics` section (popcon gives a popularity signal for tiers).
  - why: covers hobby electronics (KiCad, Fritzing), CS coursework (Logisim) and real chip design (Virtuoso, Design Compiler). A real tail, and a hardware-meets-software corner the bank lacks: it has the languages (`hardware-description-language`) but not the tools.
  - risks: a thin head for pure software players (entry 3). Keep the HDLs out: they are live `hardware-description-language` (23 of the mined EDA category's covered members are HDLs). SPICE is in live `domain-specific-language` and Yosys in live `compiler` (cross-tags). Tinkercad also fits round-2 `3d-modeling-software`. Vendor names (Cadence, Synopsys, Mentor) are companies: decide whether a bare vendor scores. Overlap: 2/16 examples (SPICE, Yosys).
  - mined: Category:Electronic design automation software · 86 members · head 3510 · covered 7% (+ Category:Electronic design automation · 352 · head 7377 · covered 12%)

## Dropped

- Video game console clones → small (31); its cheat devices (Game Genie, GameShark, Action Replay) belong to round-2 `console-accessory`, and the clone consoles to live `video-game-console`.
- Cloud computing providers → same as round-2 `cloud-provider`. The mined members are parent companies (Google, Amazon, Dell, IBM), so they don't settle the IaaS/PaaS/CDN fuzz; no change.
- Robots → off-theme: robotics and fiction (R.U.R., gynoids, CIWS weapons), not computing; real vs fictional scope fuzz.
- Robotics → noise (people, deaths, Kalman filter); no named kind.
- ARM-based systems on chips → kept as #1 (`system-on-chip`).
- Distributed computing architecture → a concept soup (Download, Data center, Cloudflare); no kind.
- Embedded systems → noise; the kind inside it (ESP32, MCUs, boards) is round-2 `microcontroller` / `single-board-computer`, and 20% is covered (operating-system 109).
- Firmware → 23% covered (bootloader 14, operating-system 13, live acpi-table); the UEFI protocol was rejected before.
- Free software for cloud computing → small (44), a mixed bag (Jellyfin, Nextcloud, Kubernetes); the useful part is round-2 `cncf-project`.
- Analog computers → mostly not named (0.51), off-theme (astrolabe, slide rule, RC circuits), thin head.
- Optical computer storage → 30% covered by live `removable-storage` (28 answers): a near-duplicate.
- Neural network software → same as round-2 `ml-framework`. The mined category is small (39, head 1268) and mixes in architectures (AlexNet, VGGNet), which are live `neural-network-architecture`; no change.
- Wireless sensor network → LoRa, Zigbee and Z-Wave are live `network-protocol` / `ieee-802-standard` ground (29% covered); small (62).
- Electric battery → not computing (Volta, BYD, CATL).
- Networking hardware → mostly vendors; defunct-computer-company already holds 46; round-2 `semiconductor-company` takes the rest.
- Application-specific integrated circuits → accelerator jargon (TPU, NPU, GPU) is a short, generic list; the chips are #1, `gpu-microarchitecture` and `microprocessor`.
- Integrated circuits → same as round-2 `integrated-circuit` (and `sound-chip`); the mined members are noise (Moore's law, MOSFET, memory shortage); no change.
- Electronic design automation (the concept category) → merged into #3; the rest is concepts (SAT, Karnaugh map) and HDLs (live).
- Fault-tolerant computer systems → mixed concepts; 21% covered (error-code 42); RAID levels alone are too few.
- Peripheral Component Interconnect → live `bus-standard` / `computer-port` (22% covered, the whole head).
- Non-volatile memory → live `memory-technology`; mostly physics noise (Electron, Pauli exclusion).
- DEC hardware → re-scoped into #2 (terminals); the computers are live `dec-computer`.
- Transistors → device types (MOSFET, BJT, JFET), a short list of physics, not named things.
- Smart grid → off-theme (utilities, standards bodies), small.
- Printed circuit board manufacturing → a concept soup (JTAG, DMA, FR-4); chip packages (DIP, BGA) are too few and touch live `cpu-socket`.
- Plasmonics → physics, not computing.
- Image scanners → small (32), generic concepts; Project Panama is a news story.
- Wide area networks → protocols (live `network-protocol`) plus noise (Base64, Usenet, novels).
- Application programming interfaces → "an API" is not a kind with a boundary; its parts are live `graphics-api`, `win32-api-function` and round-2 `web-api`.
- Network service → a concept soup (Email, Comcast, Emoticon); its named parts are `network-protocol` / `unix-daemon`.
- Application layer protocols → near-duplicate: network-protocol already holds 107, plus file-sharing and instant-messenger.
- Computer network security → its playable kinds are round-2 `firewall` / `vpn` and live `penetration-testing-tool`; the rest is news (2014 leak).
- Microsoft application programming interfaces → a cut by vendor across graphics-api, win32-api-function, programming-language and template-engine (the shape the owner dropped for apache-project).
- Network architecture → near-duplicate: network-protocol already holds 162 (26% covered).
- Network management → live `monitoring-system` plus unix-command tools (ping, Wireshark); concepts (Subnet, CIDR).
- Routers (computing) → router OSes (Cisco IOS, Junos, RouterOS, OpenWrt, DD-WRT, pfSense, VyOS: 7/7 checked) are all in live `operating-system`; router models and brands are too few.
- Network layer protocols → live `network-protocol` (20% covered, the whole head: IPv4, IPv6, ICMP, NAT).
