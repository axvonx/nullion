# Source audit: javascript-builtin (Name a JavaScript built-in)

Status draft, 311 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Annex B legacy items · ~7 in bank · 5 verified missing

Missing: __proto__, toGMTString, __defineGetter__, __lookupGetter__, setYear

- ✓ github `tc39/test262 test/annexB/built-ins/String/prototype`: 22 entries, 22 already in the bank, 0 new, 100% of it already in the tiers
- ✓ github `tc39/test262 test/annexB/built-ins`: 9 entries, 8 already in the bank, 1 new, 89% of it already in the tiers. New: TypedArrayConstructors
- ~ github `tc39/test262 test/annexB/built-ins/Date/prototype`: 3 entries, 1 already in the bank, 2 new, 33% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 2 of the missing (toGMTString, setYear). New: setYear, toGMTString

## static methods · ~20 in bank · 4 verified missing

Missing: Number.isInteger, Array.fromAsync, String.raw, Symbol.asyncIterator

- ✓ github `tc39/test262 test/built-ins/Math`: 45 entries, 42 already in the bank, 3 new, 93% of it already in the tiers. New: E, PI, sumPrecise
- ✓ github `tc39/test262 test/built-ins/Object`: 25 entries, 22 already in the bank, 3 new, 88% of it already in the tiers. New: internals, is, prototype
- ✓ github `tc39/test262 test/built-ins/Promise`: 12 entries, 8 already in the bank, 4 new, 67% of it already in the tiers. New: allKeyed, allSettledKeyed, prototype, try

## global constructors · ~22 in bank · 1 verified missing

Missing: Float64Array

- ✓ github `tc39/test262 test/built-ins`: 64 entries, 49 already in the bank, 15 new, 77% of it already in the tiers. New: AbstractModuleSource, ArrayIteratorPrototype, AsyncFromSyncIteratorPrototype, AsyncGeneratorPrototype, AsyncIteratorPrototype, GeneratorPrototype, MapIteratorPrototype, NativeErrors, RegExpStringIteratorPrototype, SetIteratorPrototype
- ✓ github `mdn/content files/en-us/web/javascript/reference/global_objects`: 75 entries, 59 already in the bank, 16 new, 79% of it already in the tiers; lists 1 of the missing (Float64Array). New: abstractmodulesource, asyncgenerator, asynciterator, bigint64array, biguint64array, float16array, float32array, float64array, generator, int16array
- ✓ url `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects`: HTTP 200, 209278 bytes, naming 1 of the missing (Float64Array): needs fetching (fetch-references.py) and an extract

## namespace objects · ~12 in bank · 0 verified missing

- ✓ github `tc39/test262 test/intl402`: 19 entries, 17 already in the bank, 2 new, 90% of it already in the tiers. New: FallbackSymbol, Locale
- ✓ github `tc39/test262 test/built-ins/Reflect`: 14 entries, 13 already in the bank, 1 new, 93% of it already in the tiers. New: enumerate
- ✓ github `tc39/test262 test/built-ins/Atomics`: 14 entries, 12 already in the bank, 2 new, 86% of it already in the tiers. New: or, pause

## error types · ~8 in bank · 0 verified missing

- ✓ github `tc39/test262 test/built-ins/NativeErrors`: 6 entries, 6 already in the bank, 0 new, 100% of it already in the tiers
- ~ github `tc39/test262 test/built-ins/AggregateError`: 19 entries, 1 already in the bank, 18 new, 5% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: cause property, errors iterabletolist, errors iterabletolist failures, is a constructor, message method prop, message method prop cast, message tostring abrupt, message tostring abrupt symbol, message undefined no prop, name
- ✓ github `mdn/content files/en-us/web/javascript/reference/global_objects`: 75 entries, 59 already in the bank, 16 new, 79% of it already in the tiers. New: abstractmodulesource, asyncgenerator, asynciterator, bigint64array, biguint64array, float16array, float32array, float64array, generator, int16array

## global functions · ~9 in bank · 0 verified missing

- ~ github `tc39/test262 test/built-ins/global`: 29 entries, 0 already in the bank, 29 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 10.2.1.1.3 4 16 s, 10.2.1.1.3 4 18 s, 10.2.1.1.3 4 22, 10.2.1.1.3 4 27, S10.2.3 A1.1 T1, S10.2.3 A1.1 T2, S10.2.3 A1.1 T3, S10.2.3 A1.1 T4, S10.2.3 A1.2 T1, S10.2.3 A1.2 T2
- ✓ github `tc39/test262 test/built-ins`: 64 entries, 49 already in the bank, 15 new, 77% of it already in the tiers. New: AbstractModuleSource, ArrayIteratorPrototype, AsyncFromSyncIteratorPrototype, AsyncGeneratorPrototype, AsyncIteratorPrototype, GeneratorPrototype, MapIteratorPrototype, NativeErrors, RegExpStringIteratorPrototype, SetIteratorPrototype
- ✓ url `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects`: HTTP 200, 209278 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## global value properties · ~4 in bank · 0 verified missing

- ✓ github `tc39/test262 test/built-ins`: 64 entries, 49 already in the bank, 15 new, 77% of it already in the tiers. New: AbstractModuleSource, ArrayIteratorPrototype, AsyncFromSyncIteratorPrototype, AsyncGeneratorPrototype, AsyncIteratorPrototype, GeneratorPrototype, MapIteratorPrototype, NativeErrors, RegExpStringIteratorPrototype, SetIteratorPrototype
- ✓ url `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects`: HTTP 200, 209278 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## prototype methods · ~23 in bank · 0 verified missing

- ✓ github `tc39/test262 test/built-ins/Array/prototype`: 40 entries, 40 already in the bank, 0 new, 100% of it already in the tiers
- ✓ github `tc39/test262 test/built-ins/String/prototype`: 36 entries, 35 already in the bank, 1 new, 97% of it already in the tiers. New: constructor
- ✓ github `tc39/test262 test/built-ins/Date/prototype`: 46 entries, 44 already in the bank, 2 new, 96% of it already in the tiers. New: constructor, toTemporalInstant
