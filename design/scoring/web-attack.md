# Scoring: web-attack (Name a web attack)

200 answers (Bit Flip and Works on my machine left out); 15 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (2%) | 3 | 0 |
| npe | 40 (20%) | 40 | 0 |
| leak | 4 (2%) | 4 | 0 |
| race | 7 (4%) | 7 | 0 |
| heisenbug | 146 (73%) | 146 | 0 |

Same tier as today: 200/200 (100%).

## Off-by-one (3)

SQL injection 6.0 [0c 3814q 0f 0s 600p], cross-site scripting 5.6 [0c 4495q 0f 0s 55p], cross-site request forgery 4.5 [15639c 4687q 0f 0s 0p]

## Null pointer exception (40)

Code injection 4.4 [0c 2451q 0f 0s 0p], session hijacking 4.2 [2259c 129q 0f 0s 29p], Reflected XSS 4.2 [0c 0q 0f 0s 6p], Stored XSS 4.1 [0c 0q 0f 0s 11p], command injection 4.1 [0c 16q 0f 0s 0p], Drive-by download 4.0* [0c 0q 0f 0s 11p], credential stuffing 3.5 [2358c 0q 0f 0s 0p], path traversal 3.0* [0c 85q 0f 0s 0p], clickjacking 3.0* [0c 137q 0f 0s 66p], Website defacement 3.0* [0c 0q 0f 0s 0p], File upload attack 3.0* [0c 0q 0f 0s 0p], Blind SQL injection 2.9 [0c 0q 0f 0s 6p], server-side request forgery 2.9 [4735c 26q 0f 0s 135p], Password spraying 2.8 [0c 0q 0f 0s 17p], insecure direct object reference 2.7 [0c 0q 0f 0s 52p], local file inclusion 2.7 [0c 23q 0f 0s 0p], session fixation 2.6 [546c 61q 0f 0s 0p], XSS worm 2.6 [1774c 0q 0f 0s 3p], open redirect 2.6 [0c 0q 0f 0s 0p], Web cache poisoning 2.5 [0c 0q 0f 0s 0p], Login CSRF 2.5 [0c 0q 0f 0s 3p], HTTP flood 2.5 [0c 0q 0f 0s 0p], Remote file inclusion 2.5 [0c 27q 0f 0s 0p], XML external entity injection 2.5 [1003c 0q 0f 0s 6p], Reflected DOM injection 2.4 [0c 0q 0f 0s 0p], Broken Object Level Authorization (BOLA) 2.4 [0c 0q 0f 0s 0p], NoSQL injection 2.3 [0c 19q 2f 0s 1p], Web parameter tampering 2.3 [0c 0q 0f 0s 1p], Double-clickjacking 2.3 [0c 0q 0f 0s 4p], insecure deserialization 2.3 [0c 0q 0f 0s 4p], Slowloris 2.2 [0c 0q 4f 2851s 0p], server-side template injection 2.2 [0c 0q 0f 0s 7p], Error-based SQL injection 2.2 [0c 0q 0f 0s 0p], SSL stripping 2.2 [0c 0q 0f 0s 4p], Cross-Frame Scripting 2.1 [0c 0q 0f 0s 1p], POODLE 2.1 [0c 0q 0f 0s 0p], Regular expression denial of service 2.1 [1323c 0q 0f 0s 65p], DOM-based XSS 2.0* [0c 0q 0f 0s 2p], Blind XSS 2.0 [0c 0q 0f 0s 1p], Credential cracking 2.0* [0c 0q 0f 0s 0p]

## Memory leak (4)

Email injection 1.8 [55c 59483q 0f 0s 0p], mass assignment 1.5 [0c 323q 0f 0s 0p], Server-Side Includes 0.7 [0c 288q 0f 0s 0p], HEIST 0.3 [0c 47q 0f 0s 0p]

## Race condition (7)

IDN homograph attack 1.7 [3555c 0q 0f 0s 3p], prototype pollution 1.7 [0c 0q 0f 0s 23p], Padding oracle attack 1.6 [2126c 19q 0f 0s 0p], Log injection 1.6 [0c 14q 0f 0s 0p], DNS rebinding 1.5 [4730c 0q 0f 0s 24p], XML bomb 1.5 [3272c 0q 0f 0s 10p], HTTP request smuggling 1.4 [0c 0q 0f 0s 50p]

## Heisenbug (146)

Carding 2.0 [0c 0q 0f 0s 0p], Full Path Disclosure 2.0 [0c 0q 0f 0s 0p], Session prediction 1.9 [0c 0q 0f 0s 0p], Time-based blind SQL injection 1.9 [0c 0q 0f 0s 1p], Forced browsing 1.9 [0c 0q 0f 0s 0p], Cookiejacking 1.9 [0c 0q 0f 0s 0p], Cookie poisoning 1.9 [0c 0q 0f 0s 0p], CAPTCHA defeat 1.9 [0c 0q 0f 0s 11p], Host header injection 1.9 [0c 0q 0f 0s 0p], Double Encoding 1.8 [0c 0q 0f 0s 2p], Abuse of Functionality 1.8 [0c 0q 0f 0s 0p], subdomain takeover 1.8 [0c 0q 0f 0s 10p], Web skimming 1.8 [205c 0q 0f 0s 5p], Content Spoofing 1.8 [0c 0q 0f 0s 1p], Session poisoning 1.8 [0c 0q 0f 0s 0p], Direct Dynamic Code Evaluation 1.8 [0c 0q 0f 0s 1p], Second-order SQL injection 1.7 [0c 0q 0f 0s 0p], Blind SSRF 1.7 [0c 0q 0f 0s 1p], Self-XSS 1.7 [0c 0q 0f 0s 13p], BREACH 1.6 [0c 0q 0f 0s 0p], CRLF injection 1.6 [0c 0q 0f 0s 5p], Resource injection 1.6 [0c 0q 0f 0s 0p], Business logic attack 1.6 [0c 0q 0f 0s 0p], Slow DoS attack 1.6 [145c 0q 0f 0s 0p], Hash flooding 1.5 [1225c 0q 0f 0s 0p], XPath injection 1.5 [0c 0q 0f 0s 1p], PHP object injection 1.5 [0c 0q 0f 0s 0p], tabnabbing 1.5 [199c 0q 0f 0s 1p], Slow read attack 1.5 [0c 0q 0f 0s 0p], Null byte injection 1.5 [0c 0q 0f 0s 2p], Out-of-band SQL injection 1.5 [0c 0q 0f 0s 0p], LDAP injection 1.4 [80c 0q 0f 0s 2p], History sniffing 1.4 [0c 0q 0f 0s 0p], Man-in-the-browser attack 1.4 [0c 0q 0f 0s 0p], XS-Leaks 1.4 [140c 0q 0f 0s 0p], Zip slip 1.4 [0c 0q 0f 0s 0p], Cross-site flashing 1.4 [0c 0q 0f 0s 0p], FREAK 1.4 [120c 0q 0f 0s 1p], Form action hijacking 1.4 [0c 0q 0f 0s 0p], Frame injection 1.4 [0c 0q 0f 0s 0p], Sidejacking 1.3 [0c 0q 0f 0s 0p], Cookie bombing 1.3 [0c 0q 0f 0s 1p], HTTP/2 Rapid Reset attack 1.3 [0c 0q 0f 0s 1p], DROWN 1.3 [136c 0q 0f 0s 0p], CSV injection 1.3 [0c 4q 0f 0s 0p], Covert redirect 1.3 [0c 0q 0f 0s 0p], Man-in-the-Browser 1.3 [0c 1q 0f 0s 0p], GraphQL injection 1.3 [0c 0q 0f 0s 0p], HTTP verb tampering 1.2 [0c 0q 0f 0s 0p], Client-side cache poisoning 1.2 [0c 0q 0f 0s 0p], JWT algorithm confusion 1.2 [0c 0q 0f 0s 1p], HTTP parameter pollution 1.2 [0c 0q 0f 0s 0p], Expression language injection 1.2 [0c 0q 0f 0s 0p], likejacking 1.2 [0c 0q 0f 0s 3p], XS-Search 1.2 [0c 0q 1f 6s 0p], server-side include injection 1.2 [0c 0q 0f 0s 0p], Reflected File Download 1.1 [0c 0q 0f 0s 0p], CSS injection 1.1 [0c 0q 0f 0s 11p], Authorization code injection 1.1 [0c 0q 0f 0s 0p], R.U.D.Y. 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
