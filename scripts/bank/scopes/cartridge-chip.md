# Scope: Name a cartridge enhancement chip or mapper
id: cartridge-chip · by: claude (draft: the owner may veto any line)

A named chip or circuit inside a game cartridge that extends what the console can do. It either maps the cartridge's ROM and RAM into the console's address space (a mapper or memory bank controller) or adds processing power or features (a coprocessor). Any console counts: NES/Famicom, Game Boy, SNES, Genesis/Mega Drive, Atari 2600, and others. Variants such as Super FX 2 count as the same answer. Bare iNES mapper numbers, sound-only parts, lockout chips and console-side add-ons do not.

## Sub-kinds
- NES/Famicom mappers: named bank-switching ASICs and discrete-logic boards such as MMC1, MMC3, MMC6, UxROM, CNROM, AxROM, Sunsoft FME-7, Taito TC0190.
- Game Boy memory bank controllers: MBC1, MBC2, MBC3, MBC5, MBC6, MBC7, MMM01, HuC-1, HuC-3.
- Genesis/Mega Drive mappers: the Sega mapper used by Super Street Fighter II, and other named bank-switching schemes.
- Mappers that also carry sound: VRC6, VRC7, MMC5, Namco 163, Sunsoft 5B. They count as mappers.
- SNES coprocessors: Super FX, SA-1, DSP-1 to DSP-4, Cx4, S-DD1, SPC7110, OBC-1, ST010.
- Other in-cartridge coprocessors and enhancers: SVP (Genesis Virtua Racing), Atari 2600 DPC.

## In
- Named mappers on NES, Game Boy and Genesis, including MMC1, MMC3, UxROM, CNROM, AxROM, MBC1, MBC3 and MBC5. CNROM, MBC1 and MBC5 are valid guesses.
- Coprocessors inside the cartridge: Super FX, SA-1, DSP-n, Cx4, S-DD1, SPC7110, SVP.
- Variants and revisions, such as Super FX 2, accepted under the base name.
- Mappers that also generate sound (VRC6, VRC7, MMC5, Namco 163, Sunsoft 5B), because the mapping function is what qualifies them.
- A chip by its common name, with or without the maker's prefix (Konami VRC6, VRC6).

## Out
- Bare iNES mapper numbers ("mapper 4", "iNES 001"). Name the chip, such as MMC3.
- Sound-only chips (for example the Atari POKEY in a cartridge, or the SNES SPC700 on the console board), which belong to sound-chip.
- CIC, 10NES and other lockout chips. They are neither an enhancement nor a mapper, so a judge rejects them even though CIC appears as an example in the category's Accepts line.
- Pass-through and cheat devices: Game Genie, Action Replay, Super Game Boy.
- Generic terms such as "expansion chip", "coprocessor" or "bank switching".
- Plain RAM, SRAM, battery backup and ROM chips.
- Console add-ons and console system boards, such as the N64 Expansion Pak, Sega CD or the Famicom Disk System.

## Examples
- off-by-one: Super FX, SA-1, MMC3, MBC1, DSP-1
- npe: MMC1, UxROM, CNROM, MBC3, Cx4, VRC6
- leak: MMC5, AxROM, S-DD1, MBC5, Namco 163, SVP
- race: SPC7110, VRC7, Sunsoft 5B, MBC7, OBC-1, DPC
- heisenbug: HuC-3, MMM01, ST010, MMC6, Sunsoft FME-7
