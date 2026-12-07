# Source audit: cartridge-chip (Name a cartridge enhancement chip or mapper)

Status draft, 40 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Game Boy memory bank controllers · ~2 in bank · 9 verified missing

Missing: MBC5, MBC2, MBC7, HuC-1, HuC-3, MMM01, MBC6, MBC30, TAMA5

- ✓ url `https://gbdev.io/pandocs/MBCs.html`: HTTP 200, 53583 bytes, naming 6 of the missing (MBC5, MBC2, MBC7, HuC-3, MMM01, MBC6): needs fetching (fetch-references.py) and an extract

## NES/Famicom mappers · ~13 in bank · 7 verified missing

Missing: BNROM, Taito TC0190, Taito X1-005, Bandai LZ93D50, Irem G-101, Irem H-3001, Camerica BF9093

- ✓ github `SourMesen/Mesen2 Core/NES/Mappers/Nintendo`: 22 entries, 12 already in the bank, 10 new, 55% of it already in the tiers. New: CnromProtect, FamicomBox, FnsMmc1, MMC1 105, MMC1 155, MMC3 37, MMC3 47, Mmc5MemoryHandler, UnRom 180, UnRom 94
- ~ github `SourMesen/Mesen2 Core/NES/Mappers/Taito`: 4 entries, 0 already in the bank, 4 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 2 of the missing (Taito TC0190, Taito X1-005). New: TaitoTc0190, TaitoTc0690, TaitoX1005, TaitoX1017
- ✓ url `https://www.nesdev.org/wiki/Mapper`: HTTP 200, 419383 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## Genesis/Mega Drive mappers · ~0 in bank · 2 verified missing

Missing: Sega mapper, Realtec mapper


## Other in-cartridge coprocessors and enhancers · ~0 in bank · 2 verified missing

Missing: SVP, DPC

- ✓ url `https://en.wikipedia.org/wiki/Sega_Virtua_Processor`: HTTP 200, 1081226 bytes, naming 1 of the missing (SVP): needs fetching (fetch-references.py) and an extract

## Mappers that also carry sound · ~9 in bank · 0 verified missing

- ✓ github `SourMesen/Mesen2 Core/NES/Mappers/Konami`: 6 entries, 4 already in the bank, 2 new, 67% of it already in the tiers. New: VRC2 4, VrcIrq
- ~ github `SourMesen/Mesen2 Core/NES/Mappers/Namco`: 6 entries, 1 already in the bank, 5 new, 17% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Namco108, 154, 76, 88, 95
- ~ github `SourMesen/Mesen2 Core/NES/Mappers/Sunsoft`: 6 entries, 2 already in the bank, 4 new, 33% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Sunsoft184, Sunsoft3, Sunsoft89, Sunsoft93

## SNES coprocessors · ~13 in bank · 0 verified missing

- ✓ github `ares-emulator/ares ares/sfc/coprocessor`: 15 entries, 7 already in the bank, 8 new, 47% of it already in the tiers. New: competition, dip, epsonrtc, icd, mcc, msu1, necdsp, sharprtc
- ✓ url `https://en.wikipedia.org/wiki/List_of_Super_NES_enhancement_chips`: HTTP 200, 323583 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
