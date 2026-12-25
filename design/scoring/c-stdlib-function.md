# Scoring: c-stdlib-function (Name a C standard library function)

580 answers (Bit Flip and Works on my machine left out); 49 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 24 (4%) | 23 | 0 |
| npe | 93 (16%) | 88 | 0 |
| leak | 12 (2%) | 48 | 0 |
| race | 3 (1%) | 107 | 0 |
| heisenbug | 448 (77%) | 314 | 0 |

Same tier as today: 432/580 (74%).

## Off-by-one (24)

printf 6.3 [2898c 9833q 1f 16s 0p], malloc 5.4 [0c 9269q 0f 0s 0p], strlen 5.3 [0c 1051q 1f 0s 0p], scanf 5.3 [946c 7444q 0f 0s 0p], abs 5.2 [0c 226q 0f 0s 0p], free 5.0 [0c 0q 2f 0s 0p], fopen 5.0 [0c 2916q 1f 0s 0p], atoi 5.0* [0c 435q 1f 0s 0p], strncpy 5.0* [0c 255q 0f 0s 0p], strstr 5.0* [0c 365q 0f 0s 0p], floor 5.0* [0c 0q 0f 0s 0p], fclose 5.0* [0c 282q 0f 0s 0p], calloc 5.0* [0c 563q 0f 0s 0p], srand 5.0* [0c 398q 0f 0s 0p], strtok 5.0* [0c 1416q 0f 0s 0p], gets 5.0* [0c 425q 0f 0s 0p], rand 4.9 [0c 0q 4f 0s 0p], sqrt 4.9 [13513c 414q 0f 0s 0p], strcpy 4.7 [0c 951q 0f 0s 0p], puts 4.7 [0c 193q 0f 0s 0p], qsort 4.7 [352c 3236q 1f 0s 0p], getchar 4.7 [0c 934q 0f 0s 0p], sprintf 4.7 [0c 9538q 0f 0s 0p], time 4.6 [31893c 0q 41f 0s 0p]

## Null pointer exception (93)

memcpy 4.4 [0c 1596q 0f 0s 0p], fprintf 4.3 [0c 9538q 0f 0s 0p], strcat 4.3 [0c 533q 0f 0s 0p], strcmp 4.3 [0c 2247q 0f 0s 0p], pow 4.2 [0c 0q 1f 0s 0p], realloc 4.0 [0c 1733q 0f 0s 0p], log 4.0* [30594c 0q 0f 0s 0p], fputs 4.0* [0c 126q 0f 0s 0p], fread 4.0* [0c 1620q 0f 0s 0p], fseek 4.0* [0c 421q 0f 0s 0p], fwrite 4.0* [0c 1771q 0f 0s 0p], putchar 4.0* [0c 175q 0f 0s 0p], sscanf 4.0* [0c 7444q 0f 0s 0p], getenv 4.0* [0c 129q 0f 0s 0p], strncmp 4.0* [0c 88q 0f 0s 0p], isalpha 4.0* [0c 84q 0f 0s 0p], isdigit 4.0* [0c 0q 0f 0s 0p], tolower 4.0* [0c 151q 0f 0s 0p], toupper 4.0* [0c 175q 0f 0s 0p], ceil 4.0* [0c 0q 0f 0s 0p], cos 4.0* [0c 0q 0f 0s 0p], round 4.0* [0c 0q 2f 0s 0p], sin 4.0* [0c 0q 1f 0s 0p], assert 4.0* [0c 0q 0f 0s 0p], fflush 4.0* [0c 197q 0f 0s 0p], fscanf 4.0* [0c 7444q 0f 0s 0p], getc 4.0* [0c 92q 0f 0s 0p], memset 4.0 [0c 506q 0f 0s 0p], fgets 4.0 [0c 2079q 0f 0s 0p], snprintf 3.4 [0c 9538q 1f 0s 0p], system 3.4 [0c 0q 0f 0s 0p], clock 3.4 [0c 0q 1f 0s 0p], signal 3.0 [0c 0q 0f 0s 0p], perror 3.0 [0c 0q 0f 0s 0p], tan 3.0* [26063c 0q 0f 0s 0p], abort 3.0* [0c 0q 0f 0s 0p], isalnum 3.0* [0c 0q 0f 0s 0p], isupper 3.0* [0c 0q 0f 0s 0p], log10 3.0* [0c 0q 0f 0s 0p], strncat 3.0* [0c 0q 0f 0s 0p], localtime 3.0* [0c 459q 2f 0s 0p], raise 3.0* [0c 0q 0f 0s 0p], feof 3.0 [0c 159q 0f 0s 0p], fgetc 3.0 [0c 296q 0f 0s 0p], ctime 2.9 [0c 252q 0f 0s 0p], atan2 2.8 [11672c 152q 0f 0s 0p], memcmp 2.8 [0c 110q 0f 0s 0p], atof 2.8 [0c 131q 0f 0s 0p], isspace 2.8 [0c 25q 0f 0s 0p], exp 2.8 [0c 0q 0f 0s 0p], gmtime 2.8 [0c 0q 0f 0s 0p], strerror 2.7 [0c 25q 0f 0s 0p], atan 2.7 [0c 13q 0f 0s 0p], strdup 2.7 [0c 125q 0f 0s 0p], strtol 2.7 [0c 176q 0f 0s 0p], fputc 2.6 [0c 0q 0f 0s 0p], strchr 2.6 [0c 99q 0f 0s 0p], log2 2.6 [0c 0q 0f 0s 0p], memmove 2.6 [0c 148q 0f 0s 0p], isnan 2.6 [0c 27q 0f 0s 0p] ...

## Memory leak (12)

difftime 1.9 [0c 181q 0f 0s 0p], atexit 1.9 [0c 171q 0f 0s 0p], setlocale 1.9 [0c 253q 0f 0s 0p], freopen 1.8 [0c 103q 0f 0s 0p], tmpfile 1.8 [0c 1055q 0f 0s 0p], _Exit 1.7 [0c 2850q 0f 0s 0p], longjmp 1.6 [0c 179q 0f 0s 0p], setjmp 1.4 [0c 179q 0f 0s 0p], log1p 1.2 [18442c 0q 0f 0s 0p], vswprintf 0.9 [0c 9538q 0f 0s 0p], erfc 0.8 [13212c 0q 0f 0s 0p], expm1 0.8 [17162c 0q 0f 0s 0p]

## Race condition (3)

ungetc 1.8 [0c 22q 0f 0s 0p], strcat_s 1.3 [0c 14q 0f 0s 0p], fgetpos 1.0 [0c 14q 0f 0s 0p]

## Heisenbug (448)

cosh 2.0 [0c 0q 2f 0s 0p], wcslen 2.0 [0c 0q 0f 0s 0p], sprintf_s 1.9 [0c 0q 0f 0s 0p], sinh 1.9 [0c 0q 0f 0s 0p], va_end 1.9 [0c 0q 0f 0s 0p], isblank 1.9 [0c 0q 0f 0s 0p], iswdigit 1.8 [0c 0q 0f 0s 0p], fmax 1.8 [0c 0q 0f 0s 0p], isfinite 1.8 [0c 0q 0f 0s 0p], fmin 1.8 [0c 0q 1f 8s 0p], expl 1.8 [0c 0q 1f 0s 0p], cbrt 1.8 [0c 0q 0f 0s 0p], trunc 1.7 [0c 0q 0f 0s 0p], wcsncmp 1.7 [0c 0q 0f 0s 0p], asctime 1.7 [0c 0q 0f 0s 0p], wcsncpy 1.7 [0c 0q 0f 0s 0p], getwchar 1.7 [0c 0q 0f 0s 0p], iswlower 1.7 [0c 0q 0f 0s 0p], powl 1.7 [0c 0q 0f 0s 0p], wcschr 1.7 [0c 0q 0f 0s 0p], putwc 1.7 [0c 0q 0f 0s 0p], wmemset 1.7 [0c 0q 0f 0s 0p], putwchar 1.7 [0c 0q 0f 0s 0p], isinf 1.7 [0c 0q 0f 0s 0p], memchr 1.6 [0c 0q 0f 0s 0p], nan 1.6 [0c 0q 0f 0s 0p], ctanf 1.6 [0c 0q 0f 0s 0p], strpbrk 1.6 [0c 0q 0f 0s 0p], thrd_join 1.6 [0c 0q 0f 0s 0p], tmpnam 1.6 [0c 0q 0f 0s 0p], strcspn 1.6 [0c 0q 0f 0s 0p], strspn 1.6 [0c 0q 0f 0s 0p], iswcntrl 1.6 [0c 0q 0f 0s 0p], wcscpy 1.5 [0c 0q 0f 0s 0p], hypot 1.5 [0c 0q 0f 0s 0p], printf_s 1.5 [0c 0q 0f 0s 0p], iswupper 1.5 [0c 0q 0f 0s 0p], towupper 1.5 [0c 0q 0f 0s 0p], setbuf 1.5 [0c 0q 0f 0s 0p], lround 1.5 [0c 0q 0f 0s 0p], strcpy_s 1.5 [0c 0q 0f 0s 0p], scanf_s 1.5 [0c 0q 0f 0s 0p], vfscanf 1.5 [0c 0q 0f 0s 0p], getwc 1.5 [0c 0q 0f 0s 0p], signbit 1.5 [0c 0q 0f 0s 0p], iswctype 1.5 [0c 0q 0f 0s 0p], copysign 1.4 [0c 0q 0f 0s 0p], iswpunct 1.4 [0c 0q 0f 0s 0p], mtx_unlock 1.4 [0c 0q 0f 0s 0p], iswxdigit 1.4 [0c 0q 0f 0s 0p], wmemcpy 1.4 [0c 0q 0f 0s 0p], fprintf_s 1.4 [0c 0q 0f 0s 0p], llround 1.4 [0c 0q 0f 0s 0p], swprintf 1.4 [0c 0q 0f 0s 0p], strtok_s 1.4 [0c 0q 0f 0s 0p], mtx_lock 1.4 [0c 0q 0f 0s 0p], wmemcmp 1.4 [0c 0q 0f 0s 0p], ctanl 1.4 [0c 0q 0f 0s 0p], wcscmp 1.4 [0c 0q 0f 0s 0p], vsscanf 1.4 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
