# Scoring: bug (Name a type of bug)

181 answers (Bit Flip and Works on my machine left out); 58 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 13 (7%) | 10 | 4 |
| npe | 58 (32%) | 55 | 7 |
| leak | 10 (6%) | 11 | 2 |
| race | 21 (12%) | 23 | 0 |
| heisenbug | 79 (44%) | 82 | 0 |

Same tier as today: 167/181 (92%).

## Off-by-one (13)

race condition 6.0* [7298c 2407q 0f 0s 0p], off-by-one 6.0* [3561c 53q 3f 0s 0p], memory leak 6.0* [2954c 20548q 0f 0s 0p], buffer overflow 6.0* [0c 1516q 0f 0s 0p], SQL injection 5.0* [11817c 3814q 0f 0s 600p], segfault 5.0* [4817c 13872q 0f 0s 403p], infinite loop 5.0* [1945c 3650q 0f 0s 0p], stack overflow 5.0* [1540c 4220q 0f 0s 0p], Syntax error 5.0* [1402c 9573q 0f 0s 0p], Logic error 5.0* [415c 44q 0f 0s 0p], Typo 5.0* [0c 0q 1f 0s 0p], Infinite recursion 5.0* [0c 69q 0f 0s 0p], deadlock 5.0* [0c 0q 2f 0s 0p]

## Null pointer exception (58)

null pointer dereference 4.3 [2337c 15994q 0f 0s 47p], Cross-site scripting 4.0* [16646c 4495q 0f 0s 55p], Divide by zero 4.0* [9378c 542q 0f 0s 0p], integer overflow 4.0* [6357c 1087q 0f 0s 0p], Type error 4.0* [0c 7782q 0f 0s 0p], Timezone bug 4.0* [0c 0q 0f 0s 8p], Runtime error 4.0* [0c 9882q 0f 0s 0p], Buffer underwrite 3.1 [0c 0q 0f 0s 0p], Y2K 3.0* [30400c 0q 0f 0s 0p], Floating-point precision error 3.0* [1289c 368q 0f 0s 0p], Uncaught exception 3.0* [1172c 762q 0f 0s 0p], Out-of-bounds array index 3.0* [446c 0q 0f 0s 68p], Use of uninitialized variable 3.0* [264c 0q 0f 0s 130p], Code injection 3.0* [0c 2451q 0f 0s 0p], Resource leak 3.0* [0c 211q 0f 0s 0p], Dangling pointer 3.0* [0c 169q 0f 0s 0p], Signed integer overflow 3.0* [0c 0q 0f 0s 77p], thundering herd 3.0* [0c 0q 0f 0s 0p], use-after-free 2.9 [0c 0q 0f 0s 0p], Y2038 2.9 [30928c 66q 0f 0s 13p], Fall-through bug 2.9 [0c 0q 0f 0s 0p], Stale pointer bug 2.8 [48c 0q 0f 0s 0p], Handle leak 2.8 [75c 34q 0f 0s 0p], Character encoding bug 2.7 [9336c 165q 0f 0s 39p], wild pointer 2.6 [0c 0q 0f 0s 0p], use-after-scope 2.6 [0c 0q 0f 0s 0p], Integer underflow 2.6 [809c 0q 0f 0s 0p], File descriptor leak 2.6 [0c 0q 0f 0s 5p], Alloc-dealloc mismatch 2.5 [0c 0q 0f 0s 0p], double free 2.5 [0c 99q 0f 0s 0p], Buffer over-read 2.5 [0c 0q 0f 0s 0p], Format string bug 2.5 [333c 0q 0f 0s 0p], Stale closure 2.5 [0c 0q 0f 0s 7p], Bit rot 2.4 [8970c 0q 0f 0s 0p], Reference count leak 2.4 [0c 0q 0f 0s 0p], Schrödinbug 2.3 [0c 0q 0f 0s 1p], Signedness bug 2.3 [0c 0q 0f 0s 0p], Livelock 2.2 [0c 29q 0f 0s 23p], Reference counting bug 2.1 [0c 0q 0f 0s 0p], Byzantine fault 2.1 [0c 0q 0f 0s 40p], Endianness bug 2.1 [0c 0q 0f 0s 1p], Bohrbug 2.1 [0c 0q 0f 0s 0p], Prompt injection 2.0* [6716c 0q 0f 0s 0p], Stack-based buffer overflow 2.0* [1534c 0q 0f 0s 0p], Assertion failure 2.0* [887c 0q 0f 0s 0p], Unreachable code 2.0* [725c 184q 0f 0s 0p], Leap year problem 2.0* [589c 0q 0f 0s 0p], Heap-based buffer overflow 2.0* [490c 0q 0f 0s 0p], Storage violation 2.0* [48c 0q 0f 0s 0p], Path traversal 2.0* [0c 85q 0f 0s 0p], Uncontrolled recursion 2.0* [0c 0q 0f 0s 0p], Dangling else 2.0* [0c 16q 0f 0s 0p], Stack underflow 2.0* [0c 18q 0f 0s 0p], Integer truncation 2.0* [0c 0q 0f 0s 0p], Invalid free 2.0* [0c 0q 0f 0s 0p], Lost update 2.0* [0c 4q 0f 0s 0p], Starvation 2.0* [0c 0q 0f 0s 0p], Server-side request forgery 1.1 [4735c 26q 0f 0s 135p]

## Memory leak (10)

bit flip 1.9 [669c 0q 0f 0s 187p], TOCTOU 1.7 [4040c 0q 0f 0s 101p], Dirty read 1.7 [0c 41q 0f 0s 5p], false sharing 1.4 [1086c 94q 0f 0s 62p], Clickjacking 1.4 [2254c 137q 0f 0s 66p], Insecure direct object reference 1.1 [604c 0q 0f 0s 52p], Double-checked locking 1.1 [897c 144q 0f 0s 0p], Out-of-bounds write 1.0* [345c 223q 0f 0s 0p], Scunthorpe problem 0.9 [18112c 0q 0f 0s 61p], Mass assignment 0.7 [113c 323q 0f 0s 0p]

## Race condition (21)

Type confusion 1.9 [0c 0q 0f 0s 87p], Dependency confusion 1.8 [0c 0q 0f 0s 32p], Misaligned access 1.8 [0c 0q 0f 0s 30p], Command injection 1.8 [0c 16q 0f 0s 0p], silent data corruption 1.8 [0c 0q 0f 0s 44p], ReDoS 1.7 [1323c 0q 0f 0s 65p], Spurious wakeup 1.7 [0c 19q 0f 0s 4p], Remote file inclusion 1.5 [1788c 27q 0f 0s 0p], Prototype pollution 1.5 [0c 0q 0f 0s 23p], ABA problem 1.5 [1431c 0q 0f 0s 18p], priority inversion 1.4 [947c 17q 0f 0s 0p], NoSQL injection 1.3 [0c 19q 2f 0s 1p], GPS week number rollover 1.2 [1623c 0q 0f 0s 6p], Year 2100 problem 1.0* [4017c 0q 0f 0s 2p], Information disclosure 1.0* [201c 0q 0f 0s 49p], Resource exhaustion 1.0* [94c 0q 0f 0s 88p], Out-of-bounds read 1.0* [0c 0q 0f 0s 33p], Confused deputy 1.0 [2470c 0q 0f 0s 0p], Log forging 0.9 [0c 14q 0f 0s 0p], Billion laughs attack 0.8 [3272c 0q 0f 0s 10p], Algorithm downgrade 0.4 [624c 0q 0f 0s 24p]

## Heisenbug (79)

Numeric truncation error 1.9 [1161c 0q 0f 0s 0p], Sign extension bug 1.9 [0c 0q 0f 0s 0p], Mismatched memory management routines 1.9 [0c 0q 0f 0s 0p], Soft error 1.9 [0c 0q 0f 0s 0p], Lost wakeup 1.8 [0c 0q 0f 0s 1p], Cache stampede 1.8 [0c 0q 0f 0s 0p], Improper null termination 1.8 [1203c 0q 0f 0s 5p], Uncontrolled format string 1.8 [0c 0q 0f 0s 0p], Memory ordering bug 1.7 [0c 0q 0f 0s 0p], Atomicity violation 1.6 [0c 0q 0f 0s 0p], Eval injection 1.6 [452c 0q 0f 0s 1p], Goroutine leak 1.6 [0c 0q 0f 0s 12p], Paper cut bug 1.6 [0c 0q 0f 0s 3p], Fragile binary interface problem 1.6 [24c 0q 0f 0s 0p], XML injection 1.6 [0c 0q 0f 0s 2p], Leap second bug 1.5 [0c 0q 0f 0s 0p], Y10K problem 1.5 [0c 0q 0f 0s 16p], Lock convoy 1.4 [0c 0q 0f 0s 2p], Operator precedence error 1.4 [0c 0q 0f 0s 0p], Unexpected sign extension 1.4 [565c 0q 0f 0s 0p], Signal handler race condition 1.3 [0c 0q 0f 0s 0p], Lock inversion 1.3 [0c 0q 0f 0s 0p], torn write 1.3 [0c 0q 0f 0s 0p], XXE 1.2 [1003c 0q 0f 0s 6p], LDAP injection 1.2 [80c 0q 0f 0s 2p], Stack clash 1.2 [0c 0q 0f 0s 0p], Japanese calendar era bug 1.2 [157c 0q 0f 0s 0p], Strict aliasing violation 1.2 [0c 0q 0f 0s 3p], Z-fighting 1.1 [0c 0q 0f 0s 0p], CRLF injection 1.1 [0c 0q 0f 0s 5p], CSV injection 1.1 [0c 4q 0f 0s 0p], Order violation 1.1 [0c 0q 0f 0s 0p], Double encoding 1.1 [0c 0q 0f 0s 7p], Double fetch 1.1 [0c 0q 0f 0s 0p], Year 2036 problem 1.1 [0c 0q 0f 0s 1p], Sorcerer's Apprentice syndrome 1.1 [279c 0q 0f 0s 1p], Missing memory barrier 1.1 [0c 0q 0f 0s 0p], Y2K22 1.1 [0c 0q 0f 0s 0p], phase-of-the-moon bug 1.0 [0c 0q 0f 0s 0p], Write-what-where condition 1.0 [0c 0q 0f 0s 0p], Unchecked return value 1.0* [0c 0q 0f 0s 0p], Buffer under-read 1.0* [0c 0q 0f 0s 0p], Zip Slip 1.0 [0c 0q 0f 0s 0p], Open redirect 1.0* [0c 0q 0f 0s 0p], Halloween Problem 1.0* [0c 0q 0f 0s 1p], use-after-return 1.0* [0c 0q 0f 0s 0p], Tabnabbing 1.0 [199c 0q 0f 0s 1p], Deserialization of untrusted data 1.0 [0c 0q 0f 0s 4p], Aging-related bug 1.0 [0c 0q 0f 0s 0p], Poison message 0.9 [0c 0q 0f 0s 1p], HTTP request smuggling 0.9 [780c 0q 0f 0s 13p], Lapsed listener problem 0.9 [74c 0q 0f 0s 0p], catastrophic cancellation 0.9 [0c 0q 0f 0s 0p], Static initialization order fiasco 0.9 [0c 0q 0f 0s 5p], XPath injection 0.9 [0c 0q 0f 0s 1p], Write hole 0.9 [0c 0q 0f 0s 0p], Intent spoofing 0.8 [0c 0q 0f 0s 1p], Bridging fault 0.8 [0c 0q 0f 0s 0p], Fandango on core 0.8 [0c 0q 0f 0s 0p], Mandelbug 0.7 [0c 3q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Server-side request forgery: Memory leak -> Null pointer exception — hn "ssrf": 53 in the two years to 2024-12, 154 since (123 of them in the last 12 months), by 41 people before and 135 since in 131 threads; wiki Server-side_request_forgery: 1,048 readers a month in 2024-11, 4,735 now
- Insecure direct object reference: Race condition -> Memory leak — hn "idor": 18 in the two years to 2024-12, 59 since (37 of them in the last 12 months), by 17 people before and 52 since in 50 threads

## Confirmed lines the scores disagree with (never moved)

- null pointer dereference: off-by-one in the bank, scores say npe (null pointer dereference 4.3 [2337c 15994q 0f 0s 47p])
- race condition: npe in the bank, scores say off-by-one (race condition 6.0* [7298c 2407q 0f 0s 0p])
- buffer overflow: npe in the bank, scores say off-by-one (buffer overflow 6.0* [0c 1516q 0f 0s 0p])
- deadlock: npe in the bank, scores say off-by-one (deadlock 5.0* [0c 0q 2f 0s 0p])
- stack overflow: npe in the bank, scores say off-by-one (stack overflow 5.0* [1540c 4220q 0f 0s 0p])
- use-after-free: leak in the bank, scores say npe (use-after-free 2.9 [0c 0q 0f 0s 0p])
- double free: leak in the bank, scores say npe (double free 2.5 [0c 99q 0f 0s 0p])
- integer overflow: leak in the bank, scores say npe (integer overflow 4.0* [6357c 1087q 0f 0s 0p])
- TOCTOU: race in the bank, scores say leak (TOCTOU 1.7 [4040c 0q 0f 0s 101p])
- Y2038: race in the bank, scores say npe (Y2038 2.9 [30928c 66q 0f 0s 13p])
- Bohrbug: race in the bank, scores say npe (Bohrbug 2.1 [0c 0q 0f 0s 0p])
- Schrödinbug: heisenbug in the bank, scores say npe (Schrödinbug 2.3 [0c 0q 0f 0s 1p])
- false sharing: heisenbug in the bank, scores say leak (false sharing 1.4 [1086c 94q 0f 0s 62p])

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
