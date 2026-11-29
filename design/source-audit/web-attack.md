# Source audit: web-attack (Name a web attack)

Status draft, 76 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Injection · ~19 in bank · 10 verified missing

Missing: HTML injection, Code injection, Expression Language injection, JNDI injection, Log injection, Email header injection, XQuery injection, Client-side template injection, Header injection, Out-of-band SQL injection

- ✓ wiki `Category:Injection exploits`: 19 entries, 6 already in the bank, 13 new; lists 1 of the missing (Code injection). New: Arbitrary code execution, Broker injection, CPLINK, Code injection, Email injection, Frame injection, Inter protocol exploitation, Log4Shell, Microsoft Support Diagnostic Tool, Prompt injection
- ✗ github `OWASP/wstg document/4-Web_Application_Security_Testing/07-Input_Validation_Testing`: gh api: gh: Not Found (HTTP 404)
- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 4 of the missing (HTML injection, Code injection, Log injection, XQuery injection): needs an extract regex to harvest

## Compression and TLS side channels · ~3 in bank · 7 verified missing

Missing: TIME attack, HEIST, Lucky Thirteen, POODLE, ROBOT attack, DROWN, Raccoon attack

- ~ wiki `Category:Side-channel attacks`: 31 entries, 1 already in the bank, 30 new (shares almost nothing with the bank: probably not a list of this category). New: Acoustic cryptanalysis, Cache timing attack, Cold boot attack, DMA attack, Differential fault analysis, Downfall, Electromagnetic attack, Foreshadow, Hardware security bug, Hertzbleed
- ✓ wiki `Category:Cryptographic attacks`: 142 entries, 3 already in the bank, 139 new. New: 3 subset meet in the middle attack, Acoustic cryptanalysis, Adaptive chosen ciphertext attack, Adversary, Aircrack ng, Attack model, Banburismus, Biclique attack, Birthday attack, Bit flipping attack
- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 0 of the missing: needs an extract regex to harvest

## Deserialization and pollution · ~4 in bank · 6 verified missing

Missing: Java deserialization, .NET ViewState deserialization, Python pickle deserialization, YAML deserialization, Client-side prototype pollution, Object injection

- ~ github `swisskyrepo/PayloadsAllTheThings Insecure Deserialization`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: DotNET, Files, Images, Java, Node, PHP, Python, Ruby
- ~ github `swisskyrepo/PayloadsAllTheThings Prototype Pollution`: 0 entries, 0 already in the bank, 0 new (shares almost nothing with the bank: probably not a list of this category)
- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 1 of the missing (Object injection): needs an extract regex to harvest

## Session and login · ~6 in bank · 5 verified missing

Missing: Session sidejacking, Session prediction, Brute-force attack, Account enumeration, Dictionary attack

- ✗ github `OWASP/wstg document/4-Web_Application_Security_Testing/06-Session_Management_Testing`: gh api: gh: Not Found (HTTP 404)
- ✗ github `OWASP/wstg document/4-Web_Application_Security_Testing/04-Authentication_Testing`: gh api: gh: Not Found (HTTP 404)
- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 5 of the missing (Session sidejacking, Session prediction, Brute-force attack, Account enumeration, Dictionary attack): needs an extract regex to harvest

## Client-side and redirect · ~11 in bank · 5 verified missing

Missing: Cursorjacking, Cross-frame scripting, UI redress, Frame busting bypass, CORS misconfiguration

- ✗ github `OWASP/wstg document/4-Web_Application_Security_Testing/11-Client-side_Testing`: gh api: gh: Not Found (HTTP 404)
- ✓ url `https://owasp.org/www-community/attacks/`: HTTP 200, 36636 bytes, naming 1 of the missing (Cross-frame scripting): needs fetching (fetch-references.py) and an extract
- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 1 of the missing (Cross-frame scripting): needs an extract regex to harvest

## Cross-site scripting · ~7 in bank · 4 verified missing

Missing: Universal XSS, Self-XSS, Persistent XSS, Non-persistent XSS

- ~ github `swisskyrepo/PayloadsAllTheThings XSS Injection`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: 1   XSS Filter Bypass, 2   XSS Polyglot, 3   XSS Common WAF Bypass, 4   CSP Bypass, 5   XSS in Angular, Files, Images, Intruders
- ✗ wiki `Category:Cross-site scripting`: no such category in the local index
- ✓ url `https://owasp.org/www-community/attacks/xss/`: HTTP 200, 53931 bytes, naming 1 of the missing (Persistent XSS): needs fetching (fetch-references.py) and an extract

## Request and response splitting · ~6 in bank · 4 verified missing

Missing: CL.TE request smuggling, TE.CL request smuggling, H2C smuggling, Request splitting

- ~ github `swisskyrepo/PayloadsAllTheThings Request Smuggling`: 0 entries, 0 already in the bank, 0 new (shares almost nothing with the bank: probably not a list of this category)
- ~ github `swisskyrepo/PayloadsAllTheThings CRLF Injection`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Files
- ✓ url `https://portswigger.net/web-security/request-smuggling`: HTTP 200, 66910 bytes, naming 1 of the missing (Request splitting): needs fetching (fetch-references.py) and an extract

## Traversal, inclusion and XML · ~7 in bank · 4 verified missing

Missing: Billion laughs attack, XInclude attack, XML injection, Quadratic blowup attack

- ~ github `swisskyrepo/PayloadsAllTheThings Directory Traversal`: 1 entries, 0 already in the bank, 1 new (shares almost nothing with the bank: probably not a list of this category). New: Intruder
- ~ github `swisskyrepo/PayloadsAllTheThings File Inclusion`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: Files, Intruders, LFI to RCE, Wrappers
- ~ github `swisskyrepo/PayloadsAllTheThings XXE Injection`: 2 entries, 0 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: Files, Intruders

## Request forgery · ~5 in bank · 2 verified missing

Missing: JSON CSRF, Client-side request forgery

- ✓ url `https://owasp.org/www-community/attacks/csrf`: HTTP 200, 48094 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ~ github `swisskyrepo/PayloadsAllTheThings Server Side Request Forgery`: 4 entries, 0 already in the bank, 4 new (shares almost nothing with the bank: probably not a list of this category). New: Files, Images, Advanced Exploitation, Cloud Instances
- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 0 of the missing: needs an extract regex to harvest

## Cache attacks · ~3 in bank · 2 verified missing

Missing: Cache key injection, Edge Side Include injection

- ~ github `swisskyrepo/PayloadsAllTheThings Web Cache Deception`: 2 entries, 0 already in the bank, 2 new (shares almost nothing with the bank: probably not a list of this category). New: Images, Intruders
- ✓ url `https://portswigger.net/web-security/web-cache-poisoning`: HTTP 200, 48509 bytes, naming 1 of the missing (Cache key injection): needs fetching (fetch-references.py) and an extract
- ✓ local `refs/capec.xml`: a file (3849998 bytes) naming 0 of the missing: needs an extract regex to harvest
