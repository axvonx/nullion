# Scoring: penetration-testing-tool (Name a penetration testing tool)

66 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 40 (61%) | 40 | 0 |
| leak | 6 (9%) | 6 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 18 (27%) | 18 | 0 |

Same tier as today: 66/66 (100%).

## Off-by-one (1)

Nmap 4.5 [4202c 1472q 51f 0s 218p]

## Null pointer exception (40)

Wireshark 4.1 [7060c 4586q 49f 0s 372p], Metasploit 4.0 [0c 310q 13f 0s 57p], Burp Suite 4.0 [3411c 0q 18f 0s 0p], Netcat 3.6 [0c 1613q 0f 0s 122p], John the Ripper 3.4 [2055c 15q 26f 0s 9p], sqlmap 3.3 [192c 126q 23f 39074s 22p], OWASP ZAP 3.2 [1381c 0q 1f 0s 11p], Nessus 3.1 [1339c 117q 6f 0s 23p], Hydra 3.1 [616c 107q 21f 12607s 0p], Aircrack-ng 3.0 [1487c 142q 33f 7976s 16p], tcpdump 3.0 [994c 2014q 47f 0s 122p], Mimikatz 3.0 [1179c 0q 3f 22004s 7p], SearchSploit 2.9 [0c 0q 0f 0s 0p], Nikto 2.8 [0c 0q 20f 0s 0p], Cobalt Strike 2.8 [0c 0q 0f 0s 0p], gobuster 2.7 [0c 0q 15f 14364s 5p], mitmproxy 2.6 [0c 492q 19f 47249s 169p], masscan 2.6 [0c 0q 18f 0s 13p], Hashcat 2.6 [1445c 57q 28f 0s 53p], Social-Engineer Toolkit 2.6 [0c 0q 0f 0s 0p], BloodHound 2.6 [0c 0q 5f 0s 0p], Ettercap 2.4 [602c 5q 22f 0s 4p], Maltego 2.4 [0c 0q 7f 0s 5p], Impacket 2.4 [0c 18q 0f 0s 5p], Acunetix 2.3 [0c 0q 0f 0s 2p], Angry IP Scanner 2.3 [0c 0q 10f 0s 1p], Responder 2.3 [0c 0q 5f 0s 0p], Cain & Abel 2.3 [1068c 0q 0f 0s 11p], OpenVAS 2.3 [832c 99q 11f 0s 5p], Nexpose 2.3 [0c 5q 0f 0s 1p], Nuclei 2.3 [0c 0q 20f 0s 0p], Empire 2.3 [0c 0q 2f 5369s 0p], Wifite 2.2 [0c 0q 5f 1769s 0p], Gophish 2.2 [0c 6q 3f 14460s 2p], ffuf 2.2 [0c 0q 14f 17130s 4p], DIRB 2.2 [0c 0q 9f 0s 0p], Bettercap 2.1 [0c 0q 13f 0s 3p], theHarvester 2.1 [0c 0q 6f 0s 1p], CrackMapExec 2.1 [0c 0q 4f 9188s 1p], Fern WiFi Cracker 2.0 [0c 0q 3f 0s 0p]

## Memory leak (6)

Recon-ng 1.8 [0c 0q 6f 6074s 0p], Sliver 1.7 [0c 0q 2f 12450s 0p], American Fuzzy Lop 1.6 [1117c 41q 0f 6914s 11p], Subfinder 1.5 [0c 0q 12f 14895s 6p], commix 1.2 [0c 0q 4f 5916s 0p], Syzkaller 1.0 [0c 0q 2f 6425s 13p]

## Race condition (1)

Reaver 1.9 [0c 0q 20f 0s 0p]

## Heisenbug (18)

ZMap 2.0 [228c 0q 0f 0s 5p], Core Impact 2.0 [0c 0q 0f 0s 0p], Kismet 1.9 [619c 0q 19f 0s 0p], w3af 1.8 [0c 0q 5f 0s 0p], Canvas 1.8 [0c 0q 0f 0s 0p], Medusa 1.8 [0c 0q 0f 0s 0p], Netsparker 1.8 [0c 0q 0f 0s 6p], wfuzz 1.8 [0c 0q 15f 0s 1p], PowerSploit 1.7 [0c 0q 3f 0s 0p], Skipfish 1.7 [0c 5q 7f 0s 0p], Amass 1.6 [0c 0q 12f 0s 2p], Arachni 1.6 [0c 0q 1f 0s 0p], Ophcrack 1.6 [235c 0q 12f 0s 2p], Wapiti 1.5 [0c 0q 8f 0s 0p], Immunity Debugger 1.5 [0c 0q 0f 0s 0p], Rubeus 1.5 [0c 0q 1f 0s 1p], Covenant 1.3 [0c 0q 0f 0s 0p], OneFuzz 1.0 [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
