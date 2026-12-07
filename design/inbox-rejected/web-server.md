# Rejected from the web-server Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Apache Traffic Server (suggested: leak) — Caching proxy server; out as proxy, not a web server per scope.
- HAProxy (suggested: leak) — Explicitly out: pure load balancer/proxy.
- Kiwix (suggested: heisenbug) — Kiwix is an offline content reader, not primarily a web server.
- Vinyl Cache (suggested: leak) — Vinyl Cache is renamed Varnish, a caching proxy; out of scope.
- Pound (suggested: race) — Pound is a reverse proxy and load balancer; out of scope.

## 2026-12-07

- WampServer (suggested: leak) — Windows Apache/MySQL/PHP bundle, not a server itself; stack package.
- VAX/VMS server (suggested: heisenbug) — Generic description, not a distinct server name.
- mod_wsgi (suggested: leak) — Apache module, not standalone server; module names are out of scope.
- Werkzeug development server | werkzeug.serving (suggested: race) — Dev-only server, excluded by scope.
- wsgiref (suggested: leak) — Reference WSGI module in stdlib, a dev-only reference server.
