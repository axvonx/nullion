# Source audit: arm-instruction (Name an ARM instruction)

Status draft, 528 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## system, barrier and hint · ~17 in bank · 4 verified missing

Missing: CPSID, CPSIE, UDF, SB

- ~ local `src/golang-arch/arm64/arm64asm tables.go`: 24 entries, 0 already in the bank, 24 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: sverun test, decode test, testdata, inst, sve gen, objdump test, goargs, gnu, sveargs, sveargs test
- ~ local `src/golang-arch/arm/armasm tables.go`: 11 entries, 0 already in the bank, 11 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: decode test, testdata, inst, objdump test, gnu, Makefile, tables, ext test, decode, objdumpext test

## branch and control flow · ~12 in bank · 3 verified missing

Missing: BTI, BRAA, RETAA

- ~ local `src/golang-arch/arm64/arm64asm tables.go`: 24 entries, 0 already in the bank, 24 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: sverun test, decode test, testdata, inst, sve gen, objdump test, goargs, gnu, sveargs, sveargs test
- ✗ url `https://developer.arm.com/documentation/ddi0602/latest/Base-Instructions`: HTTPError: HTTP Error 403: Forbidden

## SIMD and floating point · ~18 in bank · 3 verified missing

Missing: VADD, VMUL, VLD1

- ✗ url `https://developer.arm.com/documentation/ddi0602/latest/SIMD-FP-Instructions`: HTTPError: HTTP Error 403: Forbidden
- ~ local `src/golang-arch/arm64/arm64asm tables.go`: 24 entries, 0 already in the bank, 24 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: sverun test, decode test, testdata, inst, sve gen, objdump test, goargs, gnu, sveargs, sveargs test

## load and store · ~20 in bank · 2 verified missing

Missing: LDADD, CAS

- ~ local `src/golang-arch/arm64/arm64asm tables.go`: 24 entries, 0 already in the bank, 24 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: sverun test, decode test, testdata, inst, sve gen, objdump test, goargs, gnu, sveargs, sveargs test
- ~ local `src/golang-arch/arm/armasm tables.go`: 11 entries, 0 already in the bank, 11 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: decode test, testdata, inst, objdump test, gnu, Makefile, tables, ext test, decode, objdumpext test

## stack and architectural aliases · ~5 in bank · 2 verified missing

Missing: VPUSH, VPOP

- ~ local `src/golang-arch/arm/armasm tables.go`: 11 entries, 0 already in the bank, 11 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: decode test, testdata, inst, objdump test, gnu, Makefile, tables, ext test, decode, objdumpext test
- ~ github `golang/arch arm64/arm64asm`: 22 entries, 0 already in the bank, 22 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: arg, condition, condition util, decode, decode test, ext test, gnu, goargs, inst, objdump test

## conditional select and compare · ~10 in bank · 1 verified missing

Missing: IT

- ~ local `src/golang-arch/arm64/arm64asm tables.go`: 24 entries, 0 already in the bank, 24 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: sverun test, decode test, testdata, inst, sve gen, objdump test, goargs, gnu, sveargs, sveargs test
- ✗ url `https://developer.arm.com/documentation/ddi0602/latest/Base-Instructions`: HTTPError: HTTP Error 403: Forbidden

## data processing · ~26 in bank · 0 verified missing

- ~ local `src/golang-arch/arm64/arm64asm tables.go`: 24 entries, 0 already in the bank, 24 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: sverun test, decode test, testdata, inst, sve gen, objdump test, goargs, gnu, sveargs, sveargs test
- ~ local `src/golang-arch/arm/armasm tables.go`: 11 entries, 0 already in the bank, 11 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: decode test, testdata, inst, objdump test, gnu, Makefile, tables, ext test, decode, objdumpext test
- ✗ url `https://developer.arm.com/documentation/ddi0602/latest/Base-Instructions`: HTTPError: HTTP Error 403: Forbidden

## multiply and divide · ~15 in bank · 0 verified missing

- ~ local `src/golang-arch/arm64/arm64asm tables.go`: 24 entries, 0 already in the bank, 24 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: sverun test, decode test, testdata, inst, sve gen, objdump test, goargs, gnu, sveargs, sveargs test
- ~ local `src/golang-arch/arm/armasm tables.go`: 11 entries, 0 already in the bank, 11 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: decode test, testdata, inst, objdump test, gnu, Makefile, tables, ext test, decode, objdumpext test

## address generation and bitfield · ~13 in bank · 0 verified missing

- ~ local `src/golang-arch/arm64/arm64asm tables.go`: 24 entries, 0 already in the bank, 24 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: sverun test, decode test, testdata, inst, sve gen, objdump test, goargs, gnu, sveargs, sveargs test
- ~ local `src/golang-arch/arm/armasm tables.go`: 11 entries, 0 already in the bank, 11 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: decode test, testdata, inst, objdump test, gnu, Makefile, tables, ext test, decode, objdumpext test
