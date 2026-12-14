# Scope: Name a web attack
id: web-attack · by: claude (draft: the owner may veto any line)

A named attack on a website, a web application, or the protocols a browser uses to talk to a server (HTTP, cookies, and TLS as web traffic uses it). It may target the server, the browser, or the user between them. The name is the one experts use, as in OWASP, PortSwigger, CWE/MITRE, RFCs or papers, for a kind of attack rather than a single bug in one product.

## Sub-kinds
- Injection: SQL injection, command injection, LDAP injection, NoSQL injection, server-side template injection
- Cross-site scripting: reflected, stored and DOM-based XSS; mutation XSS (mXSS)
- Request forgery: CSRF (cross-site request forgery), SSRF (server-side request forgery), DNS rebinding
- Request and response splitting: HTTP request smuggling, HTTP response splitting, CRLF injection, host header injection
- Cache attacks: web cache poisoning, web cache deception
- Session and login: session fixation, session hijacking, credential stuffing, password spraying, cookie tossing
- Client-side and redirect: clickjacking, open redirect, dangling markup, XS-Leaks
- Traversal, inclusion and XML: path traversal, local file inclusion, XML external entity injection (XXE)
- Deserialization and pollution: insecure deserialization, prototype pollution
- Compression and TLS side channels: BREACH, CRIME, BEAST

## In
- Named attack classes and their named variants (reflected XSS, blind SQL injection, second-order injection).
- Attacks named after a researcher or paper when that is the name in use (BEAST, CRIME, BREACH).
- Attacks on HTTP, cookies, and the web's TLS use, named as such.
- Kinds that OWASP, PortSwigger, CWE or an RFC name, even if few people have heard of them.

## Out
- Named bugs and CVEs (Heartbleed, Log4Shell, Shellshock): a single vulnerability, not a kind of attack.
- Tools and scanners (sqlmap, Burp Suite, Metasploit, Nikto).
- Payloads and snippets (`' OR 1=1 --`, `<script>alert(1)</script>`).
- Headers, cookie flags and standards (SameSite, HttpOnly, Content-Security-Policy, CORS, OAuth).
- Defences (WAF, input sanitising, rate limiting).
- Phishing and other social engineering: an attack on people, not on the web.
- Generic attacks that are not web-specific (buffer overflow, man-in-the-middle, brute force, ransomware).
- Malware families, threat groups and campaigns (Emotet, Lazarus).
- Unnamed descriptions ("a cookie attack", "a header attack").

## Examples
- off-by-one: SQL injection, cross-site scripting, CSRF, clickjacking, path traversal
- npe: open redirect, XML external entity injection, HTTP response splitting, session fixation, web cache poisoning
- leak: dangling markup, cookie tossing, server-side template injection, prototype pollution, LDAP injection
- race: DNS rebinding, HTTP request smuggling, web cache deception, XS-Leaks, credential stuffing
- heisenbug: CRIME, BREACH, BEAST, mutation XSS, host header injection

## Rulings
- 2026-12-14 · prompt injection is out: it targets an LLM's instructions in any channel (documents, email, agents), not websites or HTTP; OWASP lists it in its LLM Top 10 · by: align (Opus, the split route; deciding line: Out, "Generic attacks that are not web-specific") · owner may veto
