# Scope: Name a physical component or part found inside a desktop computer case
id: computer-component · by: claude (draft: the owner may veto any line)

A physical, identifiable hardware part that sits inside a desktop computer's case, current or historical: a board, chip, card, drive, module, cooling part, power part, internal connector or soldered electronic component. It may be fitted by a user or soldered down at the factory. Name the kind of part, not a brand or product model. Software, firmware, functional blocks inside a chip and anything that normally sits outside the case do not count.

## Sub-kinds
- core boards and processors: motherboard, CPU, daughterboard, backplane
- memory: RAM, DRAM, DIMM, SIMM, ROM chip, BIOS chip, cache chip, COAST module
- expansion cards: graphics card (GPU), sound card, network card (NIC), modem card, capture card, RAID controller, riser card
- chips: chipset, northbridge, southbridge, Super I/O, clock generator, TPM, real-time clock, math coprocessor
- storage drives: hard drive (HDD), SSD, optical drive, floppy drive, tape drive
- power and board electronics: power supply (PSU), VRM, CMOS battery, capacitor, resistor, inductor, MOSFET, crystal oscillator
- cooling: heatsink, CPU cooler, case fan, heat pipe, water block, pump, radiator
- internal connections: CPU socket, PCIe slot, DIMM slot, front-panel header, SATA port, jumper, DIP switch, SATA cable, ribbon cable

## In
- GPU, graphics card and video card: one answer, in here even though graphics cards have their own category.
- Hard drive, hard disk and HDD: one answer. SSD and optical drive also count.
- DRAM, under memory. PSU is the same answer as power supply.
- Northbridge, southbridge and chipset, including historical ones.
- Abbreviations, full names and common aliases count as the same answer (NIC and network card, RAM and memory).
- Chips and electronic components soldered to a board, including discrete transistors such as MOSFETs.
- Heatsink, case fan and other cooling hardware.
- Internal sockets, slots, headers, jumpers and cables.
- Internal speaker (PC speaker, beeper), power switch and front-panel LED.
- Obsolete parts once found inside desktop cases.

## Out
- ALU, FPU as an on-die unit, control unit, registers, CPU core and integrated graphics as a block: parts of a chip's design, not separate components. A separate math coprocessor chip is in.
- Cache as on-die L1, L2 or L3: not a separate part. A discrete cache chip or COAST module is in.
- External peripherals: keyboard, mouse, monitor, printer, webcam, external speakers, external drives, USB flash drive.
- Cables outside the case: power cord, HDMI cable, external USB cable.
- External-facing ports (USB, HDMI, Ethernet, audio jack): these belong to computer ports. Internal headers and slots are in.
- Software and firmware: operating system, kernel, driver, BIOS or UEFI as code. The BIOS chip is in.
- Thermal paste and thermal pads: applied materials, not parts.
- Screws, standoffs, cable ties and dust: mounting hardware and incidentals.
- The case itself, its panels and drive bays: the container, not a part inside it.
- Brand and product names (GeForce RTX 4090, Ryzen 7): name the kind of part.

## Examples
- off-by-one: CPU, RAM, motherboard, GPU, power supply
- npe: hard drive, SSD, case fan, heatsink, sound card, network card
- leak: CMOS battery, chipset, optical drive, capacitor, PCIe slot
- race: northbridge, southbridge, VRM, riser card, jumper, CPU socket
- heisenbug: Super I/O, crystal oscillator, COAST module, math coprocessor, clock generator
