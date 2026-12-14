# Name a type of bug
id: bug · domain: languages-tools · status: approved
> Any named kind of software bug or defect.

## Off-by-one
- off-by-one | off by one error | obo | fencepost error | OBOE
- null pointer dereference | null pointer | null pointer exception | npe | null dereference
- memory leak
- infinite loop | endless loop
- segfault | segmentation fault
- SQL injection | SQLi (auto)
- Syntax error (auto)
- Logic error (auto)
- Typo (auto)

## Works on my machine
- heisenbug
  note: The bug that vanishes when you try to observe it — everyone's favorite jargon pick (and our 8-frame tier!).

## Null pointer exception
- race condition | data race
- buffer overflow | buffer overrun
- deadlock
- stack overflow
- Out-of-bounds array index | index-out-of-range | array index underflow | Out-of-bounds access | index out of bounds | array out of bounds (auto)
- Prompt injection (auto)
- Uncaught exception (auto)
- Divide by zero | Division by zero | div by zero (auto)
- Use of uninitialized variable | uninitialized variable | uninitialized memory (auto)
- Assertion failure | reachable assertion (auto)
- Cross-site scripting | XSS | HTML injection (auto)
- Code injection (auto)
- Type error | type mismatch (auto)
- Floating-point precision error | rounding error | floating point error (auto)
- Livelock (auto)
- Timezone bug | DST bug | daylight saving bug (auto)
- Character encoding bug | mojibake | encoding error (auto)
- Format string bug | format string vulnerability (auto)
- Stack-based buffer overflow | stack buffer overflow (auto)
- Heap-based buffer overflow | heap overflow | heap buffer overflow (auto)
- Buffer underwrite | buffer underrun | buffer underflow (auto)
- Buffer over-read (auto)
- Integer underflow (auto)
- Path traversal | directory traversal (auto)
- Resource leak (auto)
- File descriptor leak (auto)
- Uncontrolled recursion (auto)
- Dangling pointer | expired pointer dereference (auto)
- Bit rot | software rot (auto)
- Leap year problem | Year 1900 problem (auto)
- Handle leak (auto)
- Stale pointer bug (auto)
- Y2K | y2k bug | millennium bug | Year 2000 problem (auto)
- wild pointer (auto)
- Server-side request forgery | SSRF | XSPA (auto)

## Memory leak
- use-after-free | uaf
- double free
- integer overflow | arithmetic overflow
- Clickjacking | UI Redress Attack | Tapjacking (auto)
- Out-of-bounds write | memory corruption (auto)
- Double-checked locking | DCL (auto)
- Mass assignment | AutoBinding (auto)
- Scunthorpe problem (auto)
- Insecure direct object reference | IDOR (auto)
- bit flip | cosmic ray | cosmic ray bit flip (auto)

## Race condition
- TOCTOU | time-of-check to time-of-use
- priority inversion
- ABA problem | aba
- Y2038 | year 2038 problem | y2k38
- Bohrbug
- Billion laughs attack | XML bomb | XEE (auto)
- Remote file inclusion | remote file include | RFI (auto)
- Command injection | OS command injection | shell injection (auto)
- NoSQL injection | NoSQLi (auto)
- Log forging (auto)
- Confused deputy (auto)
- GPS week number rollover (auto)
- Out-of-bounds read | OOB read (auto)
- Prototype pollution (auto)
- ReDoS | catastrophic backtracking | inefficient regular expression complexity (auto)
- Information disclosure | information leak (auto)
- Resource exhaustion | uncontrolled resource consumption (auto)
- Dependency confusion (auto)
- Algorithm downgrade (auto)
- Type confusion | object type confusion (auto)
- silent data corruption (auto)
- thundering herd (auto)
- Bridging fault (auto)
- Byzantine fault (auto)
- Halloween Problem (auto)
- Paper cut bug (auto)
- Poison message (auto)
- Z-fighting (auto)

## Heisenbug
- Mandelbug
- Schrödinbug | schrodinbug
- Hindenbug
- false sharing
- torn write | torn read
- Loch Ness monster bug (auto)
- Improper null termination (auto)
- Numeric truncation error (auto)
- Unchecked return value (auto)
- Tabnabbing (auto)
- HTTP request splitting | HTTP response splitting (auto)
- Write-what-where condition | write-what-where (auto)
- CSV injection | formula injection | Excel macro injection (auto)
- Buffer under-read (auto)
- Cross-site WebSocket hijacking | CSWSH (auto)
- Parser differential | insufficiently controlled parser differential (auto)
- ANSI injection (auto)
- Unexpected sign extension (auto)
- Zip Slip (auto)
- Signal handler race condition (auto)
- DLL preloading | binary planting (auto)
- HTTP request smuggling | HTTP response smuggling | HTTP smuggling (auto)
- Reflection injection | unsafe reflection (auto)
- HQL injection (auto)
- XPath injection (auto)
- XQuery injection (auto)
- Mismatched memory management routines (auto)
- Argument injection (auto)
- LDAP injection (auto)
- XML injection (auto)
- Stale file descriptor (auto)
- EL injection | expression language injection (auto)
- Intent spoofing (auto)
- CRLF injection (auto)
- Eval injection (auto)
- Deserialization of untrusted data | PHP object injection (auto)
- Open redirect | cross-site redirect | cross-domain redirect | unvalidated redirect (auto)
- Higgs-bugson (auto)
- XXE | XML external entity (auto)
- Lapsed listener problem (auto)
- Fragile binary interface problem (auto)
- Sorcerer's Apprentice syndrome (auto)
- Japanese calendar era bug (auto)
- catastrophic cancellation (auto)
- phase-of-the-moon bug (auto)
- Beaujolais effect (auto)
- Cupertino effect (auto)
- Fandango on core (auto)
- Storage violation (auto)

## Bit Flip
- moth | the moth
  note: 1947: the Harvard Mark II logbook, "first actual case of bug being found".

## Inbox
- Freeze (suggested: npe)
- Bufferbloat (suggested: race)
- Green lightning (suggested: heisenbug)
- Uncontrolled format string (suggested: race)
