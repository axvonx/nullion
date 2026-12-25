# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: web, HTTP, browser, cookie.

## web-attack

39 candidates; 8 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| cross-site scripting | 0 | 43 | 52 | 0.80 | npe | counts | off-by-one | — |
| SQL injection | 0 | 63 | 54 | 0.80 | npe | counts | off-by-one | — |
| path traversal | 0 | 7 | 11 | 0.80 | npe | counts | off-by-one | — |
| cross-site request forgery | 0 | 5 | 8 | 0.70 | off-by-one | judge | off-by-one | — |
| command injection | 0 | 3 | 6 | 0.58 | npe | judge | npe | — |
| clickjacking | 0 | 4 | 3 | 0.53 | off-by-one | judge | off-by-one | — |
| web cache deception | 0 | 4 | 3 | 0.53 | race | judge | race | — |
| HTTP request smuggling | 0 | 3 | 4 | 0.53 | race | judge | race | — |
| XS-Leaks | 0 | 3 | 2 | 0.44 | race | judge | race | — |
| DNS rebinding | 0 | 4 | 1 | 0.42 | race | judge | race | — |
| open redirect | 0 | 2 | 2 | 0.39 | npe | judge | npe | — |
| DOM-based XSS | 0 | 3 | 1 | 0.38 | race | judge | race | — |
| XPath injection | 0 | 3 | 0 | 0.27 | leak | judge | leak | — |
| mass assignment | 0 | 0 | 4 | 0.26 | leak | judge | leak | — |
| CRLF injection | 0 | 1 | 1 | 0.24 | npe | judge | npe | — |
| server-side template injection | 0 | 0 | 3 | 0.22 | leak | judge | leak | — |
| credential stuffing | 0 | 0 | 3 | 0.22 | race | judge | race | — |
| NoSQL injection | 0 | 2 | 0 | 0.21 | leak | judge | leak | — |
| XML external entity injection | 0 | 0 | 2 | 0.18 | npe | judge | npe | — |
| server-side request forgery | 0 | 0 | 2 | 0.18 | npe | judge | npe | — |
| insecure direct object reference | 0 | 0 | 2 | 0.18 | npe | judge | npe | — |
| local file inclusion | 0 | 1 | 0 | 0.13 | npe | judge | npe | — |
| HTTP parameter pollution | 0 | 1 | 0 | 0.13 | race | judge | race | — |
| XSS worm | 0 | 1 | 0 | 0.13 | race | judge | race | — |
| insecure deserialization | 0 | 0 | 1 | 0.11 | npe | judge | npe | — |
| prototype pollution | 0 | 0 | 1 | 0.11 | womm | pin | leak | — |
| CSV injection | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| subdomain takeover | 0 | 0 | 1 | 0.11 | race | judge | race | — |
| LDAP injection ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| XSLT injection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GraphQL injection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DOM clobbering | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| client-side path traversal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tabnabbing | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| CSS injection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ORM leak | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| server-side include injection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LaTeX injection ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zip slip ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## web-attack
_Name a web attack_

Works on my machine:
- [ ] XS-Leaks
- [ ] web cache deception
- [ ] tabnabbing
- [ ] Tabnabbing
- [ ] DOM clobbering
- [ ] Prototype pollution
- [ ] other: 

Bit Flip:
- [ ] XSS worm
- [ ] Zip slip
- [ ] ORM leak
- [ ] XSLT injection
- [ ] server-side include injection
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 902 |
| harvest | done | 61 |
| filter | done | 84 |
| compare | done | 0 |
| escalate | done | 34 |
| merge | done | 12 |
| obvious | done | 23 |
| recall | failed | 79 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

18/20 sampled answers are members (90%); 15/20 also have an acceptable tier. Not members: Session puzzling (I could not confirm this is a named kind in OWASP, PortSwigger, CWE or a paper, and the strict rule says to reject when unsure. The batch file was not provided, so this needs a source check. Heisenbug would fit if it is real.), LaTeX injection (I could not confirm this is a named attack kind in OWASP, PortSwigger, CWE or a paper; it reads like a niche descriptive name, and the strict rule says to reject when unsure. Heisenbug would be a plausible tier if it is real.).

## Pipeline report

Generated 2026-11-28 19:41 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/web-attack.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (ORM leak; DOM clobbering, tabnabbing, prototype pollution): the owner vets them
- scripts/bank/obvious-draft/web-attack.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 39, pass B kept 38 of 268 harvested lines |
| obvious coverage | PASS | 12/12 obvious answers accepted; skipped: cross-site scripting (its names match 2 different answers) |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/web-attack-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 27/76 answers have a verified link (36%); prompt link yes |
| precision | PASS | 18/20 sampled answers are members (90%), 15/20 with acceptable tier |
| answer count | PASS | 76 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 18 | 18 |
| Memory leak | 9 | 9 |
| Race condition | 28 | 28 |
| Heisenbug | 15 | 15 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## web-attack
_Name a web attack_

Works on my machine:
- [ ] XS-Leaks
- [ ] web cache deception
- [ ] tabnabbing
- [ ] Tabnabbing
- [ ] DOM clobbering
- [ ] Prototype pollution
- [ ] other: 

Bit Flip:
- [ ] XSS worm
- [ ] Zip slip
- [ ] ORM leak
- [ ] XSLT injection
- [ ] server-side include injection
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 902 |
| harvest | done | 61 |
| filter | done | 84 |
| compare | done | 0 |
| escalate | done | 34 |
| merge | done | 12 |
| obvious | done | 23 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 64 |
| precision | done | 33 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-04 05:20 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Universal XSS, Cookie poisoning, Cursorjacking, Null byte injection, POODLE, SSL stripping, Sweet32.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-attack.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:24 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): Form grabbing (Wikipedia lists it in Web security exploits, but it is a malware technique (banking trojans capturing form data in the browser), not an attack on a web app or HTTP; out as malware behaviour.))

- Accepted into their suggested tiers as (auto), no source names them (33): Padding oracle attack, Abuse of Functionality, Blind XPath Injection, Content Spoofing, Cross-Frame Scripting, Cross-Site History Manipulation, Cross-Site Tracing, Cross-User Defacement, Cross-Site Cooking, Direct Dynamic Code Evaluation, Double Encoding, Email injection, Execution After Redirect, Forced browsing, Form action hijacking, Frame injection, Full Path Disclosure, HTTP/2 Rapid Reset attack, History sniffing, IDN homograph attack, IP spoofing via HTTP headers, Log injection, QRLJacking, RSQL injection, Reflected DOM injection, Regular expression denial of service, Resource injection, Self-XSS, Server-Side Includes, Session prediction, Web parameter tampering, Web skimming, Setting Manipulation.
- Folded into an existing answer as an alias (3): HTTP header injection -> CRLF injection, XML external entity (XXE) attack -> XML external entity injection, Cookiemonster attack -> session hijacking.
- Rejected to design/inbox-rejected/web-attack.md: 5.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:47 UTC (Sonnet; precision check 3/3)

- Accepted into their suggested tiers as (auto), no source names them (3): FREAK, Man-in-the-browser attack, Logjam.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-attack.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:30 UTC (Sonnet; precision check 7/7)

- Accepted into their suggested tiers as (auto), no source names them (7): Man-in-the-Browser, Cross-application scripting, HTTP flood, Pixel stealing attack, Semantic URL attack, Session poisoning, Slow DoS attack.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-attack.md: 2.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:03 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Website defacement.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-attack.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:08 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (22): ALPACA, Business logic attack, Cache key injection, Client-side prototype pollution, Cookie bombing, DROWN, Expression language injection, Fat GET request poisoning, File upload attack, HEIST, JWT algorithm confusion, Lucky Thirteen, Out-of-band SQL injection, Password reset poisoning, Raccoon attack, Reflected File Download, h2c smuggling, SOAP injection, Script gadget attack, Server-side prototype pollution, TIME attack, XQuery injection.
- Folded into an existing answer as an alias (7): CL.TE request smuggling -> HTTP request smuggling, JSON CSRF -> cross-site request forgery, HTTP downgrade attack -> SSL stripping, HTTP request splitting -> HTTP response splitting, Java deserialization attack -> insecure deserialization, Pickle deserialization -> insecure deserialization, Unkeyed header poisoning -> Web cache poisoning.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-attack.md: 4.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 02:18 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 8/10, second sample 9/10; flagged (stayed in the Inbox): Frame counting (Not an established web attack name; a generic/obscure term (TLS/video frame counting side channel) with no real source.); Access token injection (Generic/unclear term, not an established named web attack; OAuth-related token injection is a loose description. Source line is empty, memory only.); Filejacking (Real but it is a browser-based file-access trick via social engineering, not a clearly established web attack class; from memory with no article, so not confident it counts.))

- Accepted into their suggested tiers as (auto), no source names them (52): Account pre-hijacking, Authorization code injection, CAPTCHA defeat, Card cracking, Carding, Cookie sandwich, Cookiejacking, Covert redirect, Credential cracking, Denial of inventory, H2.CL request smuggling, H2.TE request smuggling, HTTP request tunnelling, HTTP response smuggling, HTTP verb tampering, HTTP/2 CONTINUATION flood, OAuth mix-up attack, PKCE downgrade attack, Pause-based desync, R.U.D.Y., ROBOT, Rosetta Flash, Single-packet attack, Triple Handshake attack, Web cache entanglement, XML signature wrapping, Broken Object Level Authorization (BOLA), Cache probing, Cookie jar overflow, Cross-site flashing, Cross-site timing attack, Cross-zone scripting, Double-clickjacking, Drag-and-drop jacking, Hash flooding, Pass-the-cookie, Relative Path Overwrite, Scroll-to-text fragment leak, Sidejacking, Slow read attack, 0.CL request smuggling, Blind request tunnelling, Browser-powered request smuggling, CL.0 request smuggling, Client-side cache poisoning, Client-side pause-based desync, HTTP/2 request splitting, HTTP/2 request tunnelling, Pause-based desync attacks, TE.CL, TE.TE, Pause-based CL.0 desync.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-attack.md: 6.
- Left for you in the Inbox: 7 (7 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:18 UTC (Sonnet; its 0 unsure to Opus, which answered 0; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (4): Client-side cache poisoning with a redirect -> Client-side cache poisoning, Non-blind request tunnelling using HEAD requests -> HTTP request tunnelling, Server-side pause-based desync -> Pause-based desync, CL.0 -> CL.0 request smuggling.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-attack.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
