# Source audit: email-standard (Name an email standard or anti-spam scheme)

Status draft, 91 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## transport and retrieval protocols · ~15 in bank · 5 verified missing

Missing: ManageSieve, CHUNKING, SMTP Pipelining, BURL, POP2

- ✓ wiki `Category:Internet mail protocols`: 23 entries, 19 already in the bank, 4 new, 83% of it already in the tiers. New: Message submission agent, Message transfer agent, Opportunistic TLS, PHPMailer
- ✓ local `refs/iana-service-names-port-numbers.csv`: a file (1159159 bytes) naming 2 of the missing (ManageSieve, POP2): needs an extract regex to harvest
- ✓ local `refs/rfc-index.xml`: a file (13769422 bytes) naming 4 of the missing (ManageSieve, CHUNKING, BURL, POP2): needs an extract regex to harvest

## email security and encryption · ~7 in bank · 4 verified missing

Missing: TLS-RPT, PGP/MIME, Web Key Directory, Autocrypt

- ✗ wiki `Category:Email encryption`: no such category in the local index
- ✓ url `https://en.wikipedia.org/wiki/Email_encryption`: HTTP 200, 123456 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## legacy mail standards · ~3 in bank · 3 verified missing

Missing: UUCP mail, BinHex, RFC 733

- ✓ wiki `Category:Internet mail protocols`: 23 entries, 19 already in the bank, 4 new, 83% of it already in the tiers. New: Message submission agent, Message transfer agent, Opportunistic TLS, PHPMailer
- ✓ local `refs/foldoc-Dictionary.txt`: a file (5451795 bytes) naming 3 of the missing (UUCP mail, BinHex, RFC 733): needs an extract regex to harvest

## sender authentication · ~10 in bank · 2 verified missing

Missing: ATPS, Caller ID for Email

- ✓ wiki `Category:Email authentication`: 123 entries, 35 already in the bank, 88 new, 32% of it already in the tiers. New: ARMM, Ad blocking, Amavis, Android Privacy Guard, Anti Spam Research Group, Anti spam appliances, Anti spam techniques, Anubis, Apache SpamAssassin, Backscatter
- ✓ url `https://en.wikipedia.org/wiki/Email_authentication`: HTTP 200, 213568 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## anti-spam schemes and techniques · ~12 in bank · 1 verified missing

Missing: Early talker detection

- ✓ wiki `Category:Anti-spam`: 88 entries, 23 already in the bank, 65 new, 31% of it already in the tiers. New: ARMM, Ad blocking, Akismet, Amavis, Anti Spam SMTP Proxy, Anti spam appliances, Anti spam techniques, Anubis, Apache SpamAssassin, Barracuda Networks
- ✓ url `https://en.wikipedia.org/wiki/Anti-spam_techniques`: HTTP 200, 358616 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## message formats · ~10 in bank · 0 verified missing

- ✓ wiki `Category:Email`: 612 entries, 65 already in the bank, 547 new, 11% of it already in the tiers. New: 2014 Sony Pictures hack, 2016 Democratic National Committee email leak, 2016 United States election leaks, 2017 Macron e mail leaks, 2021 FBI email hack, 419eater, ALL IN 1, ASCII ribbon campaign, Acompli, ActiveCampaign
- ✓ local `refs/rfc-index.xml`: a file (13769422 bytes) naming 0 of the missing: needs an extract regex to harvest
