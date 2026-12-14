# Name a DNS record type
id: dns-record-type · domain: os-systems · status: approved
> Any resource record type with a registered TYPE number in the IANA DNS parameters registry.

## Off-by-one
- A | address | IPv4 address | IPv4 address record | address record | A record (auto)
- CNAME | canonical name | alias | alias record | CNAME record | Canonical name record (auto)

## Works on my machine
- LOC | location | geo location | LOC record
  note: RFC 1876's record for a host's latitude, longitude and altitude.

## Null pointer exception
- SOA | start of authority | start of authority record | SOA record (auto)
- SRV | service | service locator | service record | SRV record (auto)
- AAAA | IPv6 address | quad A | IPv6 address record | AAAA record (auto)
- MX | mail exchange | mail exchanger | mail exchange record | MX record (auto)
- NS | name server | name server record | NS record (auto)
- PTR | pointer | reverse | reverse pointer | PTR record (auto)
- TXT | text | text record | TXT record (auto)
- SPF | sender policy framework | SPF record (auto)

## Memory leak
- HTTPS | HTTPS binding | HTTPS RR | HTTPS record (auto)
- EUI48 | MAC address (auto)
- TLSA | TLS association | DANE | DNS-based Authentication of Named Entities (auto)
- URI | uniform resource identifier | URI record (auto)

## Race condition
- CAA | certification authority authorization | CA authorization | CAA record | DNS Certification Authority Authorization (auto)
- SVCB | service binding | generic service binding (auto)
- SSHFP | SSH fingerprint | SSH host key fingerprint | SSHFP record (auto)
- DS | delegation signer | delegation signer record | DS record (auto)

## Heisenbug
- AMTRELAY (auto)
- AVC (auto)
- BRID (auto)
- DSYNC (auto)
- EUI64 (auto)
- GPOS (auto)
- HHIT (auto)
- ISDN (auto)
- L32 (auto)
- L64 (auto)
- NID (auto)
- NINFO (auto)
- RESINFO (auto)
- KX (auto)
- NSAP (auto)
- NSAP-PTR (auto)
- PX (auto)
- WKS | well known services (auto)
- AFSDB | AFS database (auto)
- SIG (auto)
- OPT | OPT record (auto)
- TSIG | transaction signature (auto)
- TKEY | TKEY record (auto)
- CDNSKEY (auto)
- NSEC3PARAM | NSEC3 parameters | NSEC3 params (auto)
- OPENPGPKEY | OpenPGP public key (auto)
- SMIMEA (auto)
- IPSECKEY (auto)
- DHCID | DHCP identifier (auto)
- ZONEMD | zone message digest (auto)
- CSYNC | child to parent synchronization (auto)
- RP | responsible person (auto)
- WALLET (auto)
- KEY (auto)
- DNSKEY | DNS public key (auto)
- RRSIG | resource record signature | RR signature (auto)
- NSEC | next secure (auto)
- NSEC3 | NSEC version 3 | hashed NSEC (auto)
- DNAME | delegation name | DNAME record (auto)
- HIP | host identity protocol (auto)
- NIMLOC (auto)
- ATMA (auto)
- SINK (auto)
- RKEY (auto)
- TALINK (auto)
- UINFO (auto)
- GID (auto)
- DOA (auto)
- TA (auto)
- NBSTAT (auto)
- HINFO | host info | host information (auto)
  note: Names a host's CPU and OS; nearly unused until RFC 8482 recycled it for minimal ANY answers.
- NAPTR | naming authority pointer | NAPTR record (auto)
  note: Rewrites names with regular expressions; ENUM uses it to turn phone numbers into SIP addresses.
- MF (auto)
- MINFO | mailbox information (auto)
- MB (auto)
- MG (auto)
- MR (auto)
- A6 (auto)
- UNSPEC (auto)
- NB (auto)
- CDS | child DS | child delegation signer (auto)
- APL (auto)
- RT | route through (auto)
- LP (auto)
- MD (auto)
- NXT (auto)
- UID (auto)
- CERT | certificate | CERT record (auto)
- DLV | DNSSEC lookaside validation (auto)
- EID (auto)
- X25 (auto)
  note: RFC 1183's record mapping a name to an X.25 packet-switched network address.

## Bit Flip
- NULL
  note: The experimental NULL record (type 10, RFC 1035) can carry arbitrary binary data up to 65535 bytes, so the iodine DNS-tunnelling tool uses it by default to smuggle IP traffic through DNS.

## Inbox
- NXNAME (suggested: heisenbug)
- CLA/cla-completed-template (suggested: heisenbug)
- DELEG (suggested: heisenbug)
- EXTERR (suggested: heisenbug)
