# Source audit: penetration-testing-tool (Name a penetration testing tool)

Status draft, 65 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## Active Directory and Windows · ~7 in bank · 7 verified missing

Missing: Kerbrute, Certipy, Evil-WinRM, Enum4linux, Pypykatz, Snaffler, SharpHound

- ~ github `fortra/impacket examples`: 70 entries, 1 already in the bank, 69 new (shares almost nothing with the bank: probably not a list of this category). New: CheckLDAPStatus, DumpNTLMInfo, Get GPPPassword, GetADComputers, GetADUsers, GetLAPSPassword, GetNPUsers, GetUserSPNs, addcomputer, atexec
- ~ github `PowerShellMafia/PowerSploit Recon`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: Dictionaries, Get ComputerDetail, Get HttpStatus, Invoke CompareAttributesForClass, Invoke Portscan, Invoke ReverseDnsLookup, PowerView, Recon, Recon
- ✓ local `refs/attack-enterprise.json`: a file (55277605 bytes) naming 0 of the missing: needs an extract regex to harvest

## network scanning and recon · ~4 in bank · 6 verified missing

Missing: hping3, Unicornscan, arp-scan, netdiscover, nbtscan, fping

- ~ wiki `Category:Port scanners`: 11 entries, 2 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: Ipswitch, Inc., Netcat, Paessler PRTG, Panorama9, Port scanner, ShieldsUP, SolarWinds, Sparrowiq, Superscan
- ~ github `nmap/nmap scripts`: 620 entries, 0 already in the bank, 620 new (shares almost nothing with the bank: probably not a list of this category). New: acarsd info, address info, afp brute, afp ls, afp path vuln, afp serverinfo, afp showmount, ajp auth, ajp brute, ajp headers
- ~ local `refs/git/tldr`: 57 entries, 0 already in the bank, 57 new (shares almost nothing with the bank: probably not a list of this category). New: CLIENT SPECIFICATION, LICENSE, pages, COMMUNITY ROLES, pages, pages, pages, pages, pages, pages

## web application testing · ~15 in bank · 6 verified missing

Missing: Dirsearch, feroxbuster, XSStrike, BeEF, WPScan, Dalfox

- ✗ wiki `Category:Web vulnerability scanners`: no such category in the local index
- ✓ url `https://owasp.org/www-community/Vulnerability_Scanning_Tools`: HTTP 200, 31091 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract

## password attacks · ~6 in bank · 6 verified missing

Missing: Patator, Ncrack, RainbowCrack, Crunch, CeWL, Pwdump

- ✓ wiki `Category:Password cracking software`: 15 entries, 6 already in the bank, 9 new; lists 1 of the missing (RainbowCrack). New: Crack, DSniff, DaveGrohl, ElcomSoft, Hail Mary Cloud, Kon Boot, L0phtCrack, Password cracking, RainbowCrack
- ✓ local `refs/attack-enterprise.json`: a file (55277605 bytes) naming 0 of the missing: needs an extract regex to harvest

## wireless · ~5 in bank · 6 verified missing

Missing: Airgeddon, Wifiphisher, Bully, Pyrit, mdk4, Fluxion

- ✓ local `refs/attack-enterprise.json`: a file (55277605 bytes) naming 0 of the missing: needs an extract regex to harvest
- ~ github `aircrack-ng/aircrack-ng scripts`: 8 entries, 0 already in the bank, 8 new (shares almost nothing with the bank: probably not a list of this category). New: Makefile, airdrop ng, airgraph ng, airmon ng.freebsd, airmon ng, airodump ng oui update, dcrack, versuck ng

## reconnaissance and OSINT · ~5 in bank · 6 verified missing

Missing: SpiderFoot, Sherlock, Photon, Metagoofil, FOCA, Datasploit

- ~ wiki `Category:Open-source intelligence`: 55 entries, 0 already in the bank, 55 new (shares almost nothing with the bank: probably not a list of this category). New: AltLaw, Ambient awareness, Belarusian Hajun project, Bellingcat, Christiaan Triebert, Christo Grozev, Co occurrence network, Collaborative intelligence, Conflict Intelligence Team, Cyber threat intelligence
- ✗ github `lanmaster53/recon-ng modules`: gh api: gh: Not Found (HTTP 404)

## vulnerability scanners · ~4 in bank · 6 verified missing

Missing: Qualys, Retina, GFI LanGuard, Lynis, Trivy, Vuls

- ✗ wiki `Category:Vulnerability scanners`: no such category in the local index
- ✓ local `refs/attack-enterprise.json`: a file (55277605 bytes) naming 3 of the missing (Qualys, Lynis, Trivy): needs an extract regex to harvest

## command-and-control and social engineering · ~6 in bank · 6 verified missing

Missing: Mythic, Havoc, Koadic, Merlin, Evilginx, King Phisher

- ~ github `BC-SECURITY/Empire empire/server/modules`: 9 entries, 0 already in the bank, 9 new (shares almost nothing with the bank: probably not a list of this category). New: bof, csharp, powershell, powershell template, powershell template, python, python jobs template, python template, python template
- ~ wiki `Category:Social engineering (security)`: 56 entries, 0 already in the bank, 56 new (shares almost nothing with the bank: probably not a list of this category). New: 419eater, Advance fee scam, Black money scam, Blackmail, Certified social engineering prevention specialist, Christopher Hadnagy, ClickFix, Clickjacking, CovidLock, Cyber espionage
- ✓ local `refs/attack-enterprise.json`: a file (55277605 bytes) naming 2 of the missing (Mythic, Havoc): needs an extract regex to harvest

## exploitation frameworks · ~3 in bank · 5 verified missing

Missing: Armitage, RouterSploit, Exploit Pack, Pwntools, Exploit-DB

- ~ github `rapid7/metasploit-framework modules/exploits`: 24 entries, 0 already in the bank, 24 new (shares almost nothing with the bank: probably not a list of this category). New: aix, android, apple ios, bsd, bsdi, example, example, example linux persistence, example linux priv esc, example webapp
- ~ github `rapid7/metasploit-framework modules/auxiliary`: 21 entries, 0 already in the bank, 21 new (shares almost nothing with the bank: probably not a list of this category). New: admin, analyze, bnat, client, cloud, crawler, dos, example, example, fileformat
- ✓ local `refs/attack-enterprise.json`: a file (55277605 bytes) naming 0 of the missing: needs an extract regex to harvest

## sniffing and man-in-the-middle · ~5 in bank · 5 verified missing

Missing: dsniff, sslstrip, Scapy, Driftnet, netsniff-ng

- ✗ wiki `Category:Packet analyzers`: no such category in the local index
- ~ github `mitmproxy/mitmproxy examples`: 3 entries, 0 already in the bank, 3 new (shares almost nothing with the bank: probably not a list of this category). New: addons, contrib, keys
- ✓ local `refs/attack-enterprise.json`: a file (55277605 bytes) naming 0 of the missing: needs an extract regex to harvest
