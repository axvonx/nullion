# Scope: Name a CPU socket
id: cpu-socket · by: claude (draft: the owner may veto any line)

The socket a processor seats into on a motherboard, named by its socket name or platform name (LGA 1700, AM4, Socket 7, sTRX4), across x86 desktop, server, workstation and historical platforms. Chipsets, CPUs, memory slots, expansion slots and package-type names do not count.

## Sub-kinds
- Intel desktop: LGA 775, LGA 1150, LGA 1151, LGA 1200, LGA 1700, LGA 1851
- Intel server and HEDT: LGA 1366, LGA 2011, LGA 2011-3, LGA 2066, LGA 3647, LGA 4677
- Intel Pentium 4 and Pentium III era: Socket 370, Socket 423, Socket 478, Socket 603, Socket 604, Socket 771
- AMD desktop: Socket 462 (Socket A), AM2+, AM3+, FM2, AM4, AM5
- AMD server and workstation: Socket 940, Socket F, Socket G34, Socket C32, SP3, SP5, TR4, sTRX4, sTR5, sWRX8
- Early x86: Socket 4, Socket 5, Socket 7, Super Socket 7, Slot 1 is out (see Out)
- Socket names used for other CPU families, such as Socket J (LGA 771) or Socket M
- Mobile and low-power: Socket AM1, Socket FM1, Socket G1, Socket rPGA988B

## In
- Any CPU socket by its official name, whether it is the number ("Socket 7"), the letter-number form ("LGA 1700") or the platform name ("AM4").
- Named variants of one socket, when the variant is how people say it ("Socket 462" for Socket A, "Super Socket 7").
- Sockets from any vendor's documented platform, current or historical, including sockets documented in a vendor's datasheet or the kernel or firmware source.

## Out
- Slot 1, Slot A and Slot 2: edge-connector cartridge slots, not sockets.
- Chipsets and platform controllers: Z790, B650, X570, the Intel PCH.
- CPU models and families: Core i7, Ryzen 7 5800X, Xeon, Opteron.
- Package-type names alone: PGA, LGA, BGA, OLGA, FCBGA.
- Memory and expansion sockets: DIMM, SO-DIMM, PCIe slot, M.2.
- Soldered BGA packages in laptops and embedded boards, which have no socket.
- One board's physical instance of a socket ("CPU1 socket", "the socket on this board") and socket pin counts or pinouts.
- Cooler mounting brackets and retention kits.

## Examples
- off-by-one: AM4, LGA 1151, LGA 775, AM5, LGA 1700
- npe: Socket 7, Socket 370, Socket A, LGA 2011, TR4
- leak: sTRX4, SP3, AM2+, Socket 423, LGA 3647
- race: Socket 940, Socket 603, Socket F, Socket J, sWRX8
- heisenbug: Socket 604, Socket 771, Socket C32, Socket G34, LGA 1366
