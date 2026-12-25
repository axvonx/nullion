# Scoring: email-standard (Name an email standard or anti-spam scheme)

149 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (3%) | 4 | 0 |
| npe | 26 (17%) | 24 | 0 |
| leak | 10 (7%) | 11 | 0 |
| race | 5 (3%) | 31 | 0 |
| heisenbug | 104 (70%) | 79 | 0 |

Same tier as today: 117/149 (79%).

## Off-by-one (4)

IMAP 5.0* [4131c 6203q 8f 0s 0p], MIME 5.0* [3429c 0q 3f 0s 0p], POP3 5.0* [2848c 1439q 1f 0s 0p], SMTP 4.5 [0c 16177q 0f 0s 0p]

## Null pointer exception (26)

Bayesian filtering 4.1 [0c 0q 0f 0s 0p], SPF 3.8 [16543c 0q 0f 0s 0p], DKIM 3.3 [0c 1224q 1f 0s 0p], DNSBL 3.3 [0c 84q 0f 0s 0p], DMARC 3.2 [8044c 437q 0f 0s 0p], SMTP Authentication 3.2 [600c 431q 0f 0s 0p], ESMTP 3.2 [0c 0q 10f 0s 0p], Spam trap 3.1 [0c 0q 0f 0s 0p], OpenPGP 3.0* [0c 489q 0f 0s 0p], Greylisting 2.9 [436c 31q 0f 0s 0p], SMTPS 2.9 [532c 50q 0f 0s 0p], STARTTLS 2.8 [954c 355q 3f 0s 0p], DomainKeys 2.7 [0c 66q 0f 0s 0p], RFC 822 2.6 [0c 126q 0f 0s 0p], RFC 5322 2.5 [0c 62q 0f 0s 0p], Reverse MX 2.4 [1166c 0q 0f 0s 0p], S/MIME 2.4 [1408c 383q 0f 0s 0p], Challenge–response spam filtering 2.3 [39c 106q 0f 0s 0p], Address munging 2.2 [157c 0q 0f 0s 0p], POP before SMTP 2.2 [37c 0q 5f 0s 0p], PGP/MIME 2.2 [0c 0q 0f 0s 0p], Tarpitting 2.1 [1838c 0q 0f 0s 0p], Quoted-printable 2.0 [1679c 107q 0f 0s 0p], Hashcash 2.0 [7073c 0q 11f 0s 0p], mbox 2.0* [1981c 167q 1f 0s 0p], Sender Rewriting Scheme 1.4 [43569c 0q 0f 0s 0p]^

## Memory leak (10)

Maildir 1.8 [0c 235q 0f 0s 0p], Sender ID 1.6 [149c 37q 0f 0s 0p], Uuencoding 1.6 [774c 58q 0f 0s 0p], MAPI 1.5 [692c 707q 0f 0s 0p], Delivery Status Notification 1.5 [10960c 0q 0f 0s 0p], SMTP Pipelining 1.2 [0c 210q 0f 0s 0p], Email Address Internationalization (EAI) 1.0 [14986c 0q 0f 0s 0p], CHUNKING 0.9 [0c 379q 0f 0s 0p], MHTML 0.8 [0c 171q 0f 0s 0p], JMAP 0.7 [1429c 163q 0f 0s 0p]

## Race condition (5)

Feedback loop 1.9 [272c 25q 0f 0s 0p], Variable envelope return path 1.6 [281c 11q 0f 0s 0p], DANE 1.4 [0c 13q 0f 0s 0p], Local Mail Transfer Protocol 1.3 [336c 11q 0f 0s 0p], Privacy-Enhanced Mail 1.0 [1715c 0q 0f 0s 0p]

## Heisenbug (104)

Sieve 2.0 [798c 0q 2f 895s 0p], Callback verification 1.9 [84c 0q 0f 0s 0p], Forward-confirmed reverse DNS 1.9 [421c 7q 0f 0s 0p], URIBL 1.9 [0c 0q 0f 0s 0p], One-Click Unsubscribe 1.8 [0c 0q 0f 0s 0p], EML 1.8 [0c 0q 0f 0s 0p], DNSWL 1.7 [0c 0q 0f 0s 0p], ARC 1.7 [509c 0q 0f 0s 0p], MTA-STS 1.7 [0c 4q 0f 0s 0p], CRAM-MD5 1.6 [194c 0q 0f 0s 0p], APOP 1.6 [0c 0q 0f 0s 0p], Distributed Checksum Clearinghouse 1.6 [50c 0q 0f 0s 0p], Message Submission (RFC 6409) 1.6 [0c 0q 0f 0s 0p], REQUIRETLS 1.5 [0c 0q 0f 0s 0p], Message Disposition Notification 1.3 [203c 0q 0f 0s 0p], BIMI 1.3 [727c 0q 0f 0s 0p], ENHANCEDSTATUSCODES 1.3 [0c 0q 0f 0s 0p], Bounce Address Tag Validation 1.3 [153c 0q 0f 0s 0p], Nilsimsa 1.3 [40c 0q 0f 0s 0p], Author Domain Signing Practices 1.3 [53c 0q 0f 0s 0p], Abuse Reporting Format 1.2 [149c 0q 0f 0s 0p], X.400 1.2 [480c 0q 0f 0s 0p], DKIM2 1.1 [0c 0q 0f 0s 0p], Designated Mailers Protocol 1.1 [0c 0q 0f 0s 0p], SIZE 1.1 [0c 0q 0f 0s 0p], ACP 123 1.1 [0c 0q 0f 0s 0p], Babyl 1.1 [0c 0q 0f 0s 0p], Autocrypt 1.1 [0c 0q 0f 0s 0p], UUCP mail 1.1 [0c 0q 0f 0s 0p], ManageSieve 1.0 [0c 0q 1f 0s 0p], Nolisting 1.0 [26c 0q 0f 0s 0p], 8BITMIME 1.0 [0c 0q 0f 0s 0p], PST 1.0* [0c 0q 0f 0s 0p], Mail Transfer Protocol (MTP) 1.0* [0c 0q 0f 0s 0p], Caller ID for Email 1.0* [0c 0q 0f 0s 0p], MSG 1.0 [0c 0q 0f 0s 0p], Encoded-word 1.0 [0c 0q 0f 0s 0p], UIDPLUS 1.0 [0c 0q 0f 0s 0p], Mixmaster anonymous remailer 0.9 [0c 0q 1f 0s 0p], Markovian discrimination 0.9 [0c 0q 0f 0s 0p], BURL 0.9 [0c 0q 0f 0s 0p], MIXER 0.9 [0c 0q 1f 0s 0p], Vouch by Reference 0.9 [11c 0q 0f 0s 0p], Exchange ActiveSync 0.8 [460c 0q 0f 0s 0p], Format=Flowed 0.8 [0c 0q 0f 0s 0p], IMAP IDLE 0.8 [345c 0q 0f 0s 0p], SMTPUTF8 0.8 [0c 0q 0f 0s 0p], ETRN 0.8 [0c 0q 0f 0s 0p], Mail-11 0.8 [18c 0q 0f 0s 0p], MMDF 0.8 [0c 0q 0f 0s 0p], TLS-RPT 0.8 [0c 0q 0f 0s 0p], DELIVERBY 0.8 [0c 0q 0f 0s 0p], POP2 0.8 [0c 0q 0f 0s 0p], X.435 0.8 [0c 0q 0f 0s 0p], BinHex 0.8 [181c 0q 0f 0s 0p], RFC 733 0.7 [0c 0q 0f 0s 0p], OPENPGPKEY 0.7 [0c 0q 0f 0s 0p], Lemonade Profile 0.7 [38c 0q 3f 0s 0p], Simple Mail Access Protocol 0.7 [43c 0q 0f 0s 0p], X.420 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
