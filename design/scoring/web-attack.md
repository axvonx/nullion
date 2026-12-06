# Scoring: web-attack (Name a web attack)

84 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (4%) | 3 | 0 |
| npe | 29 (35%) | 29 | 0 |
| leak | 1 (1%) | 1 | 0 |
| race | 3 (4%) | 1 | 0 |
| heisenbug | 48 (57%) | 50 | 0 |

Same tier as today: 82/84 (98%).

## Off-by-one (3)

SQL injection 6.0 [0c 3814q 0f 0s 600p], cross-site scripting 5.6 [0c 4495q 0f 0s 55p], cross-site request forgery 4.5 [15639c 4687q 0f 0s 0p]

## Null pointer exception (29)

Code injection 4.4 [0c 2451q 0f 0s 0p], session hijacking 4.2 [2259c 129q 0f 0s 29p], Reflected XSS 4.2 [0c 0q 0f 0s 6p], Stored XSS 4.1 [0c 0q 0f 0s 11p], command injection 4.1 [0c 16q 0f 0s 0p], Drive-by download 4.0* [0c 0q 0f 0s 11p], credential stuffing 3.5 [2358c 0q 0f 0s 0p], path traversal 3.0* [0c 85q 0f 0s 0p], clickjacking 3.0* [0c 137q 0f 0s 66p], Blind SQL injection 2.9 [0c 0q 0f 0s 6p], server-side request forgery 2.9 [4735c 26q 0f 0s 135p], Password spraying 2.8 [0c 0q 0f 0s 17p], insecure direct object reference 2.7 [0c 0q 0f 0s 52p], local file inclusion 2.7 [0c 23q 0f 0s 0p], session fixation 2.6 [546c 61q 0f 0s 0p], XSS worm 2.6 [1774c 0q 0f 0s 3p], open redirect 2.6 [0c 0q 0f 0s 0p], Web cache poisoning 2.5 [0c 0q 0f 0s 0p], Login CSRF 2.5 [0c 0q 0f 0s 3p], Remote file inclusion 2.5 [0c 27q 0f 0s 0p], XML external entity injection 2.5 [1003c 0q 0f 0s 6p], NoSQL injection 2.3 [0c 19q 2f 0s 1p], insecure deserialization 2.3 [0c 0q 0f 0s 4p], server-side template injection 2.2 [0c 0q 0f 0s 7p], Error-based SQL injection 2.2 [0c 0q 0f 0s 0p], SSL stripping 2.2 [0c 0q 0f 0s 4p], POODLE 2.1 [0c 0q 0f 0s 0p], DOM-based XSS 2.0* [0c 0q 0f 0s 2p], Blind XSS 2.0 [0c 0q 0f 0s 1p]

## Memory leak (1)

mass assignment 1.5 [0c 323q 0f 0s 0p]

## Race condition (3)

prototype pollution 1.7 [0c 0q 0f 0s 23p], DNS rebinding 1.5 [4730c 0q 0f 0s 24p], HTTP request smuggling 1.4 [0c 0q 0f 0s 50p]

## Heisenbug (48)

Time-based blind SQL injection 1.9 [0c 0q 0f 0s 1p], Cookie poisoning 1.9 [0c 0q 0f 0s 0p], Host header injection 1.9 [0c 0q 0f 0s 0p], subdomain takeover 1.8 [0c 0q 0f 0s 10p], Second-order SQL injection 1.7 [0c 0q 0f 0s 0p], Blind SSRF 1.7 [0c 0q 0f 0s 1p], BREACH 1.6 [0c 0q 0f 0s 0p], CRLF injection 1.6 [0c 0q 0f 0s 5p], XPath injection 1.5 [0c 0q 0f 0s 1p], PHP object injection 1.5 [0c 0q 0f 0s 0p], tabnabbing 1.5 [199c 0q 0f 0s 1p], XML bomb 1.5 [0c 0q 0f 0s 10p], Null byte injection 1.5 [0c 0q 0f 0s 2p], LDAP injection 1.4 [80c 0q 0f 0s 2p], XS-Leaks 1.4 [140c 0q 0f 0s 0p], Zip slip 1.4 [0c 0q 0f 0s 0p], CSV injection 1.3 [0c 4q 0f 0s 0p], GraphQL injection 1.3 [0c 0q 0f 0s 0p], HTTP parameter pollution 1.2 [0c 0q 0f 0s 0p], likejacking 1.2 [0c 0q 0f 0s 3p], XS-Search 1.2 [0c 0q 1f 6s 0p], server-side include injection 1.2 [0c 0q 0f 0s 0p], CSS injection 1.1 [0c 0q 0f 0s 11p], web cache deception 1.1 [0c 0q 0f 0s 0p], Web cache poisoning denial of service 1.1 [0c 0q 0f 0s 0p], BEAST 1.0 [0c 0q 5f 0s 0p], UNION-based SQL injection 1.0* [0c 0q 0f 0s 0p], Universal XSS 1.0* [0c 0q 0f 0s 6p], Cross-site script inclusion 1.0 [0c 0q 0f 0s 0p], HTTP response splitting 0.9 [0c 0q 0f 0s 0p], Drag-and-drop clickjacking 0.9 [0c 0q 0f 0s 0p], DOM clobbering 0.9 [108c 0q 0f 0s 3p], Cookie tossing 0.8 [0c 0q 0f 0s 0p], Server-side JavaScript injection 0.8 [0c 0q 0f 0s 0p], HTTP/2 request smuggling 0.7 [0c 0q 0f 0s 0p], XSLT injection 0.7 [0c 0q 0f 0s 1p], Mutation XSS 0.7 [0c 0q 0f 0s 8p], dangling markup injection 0.7 [0c 0q 0f 0s 0p], Sweet32 0.7 [0c 0q 0f 0s 6p], Cross-site WebSocket hijacking 0.7 [0c 0q 0f 0s 1p], ORM leak 0.6 [0c 0q 0f 0s 1p], client-side path traversal 0.5 [0c 0q 0f 0s 0p], Client-side desync 0.5 [0c 0q 0f 0s 0p], Session puzzling 0.5 [0c 0q 0f 0s 0p], cursorjacking 0.5 [0c 0q 0f 0s 0p], Response queue poisoning 0.4 [0c 0q 0f 0s 0p], LaTeX injection 0.3 [0c 0q 0f 0s 0p], CRIME 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
