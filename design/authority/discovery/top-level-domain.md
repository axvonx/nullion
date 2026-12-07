# Authority discovery: top-level-domain (Name a top-level domain)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- ★ candidate https://data.iana.org/TLD/tlds-alpha-by-domain.txt: head 81/81, bank 364/381, 0 list items. IANA's official plain-text list of every TLD currently in the root zone, one per line. It is the easiest page to harvest for present-day TLDs.
- ★ candidate https://www.iana.org/domains/root/db: head 81/81, bank 372/381, 1626 list items. IANA Root Zone Database: the official table of all delegated TLDs, including .arpa, with their type (generic, country-code, sponsored, infrastructure, test) and
  - new to the bank (examples): aaa, aarp, abarth, abb, abbott, abbvie, abc, able, abogado, abudhabi, academy, accenture, accountant, aco, active, actor, adac, ads, adult, aeg
- ★ candidate https://publicsuffix.org/list/public_suffix_list.dat: head 81/81, bank 371/381, 0 list items. Maintained Public Suffix List source file. It contains every ICANN TLD, but it also has second-level suffixes like .co.uk, so keep only rules without a dot.
- ★ candidate https://en.wikipedia.org/wiki/List_of_Internet_top-level_domains: head 75/81, bank 168/381, 1304 list items. Wikipedia list of all TLDs, with tables for original gTLDs, ccTLDs, IDN ccTLDs, new gTLDs, brand TLDs, test TLDs and deleted or retired TLDs such as .yu, .zr, .
  - new to the bank (examples): Operator, Pseudo-top-level domain, Public Suffix List, cam, kids, ngo/.ong, ooo, cern, alsace, amsterdam, barcelona, bcn, ist, london, melbourne, quebec, sydney, taipei, vegas, vlaanderen
- · https://snapshot.internetx.com/en/these-tlds-do-not-exist-anymore/: head 37/81, bank 68/381, 65 list items. Second list of TLDs that no longer exist, to cross-check the past-TLD part of the category.
- · https://domaindetails.com/kb/technical-guides/deprecated-retired-tlds: head 29/81, bank 64/381, 39 list items. List of deprecated and retired TLDs that are no longer in the root. Use it to add past TLDs, and check its dates against IANA and Wikipedia.
