# Scope: Name a C standard library function
id: c-stdlib-function · by: claude (draft: the owner may veto any line)

A function or function-like macro defined by the ISO C standard library, as declared in its standard headers (<stdio.h>, <string.h>, <stdlib.h>, <math.h>, and so on), in any ISO revision from C89 through C23. A player names it by its standard name (printf, malloc, memcpy, qsort, setjmp, strtok). Anything that exists only in POSIX, a vendor libc, or the compiler does not count, even when it ships in the same library.

## Sub-kinds
- formatted and character I/O: printf, fprintf, snprintf, scanf, sscanf, fgets, fputs, getchar, putc, puts
- file and stream operations: fopen, fclose, fread, fwrite, fseek, ftell, fflush, rewind, remove, rename, tmpfile
- memory management: malloc, calloc, realloc, free, aligned_alloc
- string and memory functions: strlen, strcpy, strncpy, strcmp, strcat, strchr, strstr, strtok, memcpy, memmove, memset, memcmp
- number conversion and utilities: atoi, strtol, strtod, rand, srand, abs, div, qsort, bsearch, getenv, system
- math: sin, cos, sqrt, pow, exp, log, floor, ceil, fabs, fmod
- character classification: isalpha, isdigit, isspace, toupper, tolower
- time: time, clock, difftime, mktime, strftime, localtime, gmtime
- program control and non-local jumps: exit, abort, atexit, setjmp (a macro), longjmp, signal, raise
- variadic argument macros: va_start, va_arg, va_end, va_copy
- wide-character and multibyte functions: wcslen, wcscpy, mbstowcs, wctomb, towupper, fgetwc
- threads, atomics and complex math: thrd_create, mtx_lock, atomic_load, cnd_wait, cabs, csqrt

## In
- Functions and function-like macros the ISO C standard specifies, such as setjmp, va_arg, assert, and the type-generic macros in <tgmath.h>.
- Names added in later ISO revisions (snprintf, aligned_alloc, thrd_create, memset_explicit).
- Optional Annex K functions (strcpy_s, fopen_s) only because the ISO standard specifies them.
- Deprecated or removed functions that an ISO revision once defined (gets).
- Functions C23 took in from POSIX: strdup, strndup, memccpy, gmtime_r, localtime_r.
- Float, long, and wide variants listed in the standard (sinf, sinl, wcscmp).

## Out
- POSIX-only functions (fork, read, write, open, pthread_create, getline in pre-C23 reading).
- System calls and OS APIs (mmap, ioctl, socket, select).
- Compiler builtins and intrinsics (__builtin_expect, __builtin_memcpy).
- GNU, BSD, or MSVC extensions (asprintf, strlcpy, _snprintf, alloca).
- Non-function names: types (size_t, FILE), constants and object-like macros (NULL, EOF, INT_MAX), variables (errno, stdin), and keywords (sizeof).
- Whole headers or libraries (stdio.h, glibc), and the C++ standard library (std::sort, std::vector).
- Language constructs and operators, and calling conventions for the function.

## Examples
- off-by-one: strlen, strncpy, memcpy, fgets, snprintf
- npe: malloc, fopen, strchr, getenv, realloc, strstr
- leak: free, calloc, tmpfile, fclose, setvbuf
- race: strtok, rand, localtime, signal, thrd_create
- heisenbug: longjmp, va_arg, memmove, strftime, mktime
