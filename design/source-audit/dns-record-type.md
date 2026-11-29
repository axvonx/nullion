# Source audit: dns-record-type (Name a DNS record type)

Status approved, 68 tiered answers, scope spec: NO (sub-kinds below are Haiku proposals).
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Obsolete, experimental and rare · ~3 in bank · 10 verified missing

Missing: NULL, MD, MF, MB, MG, MR, NB, NBSTAT, SINK, GID

- ✓ local `refs/iana-dns-parameters.csv`: a file (7081 bytes) naming 8 of the missing (NULL, MD, MF, MB, MG, MR): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_DNS_record_types.json`: a file (27210 bytes) naming 10 of the missing (NULL, MD, MF, MB, MG, MR): needs an extract regex to harvest

## Transaction and meta pseudo-records · ~3 in bank · 5 verified missing

Missing: ANY, AXFR, IXFR, MAILA, MAILB

- ✓ local `refs/iana-dns-parameters.csv`: a file (7081 bytes) naming 4 of the missing (AXFR, IXFR, MAILA, MAILB): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_DNS_record_types.json`: a file (27210 bytes) naming 5 of the missing (ANY, AXFR, IXFR, MAILA, MAILB): needs an extract regex to harvest

## Network addressing and identifiers · ~13 in bank · 2 verified missing

Missing: EID, NIMLOC

- ✓ local `refs/iana-dns-parameters.csv`: a file (7081 bytes) naming 2 of the missing (EID, NIMLOC): needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_DNS_record_types.json`: a file (27210 bytes) naming 2 of the missing (EID, NIMLOC): needs an extract regex to harvest

## DNSSEC signing and validation · ~14 in bank · 2 verified missing

Missing: NXT, TA

- ✓ github `rthalley/dnspython dns/rdtypes/ANY`: 55 entries, 54 already in the bank, 1 new. New: init
- ✓ local `refs/iana-dns-parameters.csv`: a file (7081 bytes) naming 2 of the missing (NXT, TA): needs an extract regex to harvest

## Address, alias and delegation · ~7 in bank · 1 verified missing

Missing: A6

- ✓ local `refs/iana-dns-parameters.csv`: a file (7081 bytes) naming 1 of the missing (A6): needs an extract regex to harvest
- ✓ github `rthalley/dnspython dns/rdtypes/IN`: 15 entries, 14 already in the bank, 1 new. New: init

## Mail and service location · ~9 in bank · 1 verified missing

Missing: ATMA

- ✓ local `refs/iana-dns-parameters.csv`: a file (7081 bytes) naming 1 of the missing (ATMA): needs an extract regex to harvest
- ✓ github `rthalley/dnspython dns/rdtypes/ANY`: 55 entries, 54 already in the bank, 1 new. New: init

## Free-text and informational · ~6 in bank · 1 verified missing

Missing: MINFO

- ✓ local `refs/wikipedia-lists/List_of_DNS_record_types.json`: a file (27210 bytes) naming 1 of the missing (MINFO): needs an extract regex to harvest
- ✓ github `rthalley/dnspython dns/rdtypes/ANY`: 55 entries, 54 already in the bank, 1 new. New: init

## Geographic location · ~2 in bank · 0 verified missing

- ✓ local `refs/wikipedia-lists/List_of_DNS_record_types.json`: a file (27210 bytes) naming 0 of the missing: needs an extract regex to harvest

## Certificate, key and security binding · ~11 in bank · 0 verified missing

- ✓ local `refs/iana-dns-parameters.csv`: a file (7081 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ local `refs/wikipedia-lists/List_of_DNS_record_types.json`: a file (27210 bytes) naming 0 of the missing: needs an extract regex to harvest
