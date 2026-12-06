# Scope: Name an email standard or anti-spam scheme
id: email-standard · by: claude (draft: the owner may veto any line)

A named protocol, message format, authentication or security standard, or anti-spam technique that is used for email, whether current or historical. It is the specification or technique itself (SMTP, DKIM, greylisting), not software that implements it. Software and products (mail servers, clients, providers, filter programs) and generic terms are out. Where an RFC is the standard's usual name (RFC 5322), the RFC counts.

## Sub-kinds
- transport and retrieval protocols: SMTP, ESMTP, IMAP, POP3, LMTP, JMAP
- message formats: MIME, RFC 5322, RFC 822, mbox, Maildir (only if treated as a named format standard)
- sender authentication: SPF, DKIM, DMARC, ARC, BIMI, Sender ID
- email security and encryption: S/MIME, PGP (OpenPGP), STARTTLS, MTA-STS, DANE, TLS-RPT
- legacy mail standards: X.400, UUCP mail, UUencode-based mail
- anti-spam schemes and techniques: greylisting, Hashcash, DNSBL, DomainKeys, Bayesian filtering

## In
- SMTP, IMAP and POP3: accepted here even though they are also tagged network-protocol and well-known-port.
- RFC 5322 and RFC 822: they are the message-format standards and sit within the Accepts line's "format". The same goes for MIME.
- STARTTLS: it is a named email security protocol extension (RFC 3207 for SMTP) and fits the Accepts line's "protocol".
- Bayesian filtering: a named anti-spam technique, so it counts.
- X.400 and UUCP mail: legacy mail standards, and legacy is fine.
- Either the standard's name or its expansion (Sender Policy Framework for SPF).

## Out
- Software and products: SpamAssassin, Sendmail, Postfix, Exim, Gmail, Outlook, Thunderbird. The Accepts line excludes clients, servers and providers.
- Generic terms: spam filter, CAPTCHA, firewall, email encryption, antivirus.
- Non-email protocols and standards that merely carry or relate to mail, such as TLS, DNS, HTTP and LDAP.
- One-off instances: a specific blocklist operator (Spamhaus), a specific DKIM selector, a specific RFC with no widely used name.
- API calls, config symbols and headers (Received:, X-Spam-Score) as such, as opposed to the standard defining them.

## Examples
- off-by-one: SMTP, IMAP, POP3, SPF, DKIM
- npe: DMARC, MIME, S/MIME, greylisting, STARTTLS
- leak: PGP, DNSBL, ARC, Sender ID, RFC 5322
- race: MTA-STS, DANE, BIMI, Hashcash, DomainKeys
- heisenbug: X.400, UUCP mail, Bayesian filtering, LMTP, RFC 822
