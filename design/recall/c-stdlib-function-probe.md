# Head-recall probe: c-stdlib-function (Name a C standard library function)

Head (50 probe answers with >= 1000 monthly Wikipedia views; probe written by claude-sonnet-5-5): 88% playable, bar 80%. All depths: 69 of 84 real probe answers are playable (82%); 0 only in the Inbox; 15 new ones added to the Inbox; 0 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- formatted and character I/O: gets
- memory management: free_sized
- program control and non-local jumps: signal, setjmp, longjmp
- threads, atomics and complex math: atomic_load, csqrt
- variadic argument macros: va_start, va_arg, va_end, va_copy
- wide-character and multibyte functions: wcslen, wcscpy, towupper, fgetwc

## Inbox only (rejected in play until promoted)

## Judged
- gets (×1): **to the Inbox** as gets (leak): Removed in C11 but defined by C89/C99, so the scope's In list explicitly counts it.
- free_sized (×1): **to the Inbox** as free_sized (heisenbug): Added to <stdlib.h> in C23 alongside free_aligned_sized.
- signal (×1): **to the Inbox** as signal (npe): Standard <signal.h> function, listed in the scope's program control sub-kind.
- setjmp (×1): **to the Inbox** as setjmp (npe): Standard <setjmp.h> macro, named explicitly in the scope.
- longjmp (×1): **to the Inbox** as longjmp (npe): Standard <setjmp.h> function paired with setjmp.
- va_start (×1): **to the Inbox** as va_start (leak): Standard <stdarg.h> function-like macro.
- va_arg (×1): **to the Inbox** as va_arg (leak): Standard <stdarg.h> function-like macro.
- va_end (×1): **to the Inbox** as va_end (leak): Standard <stdarg.h> function-like macro.
- va_copy (×1): **to the Inbox** as va_copy (race): Standard <stdarg.h> macro added in C99.
- wcslen (×1): **to the Inbox** as wcslen (leak): Standard <wchar.h> wide-string length function.
- wcscpy (×1): **to the Inbox** as wcscpy (race): Standard <wchar.h> wide-string copy function.
- towupper (×1): **to the Inbox** as towupper (race): Standard <wctype.h> wide-character case conversion function.
- fgetwc (×1): **to the Inbox** as fgetwc (race): Standard <wchar.h> wide-character input function.
- atomic_load (×1): **to the Inbox** as atomic_load (race): Standard C11 <stdatomic.h> generic function/macro.
- csqrt (×1): **to the Inbox** as csqrt (race): Standard C99 <complex.h> complex square root function.

## Covered
- printf
- scanf
- fgets
- puts
- getchar
- fprintf
- snprintf
- sscanf
- vsnprintf
- fopen
- fclose
- fread
- fwrite
- fseek
- setvbuf
- fgetpos
- malloc
- free
- calloc
- realloc
- aligned_alloc
- strlen
- strcpy
- strcmp
- memcpy
- memset
- strcat
- strtok
- memmove
- strcspn
- memccpy
- atoi
- qsort
- rand
- abs
- strtol
- bsearch
- ldiv
- at_quick_exit
- sqrt
- pow
- sin
- floor
- ceil
- fmod
- nextafter
- tgamma
- toupper
- isdigit
- isalpha
- isspace
- isxdigit
- iscntrl
- time
- strftime
- mktime
- difftime
- gmtime
- timespec_get
- exit
- abort
- assert
- quick_exit
- _Exit
- wctomb
- thrd_create
- mtx_lock
- cnd_wait
- call_once
