# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: email, e-mail, mail, spam.

## email-standard

74 candidates; 38 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| MIME | 15 | 47 | 7 | 0.93 | off-by-one | counts | npe | — |
| S/MIME | 10 | 21 | 4 | 0.83 | npe | counts | npe | — |
| IMAP | 6 | 6 | 11 | 0.82 | npe | counts | off-by-one | — |
| SMTP | 0 | 30 | 28 | 0.80 | npe | counts | off-by-one | — |
| SMTPS | 0 | 25 | 28 | 0.79 | npe | counts | leak | — |
| DKIM | 2 | 18 | 6 | 0.77 | npe | counts | off-by-one | — |
| SPF | 0 | 12 | 6 | 0.62 | npe | counts | off-by-one | — |
| OpenPGP | 0 | 7 | 6 | 0.56 | leak | judge | leak | — |
| DMARC | 0 | 5 | 6 | 0.53 | npe | judge | npe | — |
| Sieve | 0 | 27 | 1 | 0.51 | leak | counts | race | — |
| POP3 | 0 | 1 | 4 | 0.34 | off-by-one | judge | off-by-one | — |
| X.400 ⚠ counts said leak | 0 | 15 | 0 | 0.33 | heisenbug | judge (override) | heisenbug | — |
| ARC | 0 | 2 | 2 | 0.31 | leak | judge | leak | — |
| Challenge–response spam filtering | 0 | 2 | 2 | 0.31 | leak | judge | leak | — |
| Greylisting | 0 | 4 | 1 | 0.30 | npe | judge | npe | — |
| mbox | 7 | 1 | 0 | 0.28 | leak | judge | leak | — |
| Privacy-Enhanced Mail | 0 | 8 | 0 | 0.26 | race | judge | race | — |
| Hashcash | 0 | 1 | 2 | 0.26 | race | judge | race | — |
| Lemonade Profile | 0 | 4 | 0 | 0.19 | heisenbug | judge | heisenbug | — |
| DNSBL | 0 | 3 | 0 | 0.17 | leak | judge | leak | — |
| DANE | 0 | 3 | 0 | 0.17 | race | judge | race | — |
| Mail-11 | 0 | 2 | 0 | 0.13 | heisenbug | judge | heisenbug | — |
| Sender ID | 0 | 1 | 0 | 0.08 | leak | judge | leak | — |
| JMAP | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| MAPI | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Abuse Reporting Format | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Feedback loop | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Nolisting | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Local Mail Transfer Protocol | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Author Domain Signing Practices | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Forward-confirmed reverse DNS | 0 | 1 | 0 | 0.08 | race | judge | race | — |
| Chung Kwei | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| On-Demand Mail Relay | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| VPIM | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| MHTML | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| Military Message Handling System | 0 | 1 | 0 | 0.08 | heisenbug | judge | heisenbug | — |
| SMTP Authentication ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BIMI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Exchange ActiveSync ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Maildir ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Quoted-printable ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sender Rewriting Scheme ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CRAM-MD5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Variable envelope return path ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Uuencoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bounce Address Tag Validation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vouch by Reference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Certified Server Validation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Callback verification ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Distributed Checksum Clearinghouse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Sparse binary polynomial hashing ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Markovian discrimination ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cost-based anti-spam systems ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| POP before SMTP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Application Configuration Access Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Push-IMAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Simple Mail Access Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Minger Email Address Verification Protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Trusted Email Open Standard ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Transport Neutral Encapsulation Format | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| MIME Object Security Services ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Signed and Encrypted Email Over The Internet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mixmaster anonymous remailer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mixminion ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| T.37 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| IMAP IDLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nilsimsa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Address munging ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Enriched text ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MMDF ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Internet Mail 2000 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QWK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Aeronautical Message Handling System ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): X.400 (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## email-standard
_Name an email standard or anti-spam scheme_

Works on my machine:
- [ ] Hashcash
- [ ] X.400
- [ ] Greylisting
- [ ] Greylisting (email)
- [ ] DNSBL
- [ ] other: 

Bit Flip:
- [ ] Chung Kwei
- [ ] Minger Email Address Verification Protocol
- [ ] Transport Neutral Encapsulation Format
- [ ] Chung Kwei (algorithm)
- [ ] Internet Mail 2000
- [ ] DNSBL
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 39 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 29 |
| aliases | done | 12 |
| recall | failed | 95 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: QWK (QWK is an offline BBS mail packet format, not an email standard in the usual sense. Source line is in the email category, but the Wikipedia title is a disambiguation page. Borderline, so excluded.).

## Pipeline report

Generated 2026-12-06 09:37 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/email-standard.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (Transport Neutral Encapsulation Format; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 66, pass B kept 75 of 2201 harvested lines |
| obvious coverage | PASS | 24/24 obvious answers accepted |
| head recall | PASS | head 30/32 well-known probe answers playable (94%, bar 80% for claude-sonnet-5-5); all depths 57/72 (79%); 14 Inbox-only, 1 added to the Inbox; misses: ManageSieve, CHUNKING, SMTP Pipelining, BURL, POP2, ATPS, Caller ID for Email, TLS-RPT, PGP/MIME, Web Key Directory, Autocrypt, UUCP mail ... (design/recall/email-standard-probe.md) |
| link coverage | PASS | 65/91 answers have an article (65 found now) (71%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 91 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 2 | 2 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 13 | 13 |
| Memory leak | 8 | 8 |
| Race condition | 27 | 27 |
| Heisenbug | 40 | 40 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 15.

Source gaps (report only, adopting a source is the owner's call): 15 listed answers the bank lacks; 12 proposed sources exist (design/source-audit/email-standard.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: Transport Neutral Encapsulation Format**: oddity: It produces the notorious unreadable 'winmail.dat' attachment seen by non-Outlook recipients of Outlook rich-text messages.
- **Works on my machine: none**: No candidate passes all three tests: Hashcash, greylisting, DNSBL and X.400 are textbook answers that tech-literate players type sincerely, and the oddities are obscure rather than known as in-jokes.

Contenders:

- Bit Flip: Chung Kwei: oddity: IBM researchers built the Chung Kwei spam filter (CEAS 2004) by applying Teiresias, a pattern-discovery algorithm from gene-sequence analysis, to email.
- Bit Flip: Hashcash: first: Adam Back's 1997 Hashcash proof-of-work scheme is cited in Satoshi Nakamoto's Bitcoin whitepaper as the basis of Bitcoin's mining.
- Works on my machine: X.400: Old hands bring up the OSI mail standard that lost to SMTP, with its sprawling attribute-style addresses, but it is a textbook legacy answer that many players would type sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## email-standard
_Name an email standard or anti-spam scheme_

Works on my machine:
- [ ] Hashcash
- [ ] X.400
- [ ] Greylisting
- [ ] Greylisting (email)
- [ ] DNSBL
- [ ] other: 

Bit Flip:
- [ ] Chung Kwei
- [ ] Minger Email Address Verification Protocol
- [ ] Transport Neutral Encapsulation Format
- [ ] Chung Kwei (algorithm)
- [ ] Internet Mail 2000
- [ ] DNSBL
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 8 |
| harvest | done | 0 |
| filter | done | 39 |
| compare | done | 0 |
| escalate | done | 22 |
| merge | done | 29 |
| aliases | done | 12 |
| recall | done | 11 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 5 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:07 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (11): ManageSieve, POP2, ATPS, Caller ID for Email, TLS-RPT, PGP/MIME, Web Key Directory (WKD), Autocrypt, UUCP mail, RFC 733, Early talker detection.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/email-standard.md: 0.
- Left for you in the Inbox: 4 (4 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:56 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 9/10; flagged (rejected): Unlisting (Memory-only with no article or source line; not confident it is an established technique distinct from nolisting or greylisting.))

- Accepted into their suggested tiers as (auto), no source names them (48): CHUNKING, SMTP Pipelining, BURL, BinHex, 8BITMIME, ACP 123, APOP, Babyl, Batch SMTP, BinkP, CONDSTORE, DELIVERBY, DKIM2, DMSP, DNSWL, De-Mail, Designated Mailers Protocol, EML, EMLX, EMSI, ENHANCEDSTATUSCODES, Encoded-word, FTS-0001, Format=Flowed, IMAP METADATA, IMAP MOVE, IMAP NAMESPACE, IMAP NOTIFY, Identified Internet Mail, MIXER, MSG, Mail Box Protocol, OPENPGPKEY, One-Click Unsubscribe, PST, QMQP, QMTP, QRESYNC, REQUIRETLS, Reverse MX, SIZE, SMIMEA, UIDPLUS, X.411, X.413, X.420, X.435, pEp.
- Folded into an existing answer as an alias (4): DMARCbis -> DMARC, IMAP2 -> IMAP, RHSBL -> DNSBL, PIPELINING -> SMTP Pipelining.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/email-standard.md: 2.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:14 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 0/1; flagged (rejected): Blacklist (Generic access-control/filtering term rather than a named email standard or scheme; the email-specific form is DNSBL (DNS blacklist). The only evidence is model memory and a general 'Blacklisting' article.))

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/email-standard.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
