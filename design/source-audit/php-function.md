# Source audit: php-function (Name a PHP function)

Status draft, 966 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## removed or deprecated functions · ~8 in bank · 4 verified missing

Missing: split, mysql_real_escape_string, set_magic_quotes_runtime, call_user_method

- ✓ url `https://www.php.net/manual/en/indexes.functions.php`: HTTP 200, 1230164 bytes, naming 2 of the missing (split, mysql_real_escape_string): needs fetching (fetch-references.py) and an extract

## date and time functions · ~9 in bank · 2 verified missing

Missing: easter_date, jdtogregorian

- ✓ github `php/doc-en reference/datetime/functions`: 51 entries, 51 already in the bank, 0 new, 100% of it already in the tiers
- ~ github `php/doc-en reference/calendar/functions`: 18 entries, 0 already in the bank, 18 new, 0% of it already in the tiers (shares almost nothing with the bank's tiers: probably not a list of this category); lists 2 of the missing (easter_date, jdtogregorian). New: cal days in month, cal from jd, cal info, cal to jd, easter date, easter days, frenchtojd, gregoriantojd, jddayofweek, jdmonthname

## bundled-extension functions · ~13 in bank · 2 verified missing

Missing: simplexml_load_string, libxml_use_internal_errors

- ✓ github `php/doc-en reference/mbstring/functions`: 65 entries, 65 already in the bank, 0 new, 135% of it already in the tiers
- ✓ github `php/doc-en reference/pcre/functions`: 11 entries, 11 already in the bank, 0 new, 100% of it already in the tiers
- ✓ github `php/doc-en reference/curl/functions`: 34 entries, 34 already in the bank, 0 new, 103% of it already in the tiers

## math and number functions · ~14 in bank · 1 verified missing

Missing: lcg_value

- ✓ github `php/doc-en reference/math/functions`: 45 entries, 45 already in the bank, 0 new, 100% of it already in the tiers
- ✓ github `php/doc-en reference/bc/functions`: 14 entries, 14 already in the bank, 0 new, 100% of it already in the tiers
- ✓ github `php/doc-en reference/gmp/functions`: 52 entries, 52 already in the bank, 0 new, 110% of it already in the tiers

## string functions · ~16 in bank · 0 verified missing

- ✓ github `php/doc-en reference/strings/functions`: 105 entries, 103 already in the bank, 2 new, 98% of it already in the tiers. New: echo, print

## array functions · ~13 in bank · 0 verified missing

- ✓ github `php/doc-en reference/array/functions`: 88 entries, 86 already in the bank, 2 new, 99% of it already in the tiers. New: array, list

## filesystem and stream functions · ~12 in bank · 0 verified missing

- ✓ github `php/doc-en reference/filesystem/functions`: 83 entries, 82 already in the bank, 1 new, 98% of it already in the tiers. New: delete
- ✓ github `php/doc-en reference/stream/functions`: 49 entries, 49 already in the bank, 0 new, 98% of it already in the tiers

## variable, type and function-handling functions · ~12 in bank · 0 verified missing

- ✓ github `php/doc-en reference/var/functions`: 37 entries, 34 already in the bank, 3 new, 92% of it already in the tiers. New: empty, isset, unset
- ✓ github `php/doc-en reference/funchand/functions`: 13 entries, 13 already in the bank, 0 new, 100% of it already in the tiers

## documented aliases · ~8 in bank · 0 verified missing

- ✓ url `https://www.php.net/manual/en/aliases.php`: HTTP 200, 66837 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
