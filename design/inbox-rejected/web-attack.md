# Rejected from the web-attack Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Brute force attack (suggested: off-by-one) — Generic attack, not web-specific; scope excludes brute force.
- Buffer overflow | Buffer Overflow Attack (suggested: off-by-one) — Generic attack, not web-specific; scope excludes buffer overflow.
- Injection | Injection exploits (suggested: off-by-one) — Generic category name, not a specific attack.
- MCP tool poisoning (suggested: heisenbug) — LLM tool protocol attack, not web/HTTP attack as scoped.
- Prompt injection (suggested: npe) — LLM attack, not attack on web apps or HTTP per scope.

## 2026-12-07

- CPLINK (suggested: heisenbug) — Windows shortcut (.lnk) exploit, not a web attack.
- Log4Shell (suggested: npe) — Single named vulnerability (CVE), excluded by scope.
- Shellshock (suggested: npe) — Single named bug (Bash CVE), excluded by scope.

## 2026-12-07

- Denial of Service (suggested: off-by-one) — Generic attack, not web-specific; scope excludes generic attacks. Though OWASP lists it, DoS is general.
- Web shell (suggested: leak) — A web shell is a malicious tool/payload planted after compromise, not an attack kind.

## 2026-12-18

- Downgrade attack (suggested: leak) — Generic protocol attack (TLS, SSH, Bluetooth); not web-specific, like man-in-the-middle
- Form grabbing (suggested: race) — Form grabbing is a malware technique for stealing form data, not a web attack class.
- Pharming (suggested: leak) — DNS or hosts-file redirection to fake sites; phishing-adjacent, not an attack on web apps

## 2026-12-22

- Account takeover (suggested: npe) — Outcome of many attacks, not itself a web attack technique.
- Race condition attack (suggested: race) — Generic attack, not web-specific under this name.
- Session replay attack (suggested: leak) — Generic replay attack; the name is unclear and not an established web term.
- Watering hole attack (suggested: leak) — Targets users via compromised sites; a campaign tactic, not a web-specific attack class.

## 2026-12-23

- Scalping (suggested: leak) — Scalping is ticket resale, not a web attack name.
- Bypassing client authentication (suggested: npe) — Section heading describing a smuggling use, not a named attack.
- Bypassing front-end security controls (suggested: npe) — Section heading describing a smuggling use, not a named attack.
- Capturing other users' requests (suggested: npe) — Section heading describing a smuggling use, not a named attack.
- HTTP/2 downgrading (suggested: race) — Proxy translation mechanism enabling smuggling, not itself an attack.
- Web LLM attacks (suggested: race) — LLM attacks are not web protocol attacks; mis-scraped from nav link.

## 2026-12-25

- Access token injection (suggested: race) — the precision check: Generic/unclear term, not an established named web attack; OAuth-related token injection is a loose description. Source line is empty, memory only.
- Filejacking (suggested: heisenbug) — the precision check: Real but it is a browser-based file-access trick via social engineering, not a clearly established web attack class; from memory with no article, so not confident it counts.
- Frame counting (suggested: leak) — the precision check: Not an established web attack name; a generic/obscure term (TLS/video frame counting side channel) with no real source.
