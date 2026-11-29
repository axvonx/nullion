# Scope: Name a hardware description language
id: hardware-description-language · by: claude (draft: the owner may veto any line)

A language for describing digital, analog or mixed-signal hardware, so that it can be simulated or synthesised into circuits. Any vendor, standard, era or host language counts when experts call it a hardware description language, including languages embedded in a general-purpose language (Chisel in Scala). Versions and standard revisions name their language (VHDL-2008 is VHDL).

## Sub-kinds
- RTL and digital HDLs: Verilog, SystemVerilog, VHDL, AHDL (Altera's), ABEL, UDL/I, AHPL.
- Analog and mixed-signal: Verilog-A, Verilog-AMS, VHDL-AMS.
- Programmable-logic (PLD) languages: PALASM, CUPL, ABEL.
- System-level modelling: SystemC (a C++ library), SpecC, HardwareC, Handel-C.
- Hardware construction embedded in a host language: Chisel and SpinalHDL (Scala), Amaranth (Python, formerly nMigen), MyHDL (Python), Clash (Haskell), Lava (Haskell), Hardcaml (OCaml).
- Typed or high-level hardware languages: Bluespec (BSV), Spade, Filament, Kôika, Silice.
- Hardware/software co-design: Gezel.
- Historical: ISPS, AHPL.

## In
- Any HDL or hardware construction language, current or historical, from any vendor, standard body or research group.
- Vendor dialects and PLD languages (AHDL, CUPL), and analog HDLs (Verilog-A).
- Hardware-construction libraries and DSLs that experts name as their own language (Chisel, Amaranth), not just "Scala with a library".
- Standard revisions named by year (VHDL-2008, Verilog-2001), counted as aliases of the language.

## Out
- The generic phrase itself: "HDL", "RTL", "hardware description language", "netlist", "hardware language".
- Simulators, synthesis tools and IDEs: ModelSim, Vivado, Quartus, Icarus Verilog, Verilator, Yosys, VCS, Xcelium.
- Intermediate representations and netlist formats: FIRRTL, CoreIR, EDIF, LEF/DEF, Liberty.
- Circuit-simulation netlists: SPICE and its netlist dialects (a simulator input, not a hardware description).
- Standard numbers and documents: IEEE 1364, IEEE 1076, IEEE 1800 (these name the standard, not a new language; the language they define is Verilog, VHDL or SystemVerilog).
- API and interface calls: VPI, PLI, DPI, `$display`, `always_ff`, `generate`.
- Schematic capture and board-layout tools (Altium, KiCad).

## Examples
- off-by-one: Verilog, VHDL, SystemVerilog, Chisel, Bluespec
- npe: SystemC, MyHDL, Verilog-A, Clash, Amaranth
- leak: Hardcaml, ABEL, AHDL, CUPL, SpinalHDL
- race: Lava, PALASM, UDL/I, Handel-C, HardwareC
- heisenbug: AHPL, Kôika, Silice, Spade, Gezel
