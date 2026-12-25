# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: C standard library, libc, stdlib.

## c-stdlib-function

251 candidates; 236 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| system | 6 | 3 | 22 | 1.00 | off-by-one | counts | npe | — |
| time | 8 | 0 | 10 | 0.60 | npe | counts | npe | — |
| round | 0 | 1 | 1 | 0.60 | npe | judge | npe | — |
| remove | 2 | 0 | 2 | 0.52 | leak | judge | leak | — |
| free | 0 | 0 | 3 | 0.40 | leak | judge | leak | — |
| atanh | 0 | 1 | 0 | 0.40 | leak | judge | leak | — |
| abort | 0 | 0 | 1 | 0.20 | npe | judge | npe | — |
| realloc | 0 | 0 | 1 | 0.20 | npe | judge | npe | — |
| memcpy | 0 | 0 | 1 | 0.20 | off-by-one | judge | off-by-one | — |
| floor | 0 | 0 | 1 | 0.20 | npe | judge | npe | — |
| fma | 0 | 0 | 1 | 0.20 | race | judge | race | — |
| remainder | 0 | 0 | 1 | 0.20 | race | judge | race | — |
| _Exit | 1 | 0 | 0 | 0.13 | npe | judge | npe | — |
| malloc | 1 | 0 | 0 | 0.13 | npe | judge | npe | — |
| clearerr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fclose ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| feof ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ferror ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fflush ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fgetc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fgetpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fgets ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| fopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fputc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fputs ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fread ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| freopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fscanf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fseek ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fsetpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ftell ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fwrite ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| getc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getchar ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| perror ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| printf ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| putc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| putchar ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| puts ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| rename ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rewind ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| scanf ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| setbuf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| setvbuf ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| snprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| sprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| sscanf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| tmpfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tmpnam ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ungetc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| vfprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vfscanf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vscanf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| vsnprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vsprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vsscanf ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| offsetof ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| abs ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| aligned_alloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| at_quick_exit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| atexit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| atof ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| atoi ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| bsearch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| calloc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| div ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getenv ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mblen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mbstowcs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mbtowc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| qsort ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| quick_exit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rand ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| srand ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strfromd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strtod ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strtol ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strtoul ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| wcstombs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wctomb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| memccpy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| memchr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| memcmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| memmove ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| memset ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| memset_explicit | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| strcat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strchr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strcmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| strcoll ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strcpy ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| strcspn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strerror ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strlen ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| strncat ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strncmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strncpy ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| strpbrk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strrchr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strspn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strstr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strtok ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strxfrm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strnlen_s ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| isalnum ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| isalpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| isblank ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iscntrl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| isdigit ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| isgraph ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| islower ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| isprint ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ispunct ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| isspace ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| isupper ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| isxdigit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tolower ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| toupper ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| asctime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| clock ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ctime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| difftime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gmtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| localtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mktime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strftime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| timespec_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| timegm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| call_once ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cnd_broadcast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cnd_destroy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cnd_init ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cnd_signal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cnd_timedwait ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cnd_wait ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mtx_destroy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mtx_init ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mtx_lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mtx_timedlock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mtx_trylock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mtx_unlock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thrd_create ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thrd_current ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thrd_detach ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thrd_equal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| thrd_exit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thrd_join ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thrd_sleep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| thrd_yield ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tss_create ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tss_delete ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tss_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tss_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| acos ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| acosh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| acospi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| asin ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| asinh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| asinpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| atan ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| atan2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| atanpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cbrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| canonicalize ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ceil ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| copysign ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cos ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cosh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| cospi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| erf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| exp ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| exp2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| exp10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| exp2m1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| exp10m1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| expm1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fabs ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fdim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fmax ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fmin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fmaximum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fmaximum_mag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fmaximum_num ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fmaximum_mag_num ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fminimum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fminimum_mag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fminimum_num ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fminimum_mag_num ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fmod ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| frexp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fromfp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fromfpx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ufromfp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ufromfpx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getpayload ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hypot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ilogb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iscanonical ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| isnan ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| issignaling ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ldexp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lgamma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| llogb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| llrint ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| llround ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| log ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| log10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| log10p1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| log1p ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| log2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| log2p1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| logb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lrint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lround ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| modf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nearbyint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nextafter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nextdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nexttoward ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nextup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pow ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| remquo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| roundeven ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rsqrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scalbln ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| scalbn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| setpayload ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| setpayloadsig ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sin ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sinh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sinpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sqrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| tan ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| tanh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tanpi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tgamma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| totalorder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| totalordermag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| trunc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fsub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fmul ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fdiv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ffma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fsqrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| memalignment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strndup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-05 20:00 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/c-stdlib-function.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (memset_explicit; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/c-stdlib-function.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 250, pass B kept 253 of 875 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | head 44/50 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 69/84 (82%); 0 Inbox-only, 15 added to the Inbox; misses: gets, free_sized, signal, setjmp, longjmp, va_start, va_arg, va_end, va_copy, wcslen, wcscpy, towupper ... (design/recall/c-stdlib-function-probe.md) |
| link coverage | WARN | 11/251 answers have an article (11 found now) (4%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 251 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 14 | 14 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 50 | 50 |
| Memory leak | 53 | 53 |
| Race condition | 58 | 58 |
| Heisenbug | 75 | 75 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 16.

Source gaps (report only, adopting a source is the owner's call): 15 listed answers the bank lacks; 24 proposed sources exist (design/source-audit/c-stdlib-function.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: memset_explicit**: cautionary: It was standardized in C23 because compilers may remove a plain memset that clears secret data before the buffer dies, since the store is never read again.
- **Works on my machine: none**: Every plausible show-off pick (strtok, memmove, setvbuf, atexit) is either a sincere textbook answer or mid-depth knowledge that signals nothing, and none has a famous in-joke reputation as the clever answer.

Contenders:

- Bit Flip: asctime: oddity: The C standard's own sample implementation of asctime writes into a fixed 26-byte buffer with sprintf and overflows for out-of-range field values such as years above 9999, and C23 deprecated the function.
- Bit Flip: tmpnam: cautionary: tmpnam is the textbook time-of-check-to-time-of-use race, because another process can create the file between name generation and fopen, so glibc's linker emits a warning that using it is dangerous.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## c-stdlib-function
_Name a C standard library function_

Works on my machine:
- [ ] strtok
- [ ] memmove
- [ ] setvbuf
- [ ] atexit
- [ ] other: 

Bit Flip:
- [ ] memset_explicit
- [ ] totalordermag
- [ ] strxfrm
- [ ] nexttoward
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 39 |
| harvest | done | 3 |
| filter | done | 69 |
| compare | done | 0 |
| escalate | done | 12 |
| merge | done | 33 |
| aliases | done | 26 |
| recall | done | 81 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (15): gets, free_sized, signal, setjmp, longjmp, va_start, va_arg, va_end, va_copy, wcslen, wcscpy, towupper, fgetwc, atomic_load, csqrt.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/c-stdlib-function.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:44 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (315): atomic_compare_exchange_strong, atomic_compare_exchange_weak, atomic_exchange, atomic_fetch_add, atomic_flag_test_and_set, atomic_init, atomic_is_lock_free, atomic_signal_fence, atomic_store, atomic_thread_fence, c16rtomb, cabs, carg, cexp, cimag, ckd_add, ckd_mul, ckd_sub, clog, conj, cpow, cproj, creal, feclearexcept, fegetenv, fegetround, feholdexcept, feraiseexcept, fesetround, fetestexcept, feupdateenv, fpclassify, fputws, imaxabs, imaxdiv, isfinite, isgreater, isinf, isless, islessgreater, isnormal, isunordered, iswalpha, kill_dependency, localeconv, mbrtoc16, mbrtoc8, mbrtowc, raise, set_constraint_handler_s, setlocale, signbit, stdc_bit_ceil, stdc_bit_floor, stdc_bit_width, stdc_count_ones, stdc_has_single_bit, stdc_leading_zeros, stdc_trailing_zeros, strtoimax, swprintf, wcrtomb, wcscmp, wcstol, wmemcpy, wprintf, abort_handler_s, acoshl, asctime_s, asinhl, asinl, atan2pi, atanhl, atanl, atomic_compare_exchange_strong_explicit, atomic_compare_exchange_weak_explicit, atomic_exchange_explicit, atomic_fetch_add_explicit, atomic_fetch_and, atomic_fetch_and_explicit, atomic_fetch_or, atomic_fetch_or_explicit, atomic_fetch_sub, atomic_fetch_sub_explicit, atomic_fetch_xor, atomic_fetch_xor_explicit, atomic_flag_clear, atomic_flag_clear_explicit, atomic_flag_test_and_set_explicit, atomic_load_explicit, atomic_store_explicit, bsearch_s, btowc, c32rtomb, cabsf, cabsl, cacos, cacosf, cacosh, cacoshf, cacoshl, cacosl, cargf, cargl, casin, casinf, casinh, casinhf, casinhl, casinl, catan, catanf, catanh, catanhf, catanhl, catanl, cbrtl, ccos, ccosf, ccosh, ccoshf, ccoshl, ccosl, cexpf, cexpl, cimagf, cimagl, clogf, clogl, conjf, conjl, coshl, cosl, cpowf, cpowl, cprojf, cprojl, crealf, creall, csin, csinf, csinh, csinhf, csinhl, csinl, csqrtf, csqrtl, ctan, ctanf, ctanh, ctanhf, ctanhl, ctanl, ctime_s, erfc, erfcf, erfcl, erfl, exp2l, expl, expm1l, fegetexceptflag, fesetenv, fesetexceptflag, fgetws, fmal, fopen_s, fprintf_s, fputwc, freopen_s, fscanf_s, fwide, fwprintf, fwprintf_s, fwscanf, fwscanf_s, getenv_s, gets_s, getwc, getwchar, gmtime_s, hypotl, ignore_handler_s, iseqsig, isgreaterequal, islessequal, issubnormal, iswalnum, iswblank, iswcntrl, iswctype, iswdigit, iswgraph, iswlower, iswprint, iswpunct, iswspace, iswupper, iswxdigit, iszero, lgammal, localtime_s, log10l, log1pl, log2l, logl, mbrlen, mbrtoc32, mbsinit, mbsrtowcs, mbsrtowcs_s, mbstowcs_s, memcpy_s, memmove_s, memset_s, powl, pown, powr, printf_s, putwc, putwchar, qsort_s, scanf_s, sinhl, sinl, snprintf_s, snwprintf_s, sprintf_s, sscanf_s, strcat_s, strcpy_s, strdup, strerror_s, strerrorlen_s, strncat_s, strncpy_s, strtok_s, strtoumax, swprintf_s, swscanf, swscanf_s, tanhl, tanl, tgammal, timespec_getres, tmpfile_s, tmpnam_s, towctrans, towlower, ungetwc, vfprintf_s, vfscanf_s, vfwprintf, vfwprintf_s, vfwscanf, vfwscanf_s, vprintf_s, vscanf_s, vsnprintf_s, vsnwprintf_s, vsprintf_s, vsscanf_s, vswprintf, vswprintf_s, vswscanf, vswscanf_s, vwprintf, vwprintf_s, vwscanf, vwscanf_s, wcrtomb_s, wcscat, wcscat_s, wcschr, wcscoll, wcscpy_s, wcscspn, wcsftime, wcsncat, wcsncat_s, wcsncmp, wcsncpy, wcsncpy_s, wcsnlen_s, wcspbrk, wcsrchr, wcsrtombs, wcsrtombs_s, wcsspn, wcsstr, wcstod, wcstof, wcstoimax, wcstok, wcstok_s, wcstold, wcstoll, wcstombs_s, wcstoul, wcstoull, wcstoumax, wcsxfrm, wctob, wctomb_s, wctrans, wctype, wmemchr, wmemcmp, wmemcpy_s, wmemmove, wmemmove_s, wmemset, wprintf_s, wscanf, wscanf_s.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/c-stdlib-function.md: 26.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
