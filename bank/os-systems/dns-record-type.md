# Name a DNS record type
id: dns-record-type · domain: os-systems · status: approved
> Any resource record type with a registered TYPE number in the IANA DNS parameters registry.

## Off-by-one
- A | address | IPv4 address | IPv4 address record | address record | A record (auto)
- CNAME | canonical name | alias | alias record | CNAME record | Canonical name record | Canonical domain name (auto)

## Works on my machine
- LOC | location | geo location | LOC record
  note: RFC 1876's record for a host's latitude, longitude and altitude.

## Null pointer exception
- SOA | start of authority | start of authority record | SOA record | SOA Resource Record (auto)
- SRV | service | service locator | service record | SRV record | service locator record | SRV resource record (auto)
- AAAA | IPv6 address | quad A | IPv6 address record | AAAA record (auto)
- MX | mail exchange | mail exchanger | mail exchange record | MX record | mail exchanger record (auto)
- NS | name server | name server record | NS record (auto)
- PTR | pointer | reverse | reverse pointer | PTR record (auto)
- TXT | text | text record | TXT record (auto)
- SPF | sender policy framework | SPF record | Sender Policy Framework record (auto)

## Memory leak
- HTTPS | HTTPS binding | HTTPS RR | HTTPS record (auto)
- EUI48 | MAC address (auto)
- TLSA | TLS association | DANE | DNS-based Authentication of Named Entities (auto)
- URI | uniform resource identifier | URI record (auto)

## Race condition
- CAA | certification authority authorization | CA authorization | CAA record | DNS Certification Authority Authorization | Certificate Authority Authorization | DNS CAA (auto)
- SVCB | service binding | generic service binding (auto)
- SSHFP | SSH fingerprint | SSH host key fingerprint | SSHFP record | Secure Shell fingerprint record | SSH Public Key Fingerprint record | SSHFP Resource Record (auto)
- DS | delegation signer | delegation signer record | DS record (auto)

## Heisenbug
- AMTRELAY | Automatic Multicast Tunneling Relay (auto)
- AVC (auto)
- BRID (auto)
- DSYNC (auto)
- EUI64 (auto)
- GPOS | geographical position (auto)
- HHIT (auto)
- ISDN | Integrated Services Digital Network (auto)
- L32 (auto)
- L64 (auto)
- NID | Node Identifier (auto)
- NINFO (auto)
- RESINFO (auto)
- KX | key exchanger (auto)
- NSAP | network service access point (auto)
- NSAP-PTR | NSAP pointer | Network Service Access Point pointer (auto)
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
- SMIMEA | S/MIME certificate association (auto)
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
- ATMA | ATM address (auto)
- SINK (auto)
- RKEY (auto)
- TALINK | Trust Anchor Link (auto)
- UINFO (auto)
- GID | Group Identifier (auto)
- DOA (auto)
- TA | DNSSEC Trust Authorities (auto)
- NBSTAT (auto)
- HINFO | host info | host information (auto)
  note: Names a host's CPU and OS; nearly unused until RFC 8482 recycled it for minimal ANY answers.
- NAPTR | naming authority pointer | NAPTR record | Name Authority Pointer (auto)
  note: Rewrites names with regular expressions; ENUM uses it to turn phone numbers into SIP addresses.
- MF | Mail Forwarder (auto)
- MINFO | mailbox information (auto)
- MB (auto)
- MG | Mail Group (auto)
- MR | Mail Rename (auto)
- A6 (auto)
- UNSPEC (auto)
- NB (auto)
- CDS | child DS | child delegation signer (auto)
- APL | address prefix list (auto)
- RT | route through (auto)
- LP | locator pointer (auto)
- MD | Mail Destination (auto)
- NXT (auto)
- UID | User Identifier (auto)
- CERT | certificate | CERT record (auto)
- DLV | DNSSEC lookaside validation (auto)
- EID | Endpoint Identifier (auto)
- X25 (auto)
  note: RFC 1183's record mapping a name to an X.25 packet-switched network address.
- DELEG (auto)

## Bit Flip
- NULL
  note: The experimental NULL record (type 10, RFC 1035) can carry arbitrary binary data up to 65535 bytes, so the iodine DNS-tunnelling tool uses it by default to smuggle IP traffic through DNS.

## Inbox
- AIDISCA (suggested: heisenbug)
- AIINDEX (suggested: heisenbug)
- CLA (suggested: heisenbug)
- IPN (suggested: heisenbug)
- NXNAME | NXNAME/nxname-completed-template (suggested: heisenbug)
