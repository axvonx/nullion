# Scope: Name a DNS record type
id: dns-record-type · by: claude (draft: the owner may veto any line)

Any resource record type with a registered TYPE number in the IANA DNS parameters registry, whether current, obsolete or experimental, as used in zone data and DNS messages. The record type is the thing named (the RR type), not the software that serves, resolves or edits it, and not the fields inside its data.

## Sub-kinds
- address and alias: A, AAAA, CNAME, DNAME, PTR, A6
- zone and authority: SOA, NS
- mail: MX, SPF
- service location: SRV, NAPTR, URI, SVCB, HTTPS
- security and keys: DNSKEY, DS, RRSIG, NSEC, NSEC3, CAA, TLSA, SSHFP
- host, location and network address: HINFO, LOC, X25, ISDN, GPOS, NSAP
- obsolete and experimental: MD, MF, MR, WKS, NULL, NB, NBSTAT

## Main sources
- List of DNS record types: Wikipedia list of DNS record types (62 names new to the bank)
- rthalley/dnspython/dns/rdtypes/IN: address-class rdata modules (1 names new to the bank)
- rthalley/dnspython/dns/rdtypes/ANY: rdata modules for ANY-class types (1 names new to the bank)

## In
- Any type with a registered TYPE number, including standards-track, historical, obsolete and experimental types.
- Types named by their record type mnemonic (MX, TLSA) or by their common full name when that is how people say it (the mail exchanger record, when meaning MX).

## Out
- Query-only pseudo-types with no zone data: AXFR, IXFR, ANY.
- DNS server, resolver and zone-tool software: BIND, Unbound, dnsmasq, dig, nslookup, named-checkzone.
- Zone-file directives and syntax: $ORIGIN, $TTL, $INCLUDE.
- Fields and parts of record data: MX preference, SRV priority or weight, SOA serial, TLSA usage.
- DNS message parts: flags (AA, RD), RCODEs (NXDOMAIN), opcodes, classes (IN, CH).
- Resource record names and domain names: www, example.com, _sip._tcp.
- EDNS options and unregistered, private-use or draft-only types.

## Examples
- off-by-one: A, MX, CNAME, TXT, SRV
- npe: NS, PTR, SOA, CAA, NAPTR
- leak: SSHFP, DNSKEY, RRSIG, TLSA, NSEC3
- race: DS, DNAME, URI, WKS, SVCB
- heisenbug: X25, ISDN, GPOS, NSAP, MF
