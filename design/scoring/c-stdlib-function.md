# Scoring: c-stdlib-function (Name a C standard library function)

250 answers (Bit Flip and Works on my machine left out); 38 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 23 (9%) | 14 | 0 |
| npe | 84 (34%) | 50 | 0 |
| leak | 7 (3%) | 53 | 0 |
| race | 2 (1%) | 58 | 0 |
| heisenbug | 134 (54%) | 75 | 0 |

Same tier as today: 126/250 (50%).

## Off-by-one (23)

printf 6.3 [2898c 9833q 1f 16s], malloc 5.4 [0c 9269q 0f 0s], strlen 5.3 [0c 1051q 1f 0s], scanf 5.3 [946c 7444q 0f 0s], abs 5.2 [0c 226q 0f 0s], free 5.0 [0c 0q 2f 0s], fopen 5.0 [0c 2916q 1f 0s], atoi 5.0* [0c 435q 1f 0s], strncpy 5.0* [0c 255q 0f 0s], strstr 5.0* [0c 365q 0f 0s], floor 5.0* [0c 0q 0f 0s], fclose 5.0* [0c 282q 0f 0s], calloc 5.0* [0c 563q 0f 0s], srand 5.0* [0c 398q 0f 0s], strtok 5.0* [0c 1416q 0f 0s], rand 4.9 [0c 0q 4f 0s], sqrt 4.9 [13513c 414q 0f 0s], strcpy 4.7 [0c 951q 0f 0s], puts 4.7 [0c 193q 0f 0s], qsort 4.7 [352c 3236q 1f 0s], getchar 4.7 [0c 934q 0f 0s], sprintf 4.7 [0c 9538q 0f 0s], time 4.6 [31893c 0q 41f 0s]

## Null pointer exception (84)

memcpy 4.4 [0c 1596q 0f 0s], fprintf 4.3 [0c 9538q 0f 0s], strcat 4.3 [0c 533q 0f 0s], strcmp 4.3 [0c 2247q 0f 0s], pow 4.2 [0c 0q 1f 0s], realloc 4.0 [0c 1733q 0f 0s], log 4.0* [30594c 0q 0f 0s], fputs 4.0* [0c 126q 0f 0s], fread 4.0* [0c 1620q 0f 0s], fseek 4.0* [0c 421q 0f 0s], fwrite 4.0* [0c 1771q 0f 0s], putchar 4.0* [0c 175q 0f 0s], sscanf 4.0* [0c 7444q 0f 0s], getenv 4.0* [0c 129q 0f 0s], strncmp 4.0* [0c 88q 0f 0s], isalpha 4.0* [0c 84q 0f 0s], isdigit 4.0* [0c 0q 0f 0s], tolower 4.0* [0c 151q 0f 0s], toupper 4.0* [0c 175q 0f 0s], ceil 4.0* [0c 0q 0f 0s], cos 4.0* [0c 0q 0f 0s], round 4.0* [0c 0q 2f 0s], sin 4.0* [0c 0q 1f 0s], assert 4.0* [0c 0q 0f 0s], fflush 4.0* [0c 197q 0f 0s], fscanf 4.0* [0c 7444q 0f 0s], getc 4.0* [0c 92q 0f 0s], memset 4.0 [0c 506q 0f 0s], fgets 4.0 [0c 2079q 0f 0s], snprintf 3.4 [0c 9538q 1f 0s], system 3.4 [0c 0q 0f 0s], clock 3.4 [0c 0q 1f 0s], perror 3.0 [0c 0q 0f 0s], tan 3.0* [26063c 0q 0f 0s], abort 3.0* [0c 0q 0f 0s], isalnum 3.0* [0c 0q 0f 0s], isupper 3.0* [0c 0q 0f 0s], log10 3.0* [0c 0q 0f 0s], strncat 3.0* [0c 0q 0f 0s], localtime 3.0* [0c 459q 2f 0s], feof 3.0 [0c 159q 0f 0s], fgetc 3.0 [0c 296q 0f 0s], ctime 2.9 [0c 252q 0f 0s], atan2 2.8 [11672c 152q 0f 0s], memcmp 2.8 [0c 110q 0f 0s], atof 2.8 [0c 131q 0f 0s], isspace 2.8 [0c 25q 0f 0s], exp 2.8 [0c 0q 0f 0s], gmtime 2.8 [0c 0q 0f 0s], strerror 2.7 [0c 25q 0f 0s], atan 2.7 [0c 13q 0f 0s], strtol 2.7 [0c 176q 0f 0s], fputc 2.6 [0c 0q 0f 0s], strchr 2.6 [0c 99q 0f 0s], log2 2.6 [0c 0q 0f 0s], memmove 2.6 [0c 148q 0f 0s], isnan 2.6 [0c 27q 0f 0s], rewind 2.6 [0c 0q 2f 0s], putc 2.5 [0c 0q 0f 0s], strftime 2.5 [0c 731q 0f 0s] ...

## Memory leak (7)

difftime 1.9 [0c 181q 0f 0s], atexit 1.9 [0c 171q 0f 0s], freopen 1.8 [0c 103q 0f 0s], tmpfile 1.8 [0c 1055q 0f 0s], _Exit 1.7 [0c 2850q 0f 0s], log1p 1.2 [18442c 0q 0f 0s], expm1 0.8 [17162c 0q 0f 0s]

## Race condition (2)

ungetc 1.8 [0c 22q 0f 0s], fgetpos 1.0 [0c 14q 0f 0s]

## Heisenbug (134)

cosh 2.0 [0c 0q 2f 0s], sinh 1.9 [0c 0q 0f 0s], isblank 1.9 [0c 0q 0f 0s], fmax 1.8 [0c 0q 0f 0s], fmin 1.8 [0c 0q 1f 8s], cbrt 1.8 [0c 0q 0f 0s], trunc 1.7 [0c 0q 0f 0s], asctime 1.7 [0c 0q 0f 0s], memchr 1.6 [0c 0q 0f 0s], nan 1.6 [0c 0q 0f 0s], strpbrk 1.6 [0c 0q 0f 0s], thrd_join 1.6 [0c 0q 0f 0s], tmpnam 1.6 [0c 0q 0f 0s], strcspn 1.6 [0c 0q 0f 0s], strspn 1.6 [0c 0q 0f 0s], hypot 1.5 [0c 0q 0f 0s], setbuf 1.5 [0c 0q 0f 0s], lround 1.5 [0c 0q 0f 0s], vfscanf 1.5 [0c 0q 0f 0s], copysign 1.4 [0c 0q 0f 0s], mtx_unlock 1.4 [0c 0q 0f 0s], llround 1.4 [0c 0q 0f 0s], mtx_lock 1.4 [0c 0q 0f 0s], vsscanf 1.4 [0c 0q 0f 0s], remainder 1.3 [0c 0q 0f 0s], clearerr 1.3 [0c 0q 0f 0s], thrd_exit 1.3 [0c 0q 0f 0s], aligned_alloc 1.3 [0c 0q 0f 0s], exp2 1.3 [0c 0q 0f 0s], setvbuf 1.3 [0c 0q 0f 0s], isgraph 1.3 [0c 0q 0f 0s], modf 1.2 [0c 0q 0f 0s], atanh 1.2 [0c 0q 0f 0s], rint 1.2 [0c 0q 0f 0s], div 1.2 [0c 0q 0f 0s], memccpy 1.2 [0c 0q 0f 0s], acosh 1.2 [0c 0q 0f 0s], fsetpos 1.2 [0c 0q 0f 0s], call_once 1.2 [0c 0q 0f 0s], mtx_init 1.2 [0c 0q 0f 0s], thrd_current 1.2 [0c 0q 0f 0s], thrd_detach 1.1 [0c 0q 0f 0s], ldexp 1.1 [0c 0q 0f 0s], vscanf 1.1 [0c 0q 0f 0s], mblen 1.1 [0c 0q 0f 0s], thrd_create 1.1 [0c 0q 0f 0s], erf 1.1 [0c 0q 0f 0s], asinh 1.1 [0c 0q 0f 0s], thrd_sleep 1.1 [0c 0q 0f 0s], frexp 1.1 [0c 0q 0f 0s], issignaling 1.1 [0c 0q 0f 0s], fsqrt 1.0 [0c 0q 0f 0s], wctomb 1.0 [0c 0q 0f 0s], nextafter 1.0 [0c 0q 0f 0s], exp10 1.0 [0c 0q 0f 0s], tanpi 1.0 [0c 0q 0f 0s], mtx_trylock 1.0 [0c 0q 0f 0s], lgamma 1.0 [0c 0q 0f 0s], lrint 1.0 [0c 0q 0f 0s], fma 1.0 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
