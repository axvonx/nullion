# Scoring: penetration-testing-tool (Name a penetration testing tool)

66 answers (Bit Flip and Works on my machine left out); 0 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (2%) | 1 | 0 |
| npe | 40 (61%) | 40 | 0 |
| leak | 6 (9%) | 6 | 0 |
| race | 1 (2%) | 1 | 0 |
| heisenbug | 18 (27%) | 18 | 0 |

Same tier as today: 66/66 (100%).

## Off-by-one (1)

Nmap 4.5 [4202c 1472q 51f 0s]

## Null pointer exception (40)

Wireshark 4.1 [7060c 4586q 49f 0s], Metasploit 4.0 [0c 310q 13f 0s], Burp Suite 4.0 [3411c 0q 18f 0s], Netcat 3.6 [0c 1613q 0f 0s], John the Ripper 3.4 [2055c 15q 26f 0s], sqlmap 3.3 [192c 126q 23f 39074s], OWASP ZAP 3.2 [1381c 0q 1f 0s], Nessus 3.1 [1339c 117q 6f 0s], Hydra 3.1 [616c 107q 21f 12607s], Aircrack-ng 3.0 [1487c 142q 33f 7976s], tcpdump 3.0 [994c 2014q 47f 0s], Mimikatz 3.0 [1179c 0q 3f 22004s], SearchSploit 2.9 [0c 0q 0f 0s], Nikto 2.8 [0c 0q 20f 0s], Cobalt Strike 2.8 [0c 0q 0f 0s], gobuster 2.7 [0c 0q 15f 14364s], mitmproxy 2.6 [0c 492q 19f 47249s], masscan 2.6 [0c 0q 18f 0s], Hashcat 2.6 [1445c 57q 28f 0s], Social-Engineer Toolkit 2.6 [0c 0q 0f 0s], BloodHound 2.6 [0c 0q 5f 0s], Ettercap 2.4 [602c 5q 22f 0s], Maltego 2.4 [0c 0q 7f 0s], Impacket 2.4 [0c 18q 0f 0s], Acunetix 2.3 [0c 0q 0f 0s], Angry IP Scanner 2.3 [0c 0q 10f 0s], Responder 2.3 [0c 0q 5f 0s], Cain & Abel 2.3 [1068c 0q 0f 0s], OpenVAS 2.3 [832c 99q 11f 0s], Nexpose 2.3 [0c 5q 0f 0s], Nuclei 2.3 [0c 0q 20f 0s], Empire 2.3 [0c 0q 2f 5369s], Wifite 2.2 [0c 0q 5f 1769s], Gophish 2.2 [0c 6q 3f 14460s], ffuf 2.2 [0c 0q 14f 17130s], DIRB 2.2 [0c 0q 9f 0s], Bettercap 2.1 [0c 0q 13f 0s], theHarvester 2.1 [0c 0q 6f 0s], CrackMapExec 2.1 [0c 0q 4f 9188s], Fern WiFi Cracker 2.0 [0c 0q 3f 0s]

## Memory leak (6)

Recon-ng 1.8 [0c 0q 6f 6074s], Sliver 1.7 [0c 0q 2f 12450s], American Fuzzy Lop 1.6 [1117c 41q 0f 6914s], Subfinder 1.5 [0c 0q 12f 14895s], commix 1.2 [0c 0q 4f 5916s], Syzkaller 1.0 [0c 0q 2f 6425s]

## Race condition (1)

Reaver 1.9 [0c 0q 20f 0s]

## Heisenbug (18)

ZMap 2.0 [228c 0q 0f 0s], Core Impact 2.0 [0c 0q 0f 0s], Kismet 1.9 [619c 0q 19f 0s], w3af 1.8 [0c 0q 5f 0s], Canvas 1.8 [0c 0q 0f 0s], Medusa 1.8 [0c 0q 0f 0s], Netsparker 1.8 [0c 0q 0f 0s], wfuzz 1.8 [0c 0q 15f 0s], PowerSploit 1.7 [0c 0q 3f 0s], Skipfish 1.7 [0c 5q 7f 0s], Amass 1.6 [0c 0q 12f 0s], Arachni 1.6 [0c 0q 1f 0s], Ophcrack 1.6 [235c 0q 12f 0s], Wapiti 1.5 [0c 0q 8f 0s], Immunity Debugger 1.5 [0c 0q 0f 0s], Rubeus 1.5 [0c 0q 1f 0s], Covenant 1.3 [0c 0q 0f 0s], OneFuzz 1.0 [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
