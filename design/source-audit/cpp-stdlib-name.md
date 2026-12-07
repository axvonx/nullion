# Source audit: cpp-stdlib-name (Name a C++ standard library component)

Status draft, 239 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## exceptions · ~4 in bank · 7 verified missing

Missing: logic_error, invalid_argument, bad_weak_ptr, bad_optional_access, bad_variant_access, bad_function_call, nested_exception

- ✓ url `https://en.cppreference.com/w/cpp/error`: HTTP 200, 154113 bytes, naming 3 of the missing (logic_error, invalid_argument, nested_exception): needs fetching (fetch-references.py) and an extract

## utilities: time, filesystem, random and numerics · ~2 in bank · 5 verified missing

Missing: chrono::duration, filesystem::path, mt19937, numeric_limits, type_index

- ~ github `llvm/llvm-project libcxx/include/__chrono`: 38 entries, 2 already in the bank, 36 new, 5% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: calendar, concepts, convert to timespec, convert to tm, day, duration, file clock, formatter, gps clock, hh mm ss
- ~ github `llvm/llvm-project libcxx/include/__filesystem`: 16 entries, 0 already in the bank, 16 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: copy options, directory entry, directory iterator, directory options, file status, file time type, file type, filesystem error, operations, path
- ~ github `llvm/llvm-project libcxx/include/__random`: 37 entries, 0 already in the bank, 37 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: bernoulli distribution, binomial distribution, cauchy distribution, chi squared distribution, clamp to integral, default random engine, discard block engine, discrete distribution, exponential distribution, extreme value distribution

## strings and views · ~4 in bank · 4 verified missing

Missing: wstring, basic_string, char_traits, u8string

- ✓ url `https://en.cppreference.com/w/cpp/string`: HTTP 200, 122611 bytes, naming 4 of the missing (wstring, basic_string, char_traits, u8string): needs fetching (fetch-references.py) and an extract

## algorithms: numeric · ~1 in bank · 4 verified missing

Missing: iota, reduce, partial_sum, adjacent_difference

- ~ github `llvm/llvm-project libcxx/include/__numeric`: 16 entries, 5 already in the bank, 11 new, 6% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 4 of the missing (iota, reduce, partial_sum, adjacent_difference). New: exclusive scan, gcd lcm, inclusive scan, inner product, midpoint, pstl, ranges iota, saturation arithmetic, transform exclusive scan, transform inclusive scan

## concurrency: async and atomics · ~4 in bank · 4 verified missing

Missing: promise, packaged_task, atomic_flag, once_flag

- ~ github `llvm/llvm-project libcxx/include/__atomic`: 19 entries, 2 already in the bank, 17 new, 5% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (atomic_flag). New: aliases, atomic init, atomic lock free, atomic ref, atomic sync, atomic sync timed, atomic waitable traits, check memory order, clear padding, contention t

## memory and allocators · ~2 in bank · 3 verified missing

Missing: polymorphic_allocator, scoped_allocator_adaptor, monotonic_buffer_resource

- ✓ github `llvm/llvm-project libcxx/include/__memory`: 38 entries, 18 already in the bank, 20 new, 47% of it already in the tiers. New: allocation guard, allocator destructor, array cookie, compressed pair, concepts, destruct n, noexcept move assign container, pstl, ranges construct at, ranges destroy
- ~ github `llvm/llvm-project libcxx/include/__memory_resource`: 6 entries, 2 already in the bank, 4 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 2 of the missing (polymorphic_allocator, monotonic_buffer_resource). New: memory resource, pool options, synchronized pool resource, unsynchronized pool resource

## streams and I/O objects: file and string streams · ~4 in bank · 3 verified missing

Missing: ostringstream, istringstream, osyncstream

- ✓ url `https://en.cppreference.com/w/cpp/io`: HTTP 200, 173452 bytes, naming 3 of the missing (ostringstream, istringstream, osyncstream): needs fetching (fetch-references.py) and an extract

## concurrency: threads and locks · ~6 in bank · 3 verified missing

Missing: unique_lock, scoped_lock, jthread

- ~ github `llvm/llvm-project libcxx/include/__thread`: 9 entries, 2 already in the bank, 7 new, 11% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 1 of the missing (jthread). New: formatter, hardware concurrency, id, poll with backoff, support, this thread, timed backoff policy
- ✓ url `https://en.cppreference.com/w/cpp/thread`: HTTP 200, 227568 bytes, naming 3 of the missing (unique_lock, scoped_lock, jthread): needs fetching (fetch-references.py) and an extract

## smart pointers · ~6 in bank · 2 verified missing

Missing: enable_shared_from_this, owner_less

- ✓ github `llvm/llvm-project libcxx/include/__memory`: 38 entries, 18 already in the bank, 20 new, 47% of it already in the tiers. New: allocation guard, allocator destructor, array cookie, compressed pair, concepts, destruct n, noexcept move assign container, pstl, ranges construct at, ranges destroy

## streams and I/O objects: standard streams · ~7 in bank · 2 verified missing

Missing: clog, ios_base

- ✓ url `https://en.cppreference.com/w/cpp/io`: HTTP 200, 173452 bytes, naming 2 of the missing (clog, ios_base): needs fetching (fetch-references.py) and an extract

## iterators and functors · ~8 in bank · 2 verified missing

Missing: greater, equal_to

- ✓ github `llvm/llvm-project libcxx/include/__iterator`: 47 entries, 27 already in the bank, 20 new, 57% of it already in the tiers. New: access, aliasing iterator, bounded iter, capacity aware iterator, concepts, cpp17 iterator concepts, erase if container, indirectly comparable, iterator with data, mergeable
- ✓ github `llvm/llvm-project libcxx/include/__functional`: 30 entries, 22 already in the bank, 8 new, 73% of it already in the tiers. New: compose, function ref common, function ref impl, is transparent, operations, perfect forward, ranges operations, weak result type

## containers: sequence · ~6 in bank · 1 verified missing

Missing: inplace_vector

- ✓ url `https://en.cppreference.com/w/cpp/container`: HTTP 200, 723420 bytes, naming 1 of the missing (inplace_vector): needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:C++ Standard Library`: 15 entries, 3 already in the bank, 12 new, 27% of it already in the tiers. New: Algorithm, Associative containers, C++ Standard Library, C++ Technical Report 1, C++ input/output library, C++ string handling, Functional, Seekg, Sequence container, Standard Template Library

## containers: associative and adaptors · ~9 in bank · 1 verified missing

Missing: multiset

- ✓ url `https://en.cppreference.com/w/cpp/container`: HTTP 200, 723420 bytes, naming 1 of the missing (multiset): needs fetching (fetch-references.py) and an extract

## utilities and vocabulary types · ~8 in bank · 1 verified missing

Missing: monostate

- ✓ github `llvm/llvm-project libcxx/include/__utility`: 35 entries, 16 already in the bank, 19 new, 46% of it already in the tiers. New: as lvalue, assume, auto cast, checked int, cmp, convert to integral, cpo, default three way comparator, element count, exception guard
- ✓ url `https://en.cppreference.com/w/cpp/utility`: HTTP 200, 183453 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## utilities: move and functional · ~6 in bank · 1 verified missing

Missing: move_only_function

- ✓ github `llvm/llvm-project libcxx/include/__functional`: 30 entries, 22 already in the bank, 8 new, 73% of it already in the tiers. New: compose, function ref common, function ref impl, is transparent, operations, perfect forward, ranges operations, weak result type

## algorithms: general · ~9 in bank · 0 verified missing

- ✓ github `llvm/llvm-project libcxx/include/__algorithm`: 209 entries, 176 already in the bank, 33 new, 44% of it already in the tiers. New: comp, comp ref type, copy move common, find segment if, for each n segment, for each segment, half positive, in found result, in fun result, in in out result
