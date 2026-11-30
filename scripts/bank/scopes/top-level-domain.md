# Scope: Name a top-level domain
id: top-level-domain · by: claude (draft: the owner may veto any line)

A label at the right-hand end of a domain name that is or was delegated from the DNS root zone, whatever its type, status or script. This covers current and retired TLDs, generic and country-code TLDs, and the infrastructure TLD .arpa, as recorded in IANA's root-zone database and its historical records. The name asked for is the TLD itself, never a domain registered under it.

## Sub-kinds
- generic: unrestricted gTLDs such as com, org, net, info, xyz, app
- restricted and sponsored: gov, mil, edu, int, biz, name, museum, coop, aero, travel, asia, cat, tel
- infrastructure: arpa, the TLD reserved for Internet naming and protocol infrastructure
- country-code: two-letter ISO 3166-based TLDs such as uk, de, jp, us, and su (USSR, still delegated)
- internationalised country-code: IDN ccTLDs such as рф (xn--p1ai) and 中国 (xn--fiqs8s)
- retired: TLDs once delegated and later removed, such as yu (Yugoslavia, 2010), cs (Serbia and Montenegro, 2006), zr (Zaire, 2001), an (Netherlands Antilles, 2010)

## In
- Every TLD that has ever been in the DNS root zone, including gTLDs added in the 2012 expansion and their predecessors.
- Country-code TLDs, including those whose countries no longer exist, as long as they were delegated.
- Punycode-encoded IDN TLDs, named by their Unicode form or their xn-- form.

## Out
- Second-level and deeper names: co.uk, github.io, example.com, www.example.com. These are registrations or public-suffix entries, not TLDs.
- Special-use names never delegated in the root zone: local, test, localhost, example, invalid, onion.
- Alternative naming roots outside the DNS root: bit (Namecoin), eth (ENS).
- DNS record types, hostnames and labels: A, MX, www, mail.
- Root servers and their operators: a.root-servers.net, IANA, Verisign as operator.
- Registries and registrars that run a TLD: Verisign for .com, GoDaddy as a registrar.
- File and MIME extensions that look like TLDs: exe, pdf, tar.gz.

## Examples
- off-by-one: com, org, net, uk, gov
- npe: int, mil, info, de, jp
- leak: biz, museum, coop, aero, travel
- race: xyz, app, asia, cat, рф
- heisenbug: su, yu, cs, zr, an
