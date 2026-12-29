# Name a type of bug
id: bug · domain: languages-tools · status: approved
> Any named kind of software bug or defect, security vulnerabilities and the attacks named after them included.

## Off-by-one
- off-by-one | off by one error | obo | fencepost error | OBOE
- null pointer dereference | null pointer | null pointer exception | npe | null dereference
- memory leak
- infinite loop | endless loop
- segfault | segmentation fault
- SQL injection | SQLi | Sql insertion attack | SQLIA | SQL inject | Structured Query Language injection (auto)
- Syntax error | Parse error (auto)
- Logic error | logic bug (auto)
- Typo | typographical error (auto)
- Infinite recursion (auto)

## Works on my machine
- feature
  note: closed: works as intended
- heisenbug
  note: you found one. now it's gone.

## Null pointer exception
- race condition | data race
- buffer overflow | buffer overrun
- deadlock
- stack overflow
- Out-of-bounds array index | index-out-of-range | array index underflow | Out-of-bounds access | index out of bounds | array out of bounds (auto)
- Prompt injection (auto)
- Uncaught exception | unhandled exception (auto)
- Divide by zero | Division by zero | div by zero | division by 0 | dividing by zero | Divide by zero error | Divide by 0 error | Divide by 0 | Divided by Zero | Zero division | Dividing by 0 | Division by zero error | Divided by 0 error | Divided by 0 (auto)
- Use of uninitialized variable | uninitialized variable | uninitialized memory | uninitialised variable (auto)
- Assertion failure | reachable assertion (auto)
- Cross-site scripting | XSS | HTML injection | X-site scripting (auto)
- Code injection | code injection vulnerability (auto)
- Type error | type mismatch (auto)
- Floating-point precision error | rounding error | floating point error | Round-off | Round-off errors (auto)
- Livelock (auto)
- Timezone bug | DST bug | daylight saving bug (auto)
- Character encoding bug | mojibake | encoding error | Krokozyabry | Krakozyabry | Maimunica | Garbage character | Maymunitsa | Кракозя́бры | 文字化け | Krähenfüße (auto)
- Format string bug | format string vulnerability (auto)
- Stack-based buffer overflow | stack buffer overflow | stack buffer overrun | Stack smashing | Smashing the stack (auto)
- Heap-based buffer overflow | heap overflow | heap buffer overflow | heap overrun | heap smashing | CWE-122 (auto)
- Buffer underwrite | buffer underrun | buffer underflow (auto)
- Buffer over-read | CWE-125 (auto)
- Integer underflow (auto)
- Path traversal | directory traversal | dot-dot-slash | Improper Limitation of a Pathname to a Restricted Directory | Path traversal vulnerability | Dot dot slash attack (auto)
- Resource leak | Transmission of Private Resources into a New Sphere (auto)
- File descriptor leak | fd leak (auto)
- Uncontrolled recursion (auto)
- Dangling pointer | expired pointer dereference (auto)
- Bit rot | software rot | code rot | software erosion | software decay | software entropy | Software degradation (auto)
- Leap year problem | Year 1900 problem | leap day bug (auto)
- Handle leak (auto)
- Stale pointer bug | aliasing bug (auto)
- Y2K | y2k bug | millennium bug | Year 2000 problem | Ytwok | 2000 time problem | Y2K computer bug | Y2K glitch | Y2K error | Millennium computer bug (auto)
- wild pointer (auto)
- Server-side request forgery | SSRF | XSPA (auto)
- Dangling else (auto)
- Fall-through bug | implicit fallthrough (auto)
- Signed integer overflow (auto)
- Runtime error (auto)
- Alloc-dealloc mismatch (auto)
- Endianness bug (auto)
- Reference count leak | refcount leak (auto)
- Stale closure (auto)
- Stack underflow (auto)
- Integer truncation (auto)
- Invalid free (auto)
- Reference counting bug (auto)
- Unreachable code (auto)
- thundering herd (auto)
- Byzantine fault | Byzantine failure (auto)
- Lost update (auto)
- Signedness bug | signedness error (auto)
- Starvation (auto)
- use-after-scope (auto)
- Storage violation (auto)

## Memory leak
- use-after-free | uaf
- double free
- integer overflow | arithmetic overflow
- Clickjacking | UI Redress Attack | Tapjacking | user interface redress attack | UI redressing | Clickjack (auto)
- Out-of-bounds write | memory corruption | OOB write (auto)
- Double-checked locking | DCL | Double checked locking pattern | Double check locking (auto)
- Mass assignment | AutoBinding (auto)
- Scunthorpe problem | Sc***horpe problem | S****horpe problem | S....horpe problem | Scunthorpe effect | Sc**thorpe problem (auto)
- Insecure direct object reference | IDOR | CWE-639 (auto)
- bit flip | cosmic ray | cosmic ray bit flip (auto)
- Dirty read (auto)

## Race condition
- TOCTOU | time-of-check to time-of-use
- priority inversion
- ABA problem | aba
- Y2038 | year 2038 problem | y2k38
- Bohrbug
- Billion laughs attack | XML bomb | XEE | XML entity expansion | Improper Restriction of Recursive Entity References in DTDs | Exponential entity expansion attack (auto)
- Remote file inclusion | remote file include | RFI (auto)
- Command injection | OS command injection | shell injection (auto)
- NoSQL injection | NoSQLi (auto)
- Log forging | log injection (auto)
- Confused deputy | Unintended Proxy or Intermediary (auto)
- GPS week number rollover | GPS week rollover | GPS rollover | Global Positioning System week number rollover | WNRO (auto)
- Out-of-bounds read | OOB read (auto)
- Prototype pollution (auto)
- ReDoS | catastrophic backtracking | inefficient regular expression complexity | regular expression denial of service | Regular expression Denial of Service - ReDoS (auto)
- Information disclosure | information leak (auto)
- Resource exhaustion | uncontrolled resource consumption (auto)
- Dependency confusion (auto)
- Algorithm downgrade (auto)
- Type confusion | object type confusion (auto)
- silent data corruption | SDC (auto)
- Spurious wakeup (auto)
- Misaligned access | unaligned access | Misaligned pointer (auto)
- Year 2100 problem (auto)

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
- Tabnabbing | Use of Web Link to Untrusted Target with window.opener Access | CWE-1022 (auto)
- HTTP request splitting | HTTP response splitting | CWE-113 (auto)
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
- HTTP request smuggling | HTTP response smuggling | HTTP smuggling | HRS | CWE-444 (auto)
- Reflection injection | unsafe reflection (auto)
- HQL injection | Hibernate Query Language injection (auto)
- XPath injection (auto)
- XQuery injection (auto)
- Mismatched memory management routines (auto)
- Argument injection (auto)
- LDAP injection | Lightweight Directory Access Protocol injection | CWE-90 (auto)
- XML injection (auto)
- Stale file descriptor (auto)
- EL injection | expression language injection (auto)
- Intent spoofing (auto)
- CRLF injection | carriage return line feed injection (auto)
- Eval injection (auto)
- Deserialization of untrusted data | PHP object injection | insecure deserialization (auto)
- Open redirect | cross-site redirect | cross-domain redirect | unvalidated redirect (auto)
- Higgs-bugson (auto)
- XXE | XML external entity | XML External Entity, XXE | XXE injection (auto)
- Lapsed listener problem (auto)
- Fragile binary interface problem | FBI (auto)
- Sorcerer's Apprentice syndrome | SAS (auto)
- Japanese calendar era bug (auto)
- catastrophic cancellation (auto)
- phase-of-the-moon bug (auto)
- Beaujolais effect (auto)
- Cupertino effect | Auto incorrect (auto)
- Fandango on core (auto)
- Lock convoy (auto)
- Memory ordering bug (auto)
- Sleeping in atomic context | Sleep in atomic context (auto)
- Stack clash (auto)
- Missing memory barrier | missing memory fence (auto)
- Operator precedence error (auto)
- Y2K22 (auto)
- Double encoding (auto)
- Goroutine leak (auto)
- Stuck-at fault (auto)
- Year 2036 problem (auto)
- Cache stampede | dogpile effect (auto)
- Leap second bug (auto)
- Lock inversion (auto)
- Soft error (auto)
- Static initialization order fiasco | SIOF (auto)
- Strict aliasing violation (auto)
- Write hole (auto)
- Write skew (auto)
- Aging-related bug | software aging (auto)
- Bridging fault (auto)
- Halloween Problem (auto)
- Paper cut bug (auto)
- Poison message | poison pill (auto)
- Z-fighting | z-buffer fighting (auto)
- Uncontrolled format string (auto)
- Y10K problem | Year 10,000 problem (auto)
- Atomicity violation (auto)
- Double fetch (auto)
- Lost wakeup | missed wakeup (auto)
- Order violation (auto)
- Sign extension bug (auto)
- use-after-return (auto)

## Bit Flip
- moth | the moth
  note: 1947: the Harvard Mark II logbook, "first actual case of bug being found".

## Inbox
- Lock order inversion (suggested: race)
- core leak (suggested: leak)
- obi-wan error (suggested: leak)
- Stack exhaustion (suggested: leak)
