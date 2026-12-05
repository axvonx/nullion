# Name a web attack
id: web-attack · domain: hardware-security-history · status: approved
> a named class or technique of attack against web applications or HTTP services.

## Off-by-one
- cross-site request forgery | CSRF | XSRF | session riding | one-click attack (auto)
- cross-site scripting | XSS | XSS injection (auto)
- SQL injection | SQLi | SQL inject | SQL injection attack (auto)

## Works on my machine
- Slowloris

## Null pointer exception
- path traversal | directory traversal | dot-dot-slash (auto)
- command injection | OS command injection | shell injection (auto)
- open redirect | unvalidated redirect (auto)
- XML external entity injection | XXE | XXE injection (auto)
- server-side request forgery | SSRF (auto)
- local file inclusion | LFI | file inclusion | file inclusion vulnerability (auto)
- insecure deserialization | deserialization of untrusted data (auto)
- insecure direct object reference | IDOR | insecure direct object references (auto)
- session hijacking | session hijack | session hijacking attack (auto)
- session fixation | session fixation attack (auto)
- Reflected XSS (auto)
- Stored XSS (auto)
- Blind SQL injection (auto)
- Web cache poisoning | cache poisoning (auto)
- clickjacking | UI redressing (auto)
- server-side template injection | SSTI (auto)
- NoSQL injection | NoSQLi | NoSQL inject (auto)
- Password spraying (auto)
- Remote file inclusion | RFI (auto)
- credential stuffing | cred stuffing | credential stuffing attack (auto)
- DOM-based XSS | DOM XSS | DOM-based cross-site scripting (auto)
- XSS worm (auto)
- Blind XSS (auto)
- Error-based SQL injection (auto)
- Login CSRF (auto)
- POODLE (auto)
- SSL stripping (auto)

## Memory leak
- mass assignment | autobinding (auto)
- Code injection (auto)
- Drive-by download (auto)

## Race condition
- DNS rebinding (auto)
- XML bomb (auto)

## Heisenbug
- XSLT injection (auto)
- dangling markup injection | dangling markup (auto)
- LaTeX injection (auto)
- Host header injection | host header poisoning (auto)
- Web cache poisoning denial of service | CPDoS (auto)
- Mutation XSS | mXSS (auto)
- XS-Search (auto)
- BREACH (auto)
- CRIME (auto)
- BEAST (auto)
- Client-side desync | CSD (auto)
- Response queue poisoning (auto)
- likejacking (auto)
- Session puzzling | session variable overloading (auto)
- CRLF injection | carriage return line feed injection (auto)
- HTTP response splitting (auto)
- prototype pollution | proto pollution | prototype pollution attack (auto)
- tabnabbing | reverse tabnabbing (auto)
- LDAP injection (auto)
- XPath injection (auto)
- Cookie tossing (auto)
- PHP object injection | PHP deserialization (auto)
- GraphQL injection (auto)
- HTTP parameter pollution | HPP (auto)
- HTTP request smuggling | request smuggling | HTTP smuggling (auto)
- web cache deception | cache deception (auto)
- XS-Leaks | XS-Leak | cross-site leaks (auto)
- client-side path traversal | CSPT (auto)
- CSS injection (auto)
- CSV injection | formula injection (auto)
- subdomain takeover (auto)
- server-side include injection | SSI injection (auto)
- Zip slip (auto)
- Time-based blind SQL injection (auto)
- UNION-based SQL injection (auto)
- Second-order SQL injection (auto)
- Blind SSRF (auto)
- HTTP/2 request smuggling (auto)
- Drag-and-drop clickjacking (auto)
- Server-side JavaScript injection | SSJI (auto)
- Cross-site script inclusion | XSSI (auto)
- Cross-site WebSocket hijacking | CSWSH (auto)
- DOM clobbering (auto)
- Sweet32 (auto)
- Cookie poisoning (auto)
- Universal XSS (auto)
- cursorjacking (auto)
- Null byte injection (auto)
- ORM leak (auto)

## Bit Flip
- JSON hijacking
  note: In 2006 Jeremiah Grossman showed that a malicious site could steal a logged-in user's Gmail contact list via JSON hijacking, which is why Google prefixes JSON responses with unparseable guards like while(1); or )]}'.

## Inbox
- Padding oracle attack (suggested: race)
