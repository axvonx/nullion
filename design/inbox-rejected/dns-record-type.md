# Rejected from the dns-record-type Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-11-30

- IXFR (suggested: leak) — IXFR is a query-only pseudo-type, excluded by scope
- AXFR (suggested: leak) — AXFR is a query-only pseudo-type, excluded by scope
- MAILB (suggested: heisenbug) — MAILB is a query-only QTYPE with no zone data
- MAILA (suggested: heisenbug) — MAILA is a query-only QTYPE, obsolete, no zone data

## 2026-12-07

- ANY | N_any (suggested: npe) — Query-only pseudo-type, explicitly out of scope.
- AXFR | N_axfr (suggested: leak) — Query-only pseudo-type AXFR, explicitly out of scope.
- IXFR | N_ixfr (suggested: leak) — Query-only pseudo-type IXFR, explicitly out of scope.
- MAILA | N_maila (suggested: heisenbug) — Query-only QTYPE, no zone data.
- MAILB | N_mailb (suggested: heisenbug) — Query-only QTYPE, no zone data.
- RFC 4386 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 5026 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 5509 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 5518 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 5901 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 6118 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 6315 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 6563 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 7314 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 7566 (suggested: heisenbug) — RFC reference, not a record type.
- RFC 8005 (suggested: race) — RFC reference, not a record type.
- RFC 8572 (suggested: race) — RFC reference, not a record type.
- RFC 8749 (suggested: race) — RFC reference, not a record type.
- RFC 8765 (suggested: race) — RFC reference, not a record type.
- RFC 8777 (suggested: race) — RFC reference, not a record type.
- ZONEVERSION | ZONEVERSION TYPE (suggested: race) — ZONEVERSION is an EDNS option, which is out of scope.
- tel (suggested: race) — Likely a URI scheme or service label, not an RR type.

## 2026-12-18

- NXNAME (suggested: heisenbug) — Meta-type 128 with no zone data; scope excludes such pseudo-types.
- CLA/cla-completed-template (suggested: heisenbug) — Registry reference fragment (CLA plus template filename), not a typeable type name.
- EXTERR (suggested: heisenbug) — Registry anchor for Extended DNS Error codes, not an RR type.

## 2026-12-23

- ISO (suggested: heisenbug) — ISO is an organisation, not a DNS RR type.
- RFC 9108 (suggested: heisenbug) — An RFC citation, not a record type.
- RFC 9432 (suggested: heisenbug) — An RFC citation, not a record type.
- RFC 9660 (suggested: heisenbug) — An RFC citation, not a record type.
- UNECE (suggested: heisenbug) — UNECE is an organisation, not a DNS RR type.
- WALLET/wallet-completed-template (suggested: heisenbug) — Template reference string, not a typeable name; add WALLET (TYPE 262) separately.

## 2026-12-25

- AIDISCA (suggested: heisenbug) — the precision check: IANA lists AIDISCA, but it's not a registered RR type; it's likely a registry entry in a different table (e.g. DNS-SD/service or EDNS-related). Unsure it is an RR type, so reject.
- AIINDEX (suggested: heisenbug) — the precision check: Appears on the IANA DNS parameters page, but I can't confirm it has a registered TYPE number; likely a newer registry entry other than an RR type. Reject when unsure.
- NXNAME | NXNAME/nxname-completed-template (suggested: heisenbug) — the precision check: NXNAME is a pseudo-type (RFC 9824 compact denial of existence) used in NSEC type bitmaps, with no zone data; it is out of scope as a query/meta type. The listed form 'NXNAME/nxname-completed-template' is also a registry line, not a clean name.
