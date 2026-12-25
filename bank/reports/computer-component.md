# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## computer-component

252 candidates; 67 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| RAM | 7342 | 74442 | 57022 | 1.00 | off-by-one | counts | off-by-one | — |
| sensor ⚠ counts said off-by-one | 1166 | 136554 | 30757 | 0.98 | leak | judge (override) | leak | — |
| CPU | 7366 | 32484 | 15512 | 0.94 | off-by-one | counts | off-by-one | — |
| push button ⚠ counts said off-by-one | 1975 | 42177 | 11727 | 0.94 | leak | judge (override) | leak | — |
| transformer ⚠ counts said off-by-one | 159 | 120110 | 97645 | 0.93 | race | judge (override) | race | — |
| low-dropout regulator ⚠ counts said off-by-one | 588 | 23615 | 11866 | 0.89 | leak | judge (override) | leak | — |
| FPGA ⚠ counts said npe | 304 | 26146 | 3506 | 0.83 | race | judge (override) | race | — |
| PC speaker | 123 | 17341 | 9094 | 0.83 | npe | counts | leak | — |
| LED | 817 | 3978 | 9633 | 0.82 | npe | counts | leak | — |
| fuse ⚠ counts said npe | 147 | 6995 | 15427 | 0.82 | race | judge (override) | race | — |
| CMOS battery | 322 | 12181 | 5114 | 0.81 | npe | counts | leak | — |
| relay ⚠ counts said npe | 95 | 24609 | 4305 | 0.80 | heisenbug | judge (override) | heisenbug | — |
| crystal oscillator ⚠ counts said npe | 64 | 18072 | 6081 | 0.79 | race | judge (override) | race | — |
| network card | 240 | 5594 | 1578 | 0.73 | npe | counts | npe | — |
| pin header ⚠ counts said npe | 2342 | 926 | 762 | 0.70 | race | judge (override) | race | — |
| DSP ⚠ counts said npe | 218 | 4442 | 731 | 0.69 | race | judge (override) | race | — |
| accelerator card | 68 | 2964 | 1804 | 0.68 | npe | counts | leak | — |
| integrated circuit | 165 | 3191 | 898 | 0.68 | npe | counts | npe | — |
| radiator ⚠ counts said npe | 4 | 6749 | 2935 | 0.66 | race | judge (override) | race | — |
| graphics card | 104 | 1697 | 1356 | 0.66 | npe | counts | off-by-one | — |
| microcontroller | 92 | 2036 | 1096 | 0.66 | npe | counts | leak | — |
| power supply | 246 | 2004 | 490 | 0.65 | npe | counts | off-by-one | — |
| SRAM | 53 | 4490 | 597 | 0.65 | npe | counts | leak | — |
| transistor | 31 | 4980 | 769 | 0.65 | npe | counts | npe | — |
| SSD | 44 | 2463 | 973 | 0.64 | npe | counts | npe | — |
| ASIC ⚠ counts said npe | 92 | 1980 | 706 | 0.64 | race | judge (override) | race | — |
| pump | 26 | 4276 | 791 | 0.64 | npe | counts | leak | — |
| socket ⚠ counts said npe | 1318 | 583 | 349 | 0.64 | race | judge (override) | race | — |
| connector | 287 | 951 | 506 | 0.63 | npe | counts | leak | — |
| VRAM | 134 | 307 | 2192 | 0.63 | npe | counts | leak | — |
| diode | 70 | 2604 | 445 | 0.63 | npe | counts | leak | — |
| rectifier ⚠ counts said npe | 2 | 3234 | 2739 | 0.62 | race | judge (override) | race | — |
| system on a chip ⚠ counts said npe | 30 | 2641 | 639 | 0.62 | race | judge (override) | race | — |
| NVDIMM ⚠ counts said npe | 139 | 630 | 596 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| capacitor | 10 | 4952 | 461 | 0.60 | npe | counts | leak | — |
| flash memory chip | 65 | 2302 | 278 | 0.60 | npe | counts | leak | — |
| resistor | 93 | 911 | 279 | 0.58 | npe | counts | leak | — |
| hard drive | 170 | 708 | 193 | 0.57 | npe | counts | off-by-one | — |
| CMOS RAM | 22 | 852 | 406 | 0.55 | leak | counts | race | — |
| NPU | 34 | 414 | 523 | 0.55 | leak | counts | race | — |
| memory controller | 161 | 310 | 227 | 0.55 | leak | counts | race | — |
| sound chip | 89 | 295 | 291 | 0.54 | leak | counts | leak | — |
| math coprocessor | 60 | 826 | 110 | 0.53 | leak | counts | leak | — |
| cache chip | 16 | 392 | 390 | 0.52 | leak | counts | race | — |
| MOSFET | 7 | 2680 | 84 | 0.51 | leak | counts | leak | — |
| embedded controller | 47 | 489 | 113 | 0.50 | leak | counts | race | — |
| inductor | 2 | 2228 | 155 | 0.50 | leak | counts | race | — |
| printed circuit board | 6 | 713 | 209 | 0.49 | leak | counts | npe | — |
| chipset | 156 | 171 | 85 | 0.49 | leak | counts | leak | — |
| AI accelerator | 2 | 408 | 404 | 0.48 | leak | counts | race | — |
| baseboard management controller | 37 | 286 | 64 | 0.46 | leak | counts | race | — |
| optical drive | 136 | 370 | 16 | 0.45 | leak | counts | npe | — |
| expansion card | 86 | 67 | 84 | 0.44 | leak | counts | npe | — |
| CXL memory expander ⚠ counts said leak | 70 | 93 | 65 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| network processor ⚠ counts said leak | 6 | 570 | 48 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| DPU ⚠ counts said leak | 9 | 188 | 106 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| DIMM | 115 | 70 | 41 | 0.42 | leak | counts | leak | — |
| photodiode ⚠ counts said leak | 2 | 565 | 68 | 0.42 | heisenbug | judge (override) | heisenbug | — |
| hardware monitoring chip | 150 | 114 | 21 | 0.42 | leak | counts | race | — |
| voltage reference ⚠ counts said leak | 9 | 631 | 24 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| operational amplifier ⚠ counts said leak | 0 | 838 | 84 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| motherboard ⚠ counts said leak | 152 | 52 | 33 | 0.41 | off-by-one | judge (override) | off-by-one | — |
| clock generator | 9 | 481 | 25 | 0.41 | leak | counts | race | — |
| UART | 210 | 40 | 32 | 0.41 | leak | counts | leak | — |
| secure cryptoprocessor | 17 | 153 | 48 | 0.40 | leak | counts | leak | — |
| disk controller | 21 | 101 | 53 | 0.40 | leak | counts | leak | — |
| High Bandwidth Memory | 2 | 103 | 178 | 0.39 | leak | counts | race | — |
| PROM | 7 | 96 | 98 | 0.39 | leak | counts | race | — |
| APU | 35 | 72 | 43 | 0.39 | leak | counts | race | — |
| supercapacitor | 0 | 739 | 55 | 0.39 | leak | counts | race | — |
| liquid cooling | 6 | 190 | 52 | 0.39 | leak | counts | npe | — |
| electric motor | 0 | 293 | 129 | 0.39 | leak | counts | race | — |
| sound card | 149 | 36 | 28 | 0.39 | leak | counts | npe | — |
| real-time clock | 76 | 82 | 20 | 0.39 | leak | counts | leak | — |
| EEPROM | 173 | 124 | 7 | 0.39 | leak | counts | leak | — |
| PMIC | 74 | 132 | 12 | 0.38 | leak | counts | race | — |
| solenoid ⚠ counts said leak | 0 | 247 | 114 | 0.38 | heisenbug | judge (override) | heisenbug | — |
| ROM chip | 31 | 61 | 39 | 0.38 | leak | counts | leak | — |
| PCIe slot | 66 | 82 | 12 | 0.37 | leak | counts | leak | — |
| registered memory | 40 | 45 | 27 | 0.36 | leak | counts | race | — |
| thermistor | 35 | 106 | 12 | 0.36 | leak | counts | race | — |
| power cable | 2 | 178 | 31 | 0.35 | leak | counts | leak | — |
| flash memory controller | 31 | 39 | 22 | 0.34 | leak | counts | race | — |
| interrupt controller | 222 | 15 | 12 | 0.34 | leak | counts | race | — |
| backplane | 13 | 169 | 8 | 0.34 | leak | counts | race | — |
| memory management unit ⚠ counts said leak | 8 | 54 | 29 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| magnetic-core memory | 3 | 55 | 47 | 0.33 | leak | counts | race | — |
| Hall-effect sensor ⚠ counts said leak | 0 | 204 | 33 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| jumper | 10 | 53 | 18 | 0.32 | race | counts | race | — |
| DIMM slot | 20 | 8 | 57 | 0.31 | race | counts | leak | — |
| laser diode | 0 | 299 | 16 | 0.31 | race | counts | race | — |
| floppy drive ⚠ counts said race | 88 | 30 | 5 | 0.31 | npe | judge (override) | npe | — |
| CPLD | 37 | 78 | 3 | 0.30 | race | counts | heisenbug | — |
| bus controller | 44 | 42 | 5 | 0.30 | race | counts | heisenbug | — |
| wireless network card ⚠ counts said race | 13 | 28 | 17 | 0.30 | npe | judge (override) | npe | — |
| programmable logic device | 4 | 55 | 17 | 0.30 | race | counts | heisenbug | — |
| thyristor | 0 | 190 | 15 | 0.29 | race | counts | heisenbug | — |
| TV tuner card | 139 | 50 | 1 | 0.29 | race | counts | leak | — |
| gate driver | 0 | 256 | 10 | 0.29 | race | counts | heisenbug | — |
| case fan ⚠ counts said race | 55 | 26 | 5 | 0.29 | npe | judge (override) | npe | — |
| host bus adapter | 135 | 15 | 4 | 0.29 | race | counts | race | — |
| DMA controller | 82 | 31 | 2 | 0.28 | race | counts | race | — |
| ZNS SSD | 1 | 87 | 12 | 0.28 | race | counts | heisenbug | — |
| Schottky diode | 0 | 148 | 11 | 0.27 | race | counts | heisenbug | — |
| Bluetooth module | 7 | 13 | 23 | 0.27 | race | counts | leak | — |
| fan speed sensor | 54 | 16 | 4 | 0.27 | race | counts | heisenbug | — |
| decoupling capacitor | 0 | 97 | 13 | 0.27 | race | counts | race | — |
| Micro Channel slot | 0 | 83 | 15 | 0.27 | race | counts | race | — |
| fan controller | 145 | 20 | 1 | 0.26 | race | counts | race | — |
| resistor network | 0 | 41 | 28 | 0.26 | race | counts | heisenbug | — |
| centrifugal fan | 0 | 53 | 21 | 0.26 | race | counts | heisenbug | — |
| potentiometer | 2 | 30 | 16 | 0.26 | race | counts | race | — |
| USB controller | 94 | 5 | 5 | 0.25 | race | counts | leak | — |
| card reader | 5 | 20 | 10 | 0.25 | race | counts | leak | — |
| northbridge | 187 | 8 | 1 | 0.24 | race | counts | race | — |
| JFET | 0 | 93 | 6 | 0.24 | race | counts | heisenbug | — |
| RAID controller | 29 | 7 | 6 | 0.24 | race | counts | leak | — |
| electrolytic capacitor | 0 | 102 | 5 | 0.23 | race | counts | race | — |
| keyboard controller | 11 | 13 | 6 | 0.23 | race | counts | heisenbug | — |
| Peltier cooler | 0 | 53 | 9 | 0.23 | race | counts | heisenbug | — |
| analog switch | 2 | 34 | 6 | 0.23 | race | counts | heisenbug | — |
| BIOS chip | 16 | 17 | 3 | 0.23 | race | counts | leak | — |
| read-and-write head | 5 | 13 | 9 | 0.23 | race | counts | race | — |
| heat pipe | 0 | 88 | 5 | 0.23 | race | counts | leak | — |
| watchdog timer | 68 | 7 | 2 | 0.23 | race | counts | heisenbug | — |
| heatsink ⚠ counts said race | 2 | 20 | 8 | 0.22 | npe | judge (override) | npe | — |
| SIPP | 0 | 13 | 26 | 0.22 | race | counts | heisenbug | — |
| video decoder chip | 4 | 29 | 3 | 0.22 | heisenbug | counts | heisenbug | — |
| capture card ⚠ counts said heisenbug | 19 | 11 | 2 | 0.21 | leak | judge (override) | leak | — |
| PCI slot ⚠ counts said heisenbug | 42 | 1 | 7 | 0.20 | leak | judge (override) | leak | — |
| ferrite core | 0 | 48 | 4 | 0.20 | heisenbug | counts | race | — |
| hybrid drive | 0 | 39 | 5 | 0.20 | heisenbug | counts | race | — |
| SFP module | 14 | 10 | 2 | 0.20 | heisenbug | counts | race | — |
| tape drive ⚠ counts said heisenbug | 22 | 25 | 0 | 0.20 | leak | judge (override) | leak | — |
| CPU socket ⚠ counts said heisenbug | 13 | 2 | 9 | 0.20 | leak | judge (override) | leak | — |
| video encoder chip | 4 | 15 | 3 | 0.19 | heisenbug | counts | heisenbug | — |
| IDE connector | 26 | 5 | 2 | 0.19 | heisenbug | counts | race | — |
| Zener diode | 1 | 13 | 6 | 0.19 | heisenbug | counts | race | — |
| trimmer | 0 | 23 | 5 | 0.18 | heisenbug | counts | heisenbug | — |
| filter capacitor | 0 | 19 | 6 | 0.18 | heisenbug | counts | heisenbug | — |
| SIMM | 4 | 10 | 3 | 0.18 | heisenbug | counts | race | — |
| ATM card | 0 | 26 | 4 | 0.18 | heisenbug | counts | heisenbug | — |
| seven-segment display | 2 | 9 | 5 | 0.18 | heisenbug | judge | heisenbug | — |
| heat spreader | 1 | 11 | 5 | 0.18 | heisenbug | counts | race | — |
| opto-isolator | 0 | 18 | 5 | 0.17 | heisenbug | counts | heisenbug | — |
| PCIe switch | 8 | 5 | 3 | 0.17 | heisenbug | judge | heisenbug | — |
| coupling capacitor | 0 | 16 | 4 | 0.16 | heisenbug | counts | heisenbug | — |
| PCI bridge | 44 | 5 | 0 | 0.16 | heisenbug | counts | heisenbug | — |
| EPROM | 3 | 31 | 0 | 0.16 | heisenbug | counts | race | — |
| bus arbiter | 1 | 12 | 2 | 0.15 | heisenbug | counts | heisenbug | — |
| air duct | 0 | 11 | 4 | 0.15 | heisenbug | counts | heisenbug | — |
| floppy disk controller | 14 | 7 | 0 | 0.14 | heisenbug | counts | race | — |
| thermosiphon | 0 | 14 | 2 | 0.14 | heisenbug | counts | heisenbug | — |
| CAMM | 0 | 6 | 5 | 0.14 | heisenbug | judge | heisenbug | — |
| microswitch | 0 | 13 | 2 | 0.14 | heisenbug | counts | heisenbug | — |
| ribbon cable | 1 | 5 | 3 | 0.14 | leak | judge | leak | — |
| bubble memory | 0 | 38 | 0 | 0.13 | heisenbug | counts | heisenbug | — |
| flexible flat cable | 0 | 7 | 3 | 0.13 | race | judge | race | — |
| varistor | 0 | 34 | 0 | 0.13 | heisenbug | counts | heisenbug | — |
| film capacitor | 0 | 31 | 0 | 0.12 | heisenbug | counts | heisenbug | — |
| dual-ported RAM | 1 | 8 | 1 | 0.12 | heisenbug | judge | heisenbug | — |
| Super I/O | 106 | 0 | 0 | 0.12 | heisenbug | counts | heisenbug | — |
| ceramic capacitor | 0 | 27 | 0 | 0.12 | heisenbug | counts | race | — |
| vapor chamber | 0 | 5 | 3 | 0.12 | heisenbug | judge | heisenbug | — |
| power connector | 2 | 4 | 1 | 0.11 | race | judge | race | — |
| expansion slot | 5 | 2 | 1 | 0.11 | leak | judge | leak | — |
| processor card | 2 | 2 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| programmable interval timer | 9 | 3 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| carrier board | 4 | 1 | 2 | 0.11 | heisenbug | judge | heisenbug | — |
| FB-DIMM | 4 | 5 | 0 | 0.11 | heisenbug | judge | heisenbug | — |
| ISA slot | 1 | 2 | 2 | 0.10 | race | judge | race | — |
| serial card | 43 | 0 | 0 | 0.10 | heisenbug | counts | race | — |
| radio card | 14 | 0 | 1 | 0.10 | heisenbug | counts | race | — |
| inrush current limiter | 0 | 6 | 1 | 0.10 | heisenbug | judge | heisenbug | — |
| hot-swap controller | 14 | 1 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| floptical drive | 4 | 3 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| CPU cooler ⚠ counts said heisenbug | 11 | 1 | 0 | 0.09 | npe | judge (override) | npe | — |
| DIP switch | 3 | 1 | 1 | 0.09 | race | judge | race | — |
| transient-voltage-suppression diode | 0 | 10 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| data acquisition card | 0 | 10 | 0 | 0.09 | heisenbug | counts | heisenbug | — |
| daughterboard | 9 | 1 | 0 | 0.08 | leak | judge | leak | — |
| tantalum capacitor | 0 | 8 | 0 | 0.08 | race | judge | race | — |
| feature connector | 3 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| SATA cable | 0 | 3 | 1 | 0.08 | leak | judge | leak | — |
| southbridge | 18 | 0 | 0 | 0.08 | heisenbug | counts | race | — |
| Darlington transistor | 0 | 6 | 0 | 0.07 | heisenbug | judge | heisenbug | — |
| Zorro slot | 13 | 0 | 0 | 0.07 | heisenbug | counts | heisenbug | — |
| resettable fuse | 0 | 2 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| time card | 0 | 2 | 1 | 0.07 | heisenbug | judge | heisenbug | — |
| system management controller | 3 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| RAMDAC | 3 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| address latch | 3 | 1 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| water block | 1 | 0 | 2 | 0.06 | race | judge | race | — |
| Thunderbolt controller | 7 | 0 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| TURBOchannel slot | 2 | 1 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| thermal cutoff | 0 | 3 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| USB card | 5 | 0 | 0 | 0.05 | race | judge | race | — |
| Platform Controller Hub | 1 | 0 | 1 | 0.04 | race | judge | race | — |
| SATA port | 1 | 0 | 1 | 0.04 | leak | judge | leak | — |
| polymer capacitor | 0 | 2 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| ceramic resonator | 0 | 2 | 0 | 0.04 | heisenbug | judge | heisenbug | — |
| Mini PCIe slot | 3 | 0 | 0 | 0.04 | race | judge | race | — |
| Zip drive | 3 | 0 | 0 | 0.04 | race | judge | race | — |
| SCSI cable | 2 | 0 | 0 | 0.03 | race | judge | race | — |
| EOS memory | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| ZIF socket | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| Peripheral Interface Adapter | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| video display controller | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| edge connector | 0 | 1 | 0 | 0.02 | race | judge | race | — |
| bleeder resistor | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| voltage selector switch | 0 | 1 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| AGP slot | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| EISA slot | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| PCIe power connector | 1 | 0 | 0 | 0.02 | race | judge | race | — |
| modem card | 1 | 0 | 0 | 0.02 | leak | judge | leak | — |
| converged network adapter | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| SCSI connector | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| blitter | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| ADD card | 1 | 0 | 0 | 0.02 | heisenbug | judge | heisenbug | — |
| riser card ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| COAST module ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AGP Inline Memory Module ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UniDIMM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| magneto-optical drive ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| floppy drive emulator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Berg connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPU shim ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PCI-X slot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| VESA Local Bus slot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NuBus slot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Processor Direct Slot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| M.2 slot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Advanced Communications Riser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| multifunction card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| disk restore card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Slotket | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| 12VHPWR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clock port ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| U.2 connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SBus slot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zero-ohm link ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| safety capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CPU power connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Zorro card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| front-panel header ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| 80-column card ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| System Controller Hub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apple Communication Slot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LIF socket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| floppy drive connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| blind mate connector ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| niobium capacitor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): motherboard (counts said leak, now off-by-one), case fan (counts said race, now npe), heatsink (counts said race, now npe), floppy drive (counts said race, now npe), CPU socket (counts said heisenbug, now leak), tape drive (counts said heisenbug, now leak), PCI slot (counts said heisenbug, now leak), ASIC (counts said npe, now race), FPGA (counts said npe, now race), DPU (counts said leak, now heisenbug), DSP (counts said npe, now race), system on a chip (counts said npe, now race), operational amplifier (counts said leak, now heisenbug), low-dropout regulator (counts said off-by-one, now leak), wireless network card (counts said race, now npe), pin header (counts said npe, now race), push button (counts said off-by-one, now leak), rectifier (counts said npe, now race), voltage reference (counts said leak, now heisenbug), crystal oscillator (counts said npe, now race), fuse (counts said npe, now race), relay (counts said npe, now heisenbug), sensor (counts said off-by-one, now leak), Hall-effect sensor (counts said leak, now heisenbug), photodiode (counts said leak, now heisenbug), transformer (counts said off-by-one, now race), socket (counts said npe, now race), capture card (counts said heisenbug, now leak), CPU cooler (counts said heisenbug, now npe), radiator (counts said npe, now race), memory management unit (counts said leak, now heisenbug), network processor (counts said leak, now heisenbug), solenoid (counts said leak, now heisenbug), NVDIMM (counts said npe, now heisenbug), CXL memory expander (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## computer-component
_Name a physical component or part found inside a desktop computer case_

Works on my machine:
- [ ] northbridge
- [ ] CMOS battery
- [ ] VRM
- [ ] southbridge
- [ ] VRAM
- [ ] voltage regulator module
- [ ] math coprocessor
- [ ] northbridge placeholder
- [ ] capacitor
- [ ] MOSFET
- [ ] TPM
- [ ] real-time clock
- [ ] Trusted Platform Module
- [ ] FPGA
- [ ] voltage regulator
- [ ] PC speaker
- [ ] chipset
- [ ] DMA controller
- [ ] other: 

Bit Flip:
- [ ] COAST module
- [ ] Slotket
- [ ] CPU shim
- [ ] slotket
- [ ] clock port
- [ ] RAMDAC
- [ ] disk restore card
- [ ] feature connector
- [ ] zero-ohm link
- [ ] blitter
- [ ] bleeder resistor
- [ ] ferrite bead
- [ ] inrush current limiter
- [ ] Hall-effect sensor
- [ ] keyboard controller
- [ ] shunt resistor
- [ ] floppy controller
- [ ] floppy disk controller
- [ ] interrupt controller
- [ ] programmable interrupt controller
- [ ] CMOS RAM
- [ ] UART
- [ ] hot-swap controller
- [ ] VGA feature connector
- [ ] Zorro card
- [ ] watchdog timer
- [ ] Zorro board
- [ ] watchdog card
- [ ] programmable interval timer
- [ ] Zip drive
- [ ] time card
- [ ] radio tuner card
- [ ] crystal oscillator
- [ ] DMA controller
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 218 |
| harvest | done | 29 |
| filter | done | 341 |
| compare | done | 0 |
| escalate | done | 85 |
| merge | done | 43 |
| aliases | done | 35 |
| recall | failed | 46 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## computer-component
_Name a physical component or part found inside a desktop computer case_

Works on my machine:
- [ ] northbridge
- [ ] CMOS battery
- [ ] VRM
- [ ] southbridge
- [ ] VRAM
- [ ] voltage regulator module
- [ ] math coprocessor
- [ ] northbridge placeholder
- [ ] capacitor
- [ ] MOSFET
- [ ] TPM
- [ ] real-time clock
- [ ] Trusted Platform Module
- [ ] FPGA
- [ ] voltage regulator
- [ ] PC speaker
- [ ] chipset
- [ ] DMA controller
- [ ] other: 

Bit Flip:
- [ ] COAST module
- [ ] Slotket
- [ ] CPU shim
- [ ] slotket
- [ ] clock port
- [ ] RAMDAC
- [ ] disk restore card
- [ ] feature connector
- [ ] zero-ohm link
- [ ] blitter
- [ ] bleeder resistor
- [ ] ferrite bead
- [ ] inrush current limiter
- [ ] Hall-effect sensor
- [ ] keyboard controller
- [ ] shunt resistor
- [ ] floppy controller
- [ ] floppy disk controller
- [ ] interrupt controller
- [ ] programmable interrupt controller
- [ ] CMOS RAM
- [ ] UART
- [ ] hot-swap controller
- [ ] VGA feature connector
- [ ] Zorro card
- [ ] watchdog timer
- [ ] Zorro board
- [ ] watchdog card
- [ ] programmable interval timer
- [ ] Zip drive
- [ ] time card
- [ ] radio tuner card
- [ ] crystal oscillator
- [ ] DMA controller
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 218 |
| harvest | done | 29 |
| filter | done | 341 |
| compare | done | 0 |
| escalate | done | 85 |
| merge | done | 43 |
| aliases | done | 35 |
| recall | done | 17 |
| links | done | 0 |
| precision | failed | 26 |
| search | pending |  |
| report | pending |  |

## Precision sample

15/20 sampled answers are members (75%); 15/20 also have an acceptable tier. Not members: thermal cutoff (A thermal fuse is a generic electrical component, not something specifically identified inside a PC case. It is only a generic electronics list entry, with no link to PC internals.), supercapacitor (Supercapacitors are generic electronic parts, not a typical desktop PC component, and the evidence gives no PC link. Capacitor is already covered by the scope.), laser diode (A laser diode is a generic electronic component inside the optical drive, not a separate desktop-case part. It is a sub-part of another part.), SBus slot (SBus was in Sun SPARC workstations rather than desktop PCs. It is a bus, though the slot is an internal expansion slot. The spec lists PCIe slot as a slot kind and historical parts are accepted, so this is borderline; the answer is the bus rather than the part, so rejected.), NuBus slot (NuBus is a bus standard (Apple Macintosh). The answer names a bus rather than the kind of part, so it is rejected, though NuBus expansion slots do exist inside Mac cases.).

## Precision sample

18/20 sampled answers are members (90%); 17/20 also have an acceptable tier. Not members: Zip drive (A brand and product (Iomega); the kind is removable disk drive, and many Zip drives were external. Not a kind of part.), baseboard management controller (Server-board feature; the evidence is for memory management controller, not a BMC. Not typical of desktop cases, and unsure it counts.).

## Pipeline report

Generated 2026-12-25 12:32 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/computer-component.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- 7 aliases claimed by two candidates were kept on one only: boot ROM (of ROM chip, kept by BIOS chip); advanced communications riser (of riser card, kept by Advanced Communications Riser); flash ROM (of flash memory chip, kept by ROM chip); expansion slot (of PCI slot, kept by expansion slot); ACR slot (of Advanced Communications Riser, kept by riser card); rectifier (of diode, kept by rectifier); Zorro board (of Zorro card, kept by expansion card)
- Bit Flip / Works on my machine are PRELIMINARY (Slotket; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 583, pass B kept 558 of 10535 harvested lines |
| obvious coverage | PASS | 27/27 obvious answers accepted; skipped: chipset (its names match 2 different answers); capacitor (its names match 3 different answers); heatsink (its names match 2 different answers); PCIe slot (its names match 3 different answers) |
| head recall | PASS | head 57/63 well-known probe answers playable (90%, bar 80% for claude-sonnet-5-5); all depths 121/155 (78%); 34 Inbox-only, 0 added to the Inbox; misses: slot processor module, CPU upgrade board, SO-DIMM, RIMM, SPD chip, DIP RAM chip, physics processing unit card, 3D accelerator card, MIDI interface card, ISDN adapter, FireWire card, Thunderbolt card ... (design/recall/computer-component-probe.md) |
| link coverage | WARN | 72/227 answers have an article (1 found now) (32%); score.py looks up the rest itself |
| precision | PASS | first sample 80%: 5 flagged moved to the Inbox (thermal cutoff, supercapacitor, laser diode, SBus slot, NuBus slot); 18/20 sampled answers are members (90%), 17/20 with acceptable tier |
| answer count | PASS | 222 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | electronic-component: 40/222 (18%) already score there, e.g. cmos battery, pc speaker, capacitor, resistor, diode; memory-technology: 29/222 (13%) already score there, e.g. ram, hard drive, ssd, floppy drive, sram |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 3 | 3 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 26 | 26 |
| Memory leak | 47 | 47 |
| Race condition | 61 | 61 |
| Heisenbug | 84 | 84 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 63.

Source gaps (report only, adopting a source is the owner's call): 37 listed answers the bank lacks; 21 proposed sources exist (design/source-audit/computer-component.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Slotket**: oddity: Slotkets let Socket 370 Celerons and Pentium IIIs run in Slot 1 motherboards by putting a CPU socket on a card that plugs into a slot, bridging Intel's 1999 switch from slots back to sockets.
- **Works on my machine: none**: No part here has a clear reputation as the show-off answer: the deep cuts are either sincere hardware recall or simply obscure.

Contenders:

- Bit Flip: CPU shim: cautionary: AMD Athlon and Athlon XP chips had an exposed bare die that cracked or chipped easily when a heatsink was clamped on unevenly, so builders fitted copper shims around the die to spread the pressure.
- Bit Flip: Zip drive: cautionary: Iomega Zip drives became known for the 'click of death', a failure that could destroy disks and spread to other drives, and it led to a class-action lawsuit against Iomega.
- Works on my machine: zero-ohm link: An electronics tinkerer might type it to flaunt the running joke of a resistor whose whole job is to have no resistance.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## computer-component
_Name a physical component or part found inside a desktop computer case_

Works on my machine:
- [ ] northbridge
- [ ] CMOS battery
- [ ] VRM
- [ ] southbridge
- [ ] VRAM
- [ ] voltage regulator module
- [ ] math coprocessor
- [ ] northbridge placeholder
- [ ] capacitor
- [ ] MOSFET
- [ ] TPM
- [ ] real-time clock
- [ ] Trusted Platform Module
- [ ] FPGA
- [ ] voltage regulator
- [ ] PC speaker
- [ ] chipset
- [ ] DMA controller
- [ ] other: 

Bit Flip:
- [ ] COAST module
- [ ] Slotket
- [ ] CPU shim
- [ ] slotket
- [ ] clock port
- [ ] RAMDAC
- [ ] disk restore card
- [ ] feature connector
- [ ] zero-ohm link
- [ ] blitter
- [ ] bleeder resistor
- [ ] ferrite bead
- [ ] inrush current limiter
- [ ] Hall-effect sensor
- [ ] keyboard controller
- [ ] shunt resistor
- [ ] floppy controller
- [ ] floppy disk controller
- [ ] interrupt controller
- [ ] programmable interrupt controller
- [ ] CMOS RAM
- [ ] UART
- [ ] hot-swap controller
- [ ] VGA feature connector
- [ ] Zorro card
- [ ] watchdog timer
- [ ] Zorro board
- [ ] watchdog card
- [ ] programmable interval timer
- [ ] Zip drive
- [ ] time card
- [ ] radio tuner card
- [ ] crystal oscillator
- [ ] DMA controller
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 218 |
| harvest | done | 29 |
| filter | done | 341 |
| compare | done | 0 |
| escalate | done | 85 |
| merge | done | 43 |
| aliases | done | 35 |
| recall | done | 11 |
| links | done | 0 |
| precision | done | 23 |
| search | done | 4 |
| report | running |  |
