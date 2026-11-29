# Source audit: bug (Name a type of bug)

Status approved, 109 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Concurrency defects · ~9 in bank · 7 verified missing

Missing: Lost update, Starvation, Atomicity violation, Order violation, Write skew, Phantom read, Thundering herd

- ~ wiki `Category:Concurrency control`: 175 entries, 2 already in the bank, 173 new (shares almost nothing with the bank: probably not a list of this category). New: ACID, Advanced Synchronization Facility, Array Based Queuing Locks, Asynchronous I/O, Atomic commit, Atomic semantics, Atomicity, Banker's algorithm, Barrier, Big data
- ✓ local `refs/foldoc-Dictionary.txt`: a file (5451795 bytes) naming 1 of the missing (Starvation): needs an extract regex to harvest

## Resource management defects · ~5 in bank · 6 verified missing

Missing: Handle leak, Socket leak, Connection leak, Thread leak, Zombie process, Denial of service

- ✓ local `refs/postmortems.txt`: a file (46113 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Software bugs`: 131 entries, 17 already in the bank, 114 new; lists 1 of the missing (Handle leak). New: 1994 Mull of Kintyre Chinook crash, 2015 Seville Airbus A400M crash, 2021 Microsoft Exchange Server data breach, 2023 MOVEit data breach, ACropalypse, Antonio Roberts, Apache Allura, Ariane flight V88, Azure DevOps Server, Badlock

## Time, locale and encoding defects · ~5 in bank · 6 verified missing

Missing: Leap second bug, Daylight saving time bug, Unicode normalization bug, Byte order mark bug, Locale bug, Endianness bug

- ~ wiki `Category:Time zones`: 140 entries, 0 already in the bank, 140 new (shares almost nothing with the bank: probably not a list of this category). New: ASEAN Common Time, Abolition of time zones, Alaska Time Zone, Anglo French Conference on Time keeping at Sea, Anywhere on Earth, Armenia Time, Atlantic Time Zone, Bangladesh Standard Time, Bhutan Time, Bombay Time
- ~ wiki `Category:Character encoding`: 457 entries, 1 already in the bank, 456 new (shares almost nothing with the bank: probably not a list of this category). New: 1829 braille, 8 bit clean, 9969 Braille, A Dark Room, ABC 800, ABICOMP character set, ALCOR, ANSEL, ARIB STD B24 character set, ARPABET

## Web and network security flaws · ~15 in bank · 5 verified missing

Missing: Cross-site request forgery, DOM-based XSS, Stored cross-site scripting, Session fixation, Dangling markup injection

- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 4 of the missing (Cross-site request forgery, DOM-based XSS, Stored cross-site scripting, Session fixation): needs an extract regex to harvest
- ✓ wiki `Category:Computer security exploits`: 472 entries, 22 already in the bank, 450 new; lists 2 of the missing (Cross-site request forgery, Session fixation). New: 2012 LinkedIn hack, 2014 Russian hacker password theft, 2017 Wichita swatting, 2021 Microsoft Exchange Server data breach, 2023 MOVEit data breach, 3 subset meet in the middle attack, Account pre hijacking, Account takeover, Acoustic cryptanalysis, Adaptive chosen ciphertext attack

## Access-control and trust flaws · ~9 in bank · 5 verified missing

Missing: Broken access control, Privilege escalation, Missing authorization, Hardcoded credentials, Insecure default configuration

- ✓ local `refs/attack-enterprise.json`: a file (55277605 bytes) naming 2 of the missing (Privilege escalation, Hardcoded credentials): needs an extract regex to harvest
- ✓ wiki `Category:Computer security exploits`: 472 entries, 22 already in the bank, 450 new; lists 1 of the missing (Privilege escalation). New: 2012 LinkedIn hack, 2014 Russian hacker password theft, 2017 Wichita swatting, 2021 Microsoft Exchange Server data breach, 2023 MOVEit data breach, 3 subset meet in the middle attack, Account pre hijacking, Account takeover, Acoustic cryptanalysis, Adaptive chosen ciphertext attack

## Memory-safety defects · ~20 in bank · 4 verified missing

Missing: Wild pointer, Stack smashing, Heap corruption, Off-by-many

- ✓ wiki `Category:Software bugs`: 131 entries, 17 already in the bank, 114 new. New: 1994 Mull of Kintyre Chinook crash, 2015 Seville Airbus A400M crash, 2021 Microsoft Exchange Server data breach, 2023 MOVEit data breach, ACropalypse, Antonio Roberts, Apache Allura, Ariane flight V88, Azure DevOps Server, Badlock
- ✓ local `refs/foldoc-Dictionary.txt`: a file (5451795 bytes) naming 1 of the missing (Wild pointer): needs an extract regex to harvest
- ✓ local `refs/postmortems.txt`: a file (46113 bytes) naming 0 of the missing: needs an extract regex to harvest

## Injection flaws · ~19 in bank · 4 verified missing

Missing: Server-side template injection, Email header injection, Host header injection, Cypher injection

- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Computer security exploits`: 472 entries, 22 already in the bank, 450 new. New: 2012 LinkedIn hack, 2014 Russian hacker password theft, 2017 Wichita swatting, 2021 Microsoft Exchange Server data breach, 2023 MOVEit data breach, 3 subset meet in the middle attack, Account pre hijacking, Account takeover, Acoustic cryptanalysis, Adaptive chosen ciphertext attack

## Numeric and arithmetic defects · ~6 in bank · 4 verified missing

Missing: Signedness error, Catastrophic cancellation, Loss of significance, Integer conversion error

- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `refs/foldoc-Dictionary.txt`: a file (5451795 bytes) naming 0 of the missing: needs an extract regex to harvest

## Heisenbug family and transient faults · ~11 in bank · 3 verified missing

Missing: Soft error, Single-event upset, Rowhammer

- ~ local `refs/jargon`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: 4.4
- ✓ local `refs/foldoc-Dictionary.txt`: a file (5451795 bytes) naming 0 of the missing: needs an extract regex to harvest

## Logic and control-flow defects · ~10 in bank · 2 verified missing

Missing: Copy-paste error, Regression bug

- ~ local `refs/jargon`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: 4.4
- ✓ local `refs/foldoc-Dictionary.txt`: a file (5451795 bytes) naming 0 of the missing: needs an extract regex to harvest
