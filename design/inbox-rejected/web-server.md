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

## 2026-12-07

- XAMPP (suggested: npe) — XAMPP is a bundled stack distribution, not itself a web server.
- AlphaKnot (suggested: heisenbug) — AlphaKnot is a protein-knot database site, not web server software.
- GeoServer (suggested: race) — GeoServer is a GIS server running in a servlet container, not a web server.
- WampServer (suggested: npe) — WampServer is a stack bundle (Apache, MySQL, PHP), not a server itself.

## 2026-12-18

- Wt (suggested: heisenbug) — C++ web toolkit, a framework not named as a server
- Eventlet (suggested: leak) — Concurrency library; server is a module within it
- eventlet.wsgi (suggested: race) — Module path, an API name rather than a server name
- gevent (suggested: leak) — Coroutine library, not named as a server
- gevent.pywsgi (suggested: race) — Module path, an API name rather than a server name
- Netius (suggested: heisenbug) — Python network library, not named as a server

## 2026-12-23

- BFE (suggested: heisenbug) — Baidu's layer 7 load balancer; scope rules out pure load balancers.
- Jetzig (suggested: heisenbug) — Zig web framework, not a named server.

## 2026-12-25

- Twisted (suggested: race) — the precision check: Twisted is a Python networking framework, not a named web server. The only evidence is a disambiguation page, and the comparison-page listing does not make it a server by name.
- Copyparty (suggested: race) — the precision check: Copyparty is a file-sharing server, and the evidence only says 'File sharing software'. It is not recorded in any web server category, so web server membership is not shown.
- Falcon (suggested: race) — the precision check: Falcon (Ruby) is an async HTTP server for Ruby, but the bare name 'Falcon' is ambiguous with Falcon Python framework (not a server). Source lines show nothing. Unsure it is recognised as a named web server, so reject.
