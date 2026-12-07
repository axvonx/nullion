# Source audit: c-stdlib-function (Name a C standard library function)

Status draft, 251 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## variadic argument macros · ~0 in bank · 4 verified missing

Missing: va_start, va_arg, va_end, va_copy

- ✓ url `https://en.cppreference.com/w/c/variadic`: HTTP 200, 116746 bytes, naming 4 of the missing (va_start, va_arg, va_end, va_copy): needs fetching (fetch-references.py) and an extract
- ✓ wiki `Category:C standard library`: 33 entries, 6 already in the bank, 27 new, 21% of it already in the tiers. New: Bionic, C character classification, C data types, C date and time functions, C dynamic memory allocation, C file input/output, C localization functions, C mathematical functions, C process control, C signal handling

## wide-character and multibyte functions · ~1 in bank · 4 verified missing

Missing: wcslen, wcscpy, towupper, fgetwc

- ✗ github `bminor/musl src/multibyte`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/string/wide`: HTTP 200, 193332 bytes, naming 3 of the missing (wcslen, wcscpy, towupper): needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.cppreference.com/w/c/string/multibyte`: HTTP 200, 139514 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## program control and non-local jumps · ~5 in bank · 3 verified missing

Missing: signal, setjmp, longjmp

- ✗ github `bminor/musl src/setjmp`: gh api: gh: Not Found (HTTP 404)
- ✗ github `bminor/musl src/exit`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/program`: HTTP 200, 126672 bytes, naming 3 of the missing (signal, setjmp, longjmp): needs fetching (fetch-references.py) and an extract

## threads, atomics and complex math · ~4 in bank · 2 verified missing

Missing: atomic_load, csqrt

- ✓ github `llvm/llvm-project libc/src/threads`: 26 entries, 25 already in the bank, 1 new, 96% of it already in the tiers. New: CMakeLists
- ✓ url `https://en.cppreference.com/w/c/thread`: HTTP 200, 176024 bytes, naming 1 of the missing (atomic_load): needs fetching (fetch-references.py) and an extract
- ✓ url `https://en.cppreference.com/w/c/numeric/complex`: HTTP 200, 156893 bytes, naming 1 of the missing (csqrt): needs fetching (fetch-references.py) and an extract

## formatted and character I/O · ~9 in bank · 1 verified missing

Missing: gets

- ✓ github `llvm/llvm-project libc/src/stdio`: 81 entries, 45 already in the bank, 36 new, 56% of it already in the tiers. New: CMakeLists, asprintf, asprintf modular, clearerr unlocked, fdopen, feof unlocked, ferror unlocked, fflush internal, fgetc unlocked, fileno
- ✗ github `bminor/musl src/stdio`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/io`: HTTP 200, 166838 bytes, naming 1 of the missing (gets): needs fetching (fetch-references.py) and an extract

## memory management · ~5 in bank · 1 verified missing

Missing: free_sized

- ✓ github `llvm/llvm-project libc/src/stdlib`: 79 entries, 46 already in the bank, 33 new, 54% of it already in the tiers. New: CMakeLists, cxa thread atexit impl, a64l, abort utils, clearenv, environ internal, exit handler, getloadavg, heap sort, l64a
- ✗ github `bminor/musl src/malloc`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/memory`: HTTP 200, 108728 bytes, naming 1 of the missing (free_sized): needs fetching (fetch-references.py) and an extract

## file and stream operations · ~7 in bank · 0 verified missing

- ✓ github `llvm/llvm-project libc/src/stdio`: 81 entries, 45 already in the bank, 36 new, 56% of it already in the tiers. New: CMakeLists, asprintf, asprintf modular, clearerr unlocked, fdopen, feof unlocked, ferror unlocked, fflush internal, fgetc unlocked, fileno
- ✗ github `bminor/musl src/stdio`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/io`: HTTP 200, 166838 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## string and memory functions · ~10 in bank · 0 verified missing

- ✓ github `llvm/llvm-project libc/src/string`: 47 entries, 27 already in the bank, 20 new, 55% of it already in the tiers. New: CMakeLists, allocating string utils, memmem, mempcpy, memrchr, stpcpy, stpncpy, strcasestr, strchrnul, strcoll l
- ✗ github `bminor/musl src/string`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/string/byte`: HTTP 200, 185903 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## number conversion and utilities · ~8 in bank · 0 verified missing

- ✓ github `llvm/llvm-project libc/src/stdlib`: 79 entries, 46 already in the bank, 33 new, 54% of it already in the tiers. New: CMakeLists, cxa thread atexit impl, a64l, abort utils, clearenv, environ internal, exit handler, getloadavg, heap sort, l64a
- ✗ github `bminor/musl src/stdlib`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/algorithm`: HTTP 200, 104841 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## math · ~8 in bank · 0 verified missing

- ✓ github `llvm/llvm-project libc/src/math`: 542 entries, 237 already in the bank, 305 new, 44% of it already in the tiers. New: CMakeLists, acosbf16, acosf16, acoshbf16, acoshf16, acospif16, asinbf16, asinf16, asinhf16, asinpif16
- ✗ github `bminor/musl src/math`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/numeric/math`: HTTP 200, 247619 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## character classification · ~6 in bank · 0 verified missing

- ✓ github `llvm/llvm-project libc/src/ctype`: 31 entries, 14 already in the bank, 17 new, 45% of it already in the tiers. New: CMakeLists, isalnum l, isalpha l, isascii, isblank l, iscntrl l, isdigit l, isgraph l, islower l, isprint l
- ✗ github `bminor/musl src/ctype`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/string/byte`: HTTP 200, 185903 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## time · ~6 in bank · 0 verified missing

- ✓ github `llvm/llvm-project libc/src/time`: 35 entries, 11 already in the bank, 24 new, 31% of it already in the tiers. New: CMakeLists, asctime r, asctime utils, clock getcpuclockid, clock getres, clock gettime, clock nanosleep, clock settime, ctime r, gmtime r
- ✗ github `bminor/musl src/time`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://en.cppreference.com/w/c/chrono`: HTTP 200, 122651 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
