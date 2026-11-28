# Scope: Name a penetration testing tool
id: penetration-testing-tool · by: claude (draft: the owner may veto any line)

A named program or framework that security testers use to find, probe or exploit weaknesses in systems they are authorized to test: network, web, wireless, Active Directory and host. Counts by its program or project name when that is how practitioners say it (nmap, Burp Suite). Not the category, not a technique, and not a single command or module inside a tool.

## Sub-kinds
- network scanning and recon: nmap, masscan, zmap, Angry IP Scanner
- exploitation frameworks: Metasploit, Core Impact, Canvas, Immunity Debugger (as a debugger used in exploit work)
- web application testing: Burp Suite, OWASP ZAP, sqlmap, Nikto, ffuf, gobuster, wfuzz, commix
- password attacks: John the Ripper, Hashcat, Hydra, Medusa, Ophcrack
- wireless: Aircrack-ng, Kismet, Wifite, Reaver, Fern WiFi Cracker
- sniffing and man-in-the-middle: Wireshark, tcpdump, Ettercap, Bettercap, mitmproxy
- Active Directory and Windows: BloodHound, Mimikatz, Rubeus, Impacket, CrackMapExec, PowerSploit
- reconnaissance and OSINT: Maltego, theHarvester, Recon-ng, Amass, Subfinder
- vulnerability scanners: Nessus, OpenVAS, Nuclei, Nexpose
- command-and-control and social engineering: Sliver, Empire, Gophish, Social-Engineer Toolkit

## In
- Named tools and frameworks, commercial or open source, current or historical (Core Impact, Canvas, Fern WiFi Cracker).
- A tool by its program name or project name, with or without a version (Burp, Burp Suite, nmap 7).
- Named tools from any platform, including Windows-only and Python or Go tools.

## Out
- Modules, plugins, scripts and extensions of a tool: Metasploit modules (exploit/windows/smb/ms17_010), NSE scripts, Burp extensions, Meterpreter (a payload).
- Command names and flags (nmap -sS, sqlmap --dump).
- Techniques and attacks: SQL injection, pass-the-hash, Kerberoasting, fuzzing, port scanning.
- Generic categories: port scanner, password cracker, web scanner, fuzzer, debugger.
- Distributions and collections: Kali Linux, Parrot OS, BlackArch, SecLists and rockyou.txt (wordlists).
- Vulnerabilities, exploits and CVEs (EternalBlue, Log4Shell), and standards or frameworks (CVSS, MITRE ATT&CK, OWASP Top 10).
- Individual instances: a team's internal scripts, one-off tools named after a single engagement.

## Examples
- off-by-one: nmap, Metasploit, Burp Suite, Wireshark, sqlmap
- npe: Nikto, Hydra, Aircrack-ng, Ettercap, Nessus
- leak: Maltego, Kismet, theHarvester, Responder, BloodHound
- race: Impacket, CrackMapExec, Medusa, Wifite, Amass
- heisenbug: Rubeus, Sliver, Gophish, Reaver, Recon-ng
