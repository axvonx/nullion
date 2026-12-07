# Source audit: well-known-port (Name a well-known port number)

Status draft, 701 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## databases and data stores · ~13 in bank · 3 verified missing

Missing: 9042, 2181, 8086

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 2 of the missing (2181, 8086): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_TCP_and_UDP_port_numbers.json`: 1034 entries, 114 already in the bank, 920 new, 10% of it already in the tiers. New: 1C:Enterprise, 3CX Phone System, 3GPP, 9P, AMMYY, ANSI, AOL Instant Messenger, APC by Schneider Electric, API, ARINC
- ~ local `refs/wikipedia-lists/List_of_relational_database_management_systems.json`: 199 entries, 8 already in the bank, 191 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: Relational database management system, Database, Relational database, NoSQL, Database normalization, Relational algebra, Relational model, Object–relational database, 4th Dimension, ACID

## web and transport security · ~8 in bank · 1 verified missing

Missing: 8000

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 1 of the missing (8000): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_TCP_and_UDP_port_numbers.json`: 1034 entries, 114 already in the bank, 920 new, 10% of it already in the tiers. New: 1C:Enterprise, 3CX Phone System, 3GPP, 9P, AMMYY, ANSI, AOL Instant Messenger, APC by Schneider Electric, API, ARINC
- ✓ local `src/nmap/nmap-services`: a file (998268 bytes) naming 1 of the missing (8000): needs an extract regex to harvest

## network management and logging · ~14 in bank · 1 verified missing

Missing: 3784

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 1 of the missing (3784): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_TCP_and_UDP_port_numbers.json`: 1034 entries, 114 already in the bank, 920 new, 10% of it already in the tiers. New: 1C:Enterprise, 3CX Phone System, 3GPP, 9P, AMMYY, ANSI, AOL Instant Messenger, APC by Schneider Electric, API, ARINC
- ✓ local `src/nmap/nmap-services`: a file (998268 bytes) naming 1 of the missing (3784): needs an extract regex to harvest

## remote access and shell · ~10 in bank · 0 verified missing

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_TCP_and_UDP_port_numbers.json`: 1034 entries, 114 already in the bank, 920 new, 10% of it already in the tiers. New: 1C:Enterprise, 3CX Phone System, 3GPP, 9P, AMMYY, ANSI, AOL Instant Messenger, APC by Schneider Electric, API, ARINC
- ✓ local `src/nmap/nmap-services`: a file (998268 bytes) naming 0 of the missing: needs an extract regex to harvest

## file transfer and sharing · ~12 in bank · 0 verified missing

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_TCP_and_UDP_port_numbers.json`: 1034 entries, 114 already in the bank, 920 new, 10% of it already in the tiers. New: 1C:Enterprise, 3CX Phone System, 3GPP, 9P, AMMYY, ANSI, AOL Instant Messenger, APC by Schneider Electric, API, ARINC
- ~ wiki `Category:File transfer protocols`: 135 entries, 5 already in the bank, 130 new, 4% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category). New: 9P, Ace Stream, Amazon Elastic File System, Archie, B protocol, BATON Overlay, BLAST, Background Intelligent Transfer Service, BiModem, BitVault

## mail · ~9 in bank · 0 verified missing

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_TCP_and_UDP_port_numbers.json`: 1034 entries, 114 already in the bank, 920 new, 10% of it already in the tiers. New: 1C:Enterprise, 3CX Phone System, 3GPP, 9P, AMMYY, ANSI, AOL Instant Messenger, APC by Schneider Electric, API, ARINC
- ✗ wiki `Category:Email protocols`: no such category in the local index

## naming, addressing and time · ~15 in bank · 0 verified missing

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_TCP_and_UDP_port_numbers.json`: 1034 entries, 114 already in the bank, 920 new, 10% of it already in the tiers. New: 1C:Enterprise, 3CX Phone System, 3GPP, 9P, AMMYY, ANSI, AOL Instant Messenger, APC by Schneider Electric, API, ARINC
- ✓ local `src/nmap/nmap-services`: a file (998268 bytes) naming 0 of the missing: needs an extract regex to harvest

## legacy and informational services · ~15 in bank · 0 verified missing

- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_TCP_and_UDP_port_numbers.json`: 1034 entries, 114 already in the bank, 920 new, 10% of it already in the tiers. New: 1C:Enterprise, 3CX Phone System, 3GPP, 9P, AMMYY, ANSI, AOL Instant Messenger, APC by Schneider Electric, API, ARINC
- ✓ local `src/nmap/nmap-services`: a file (998268 bytes) naming 0 of the missing: needs an extract regex to harvest
