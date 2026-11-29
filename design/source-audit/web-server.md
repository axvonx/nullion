# Source audit: web-server (Name a web server)

Status draft, 90 tiered answers, scope spec: yes.
Missing members are only those no bank name or alias matches; sources are checked (exists, size, names new to the bank).

## servlet containers and app servers that answer HTTP by design · ~4 in bank · 8 verified missing

Missing: WildFly, GlassFish, Payara Server, Oracle WebLogic Server, IBM WebSphere Application Server, Apache TomEE, Apache Geronimo, JBoss Enterprise Application Platform

- ✓ wiki `Category:Web server software programmed in Java`: 8 entries, 4 already in the bank, 4 new; lists 3 of the missing (WildFly, GlassFish, IBM WebSphere Application Server). New: GlassFish, IBM WebSphere Application Server, SAP NetWeaver Application Server, WildFly
- ✗ wiki `Category:Application servers`: no such category in the local index

## platform servers in their own stacks · ~10 in bank · 8 verified missing

Missing: Hunchentoot, Mochiweb, Actix Web, Akka HTTP, Hypnotoad, Elli, Misultin, Ktor

- ✓ github `dotnet/aspnetcore src/Servers`: 8 entries, 3 already in the bank, 5 new. New: Connections.Abstractions, build, build, test, testassets
- ✓ wiki `Category:Web server software for Linux`: 31 entries, 26 already in the bank, 5 new. New: GlassFish, IBM WebSphere Application Server, SAP NetWeaver Application Server, WildFly, Zope
- ~ local `src/win32`: 7 entries, 0 already in the bank, 7 new (shares almost nothing with the bank: probably not a list of this category). New: ThirdPartyNotices, LICENSE, desktop src, LICENSE CODE, README, CONTRIBUTING, SECURITY

## historical servers · ~20 in bank · 7 verified missing

Missing: Spyglass Server, Netscape FastTrack Server, Netscape Commerce Server, Plexus, WN, Novell NetWare Web Server, Sun WebServer

- ✗ wiki `Category:Discontinued web server software`: no such category in the local index
- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_web_servers`: HTTP 200, 589329 bytes, naming 0 of the missing: needs fetching (fetch-references.py) and an extract
- ✓ local `refs/wikipedia-lists/List_of_Unix_daemons.json`: a file (5435 bytes) naming 0 of the missing: needs an extract regex to harvest

## WSGI, Rack and similar gateways that run apps behind a web server · ~17 in bank · 7 verified missing

Missing: mod_wsgi, Bjoern, CherryPy, Rainbows!, Werkzeug, Plack, Gevent

- ✗ wiki `Category:Web server software programmed in Python`: no such category in the local index
- ✗ wiki `Category:Web server software programmed in Ruby`: no such category in the local index
- ✗ github `rack/rack lib/rack/handler`: gh api: gh: Not Found (HTTP 404)

## Windows-era and shareware servers · ~8 in bank · 5 verified missing

Missing: Purveyor, EMWAC HTTPS, Microsoft Peer Web Services, BadBlue, WinHTTPd

- ✗ wiki `Category:Web server software for Windows`: no such category in the local index
- ✗ wiki `Category:Discontinued web server software`: no such category in the local index

## lightweight and embedded servers · ~15 in bank · 4 verified missing

Missing: BusyBox httpd, uhttpd, GNU libmicrohttpd, shttpd

- ~ github `openwrt/openwrt package/network/services`: 16 entries, 0 already in the bank, 16 new (shares almost nothing with the bank: probably not a list of this category); lists 1 of the missing (uhttpd). New: bridger, dnsmasq, dropbear, ead, hostapd, ipset dns, lldpd, odhcpd, omcproxy, ppp
- ✓ local `refs/wikipedia-lists/List_of_Unix_daemons.json`: a file (5435 bytes) naming 0 of the missing: needs an extract regex to harvest
- ✓ wiki `Category:Free web server software`: 43 entries, 29 already in the bank, 14 new. New: Apache OJB, Apache Traffic Server, HAProxy, Kiwix, LAMP, MAMP, Mobile Web Server, Mod qos, ModSecurity, Perlbal

## reverse proxies that also serve pages · ~10 in bank · 3 verified missing

Missing: Tengine, Apache Traffic Server, Pound

- ✓ wiki `Category:Web server software`: 101 entries, 45 already in the bank, 56 new; lists 1 of the missing (Apache Traffic Server). New: Adobe Atmosphere, AlternC, Apache OJB, Apache Traffic Server, Application Request Routing, C10k problem, CPanel, Cyberpanel, DirectAdmin, Domain Technologie Control
- ✓ github `freebsd/freebsd-ports www`: 999 entries, 25 already in the bank, 974 new. New: R cran RgoogleMaps, R cran Rook, R cran bslib, R cran crosstalk, R cran downloader, R cran gh, R cran htmlwidgets, R cran httpuv, R cran httr, R cran httr2
- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_web_servers`: HTTP 200, 589329 bytes, naming 1 of the missing (Tengine): needs fetching (fetch-references.py) and an extract

## general-purpose HTTP servers · ~30 in bank · 2 verified missing

Missing: Sun Java System Web Server, OpenBSD httpd

- ✓ github `freebsd/freebsd-ports www`: 999 entries, 25 already in the bank, 974 new. New: R cran RgoogleMaps, R cran Rook, R cran bslib, R cran crosstalk, R cran downloader, R cran gh, R cran htmlwidgets, R cran httpuv, R cran httr, R cran httr2
- ✓ github `NetBSD/pkgsrc www`: 999 entries, 13 already in the bank, 986 new. New: R RCurl, R bslib, R curl, R diffviewer, R downlit, R gargle, R gh, R googledrive, R htmlwidgets, R httpuv
- ✓ url `https://en.wikipedia.org/wiki/Comparison_of_web_servers`: HTTP 200, 589329 bytes, naming 1 of the missing (OpenBSD httpd): needs fetching (fetch-references.py) and an extract
