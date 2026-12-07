# Source audit: go-stdlib-package (Name a Go standard library package)

Status draft, 165 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## nested subpackages · ~55 in bank · 2 verified missing

Missing: image/color/palette, time/tzdata

- ✓ github `golang/go src/encoding`: 11 entries, 10 already in the bank, 1 new, 91% of it already in the tiers. New: binary
- ~ github `golang/go src/go`: 14 entries, 2 already in the bank, 12 new, 14% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: analysis, build, constant, doc, format, internal, parser, printer, scanner, token
- ✓ github `golang/go src/crypto`: 28 entries, 24 already in the bank, 4 new, 86% of it already in the tiers. New: boring, internal, mldsa, rand

## top-level packages · ~38 in bank · 0 verified missing

- ✓ github `golang/go src`: 56 entries, 40 already in the bank, 16 new, 71% of it already in the tiers. New: archive, arena, builtin, cmd, compress, container, database, debug, go, index
- ~ local `src/golang/api`: 32 entries, 0 already in the bank, 32 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: go1.9, go1, go1.8, next, go1.16, go1.17, go1.15, go1.14, go1.28, go1.10
- ✓ url `https://pkg.go.dev/std`: HTTP 200, 271743 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## versioned paths · ~2 in bank · 0 verified missing

- ~ local `src/golang/api`: 32 entries, 0 already in the bank, 32 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: go1.9, go1, go1.8, next, go1.16, go1.17, go1.15, go1.14, go1.28, go1.10
- ~ github `golang/go src/math/rand`: 13 entries, 0 already in the bank, 13 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: auto test, default test, example test, exp, export test, gen cooked, normal, race test, rand, rand test
- ✓ url `https://pkg.go.dev/math/rand/v2`: HTTP 200, 130909 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
