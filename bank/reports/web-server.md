# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: HTTP, web server.

## web-server

75 candidates; 52 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Apache httpd | 1 | 35 | 205 | 1.00 | off-by-one | counts | off-by-one | — |
| IIS | 1 | 9 | 2744 | 1.00 | off-by-one | counts | off-by-one | — |
| Warp ⚠ counts said npe | 0 | 2 | 400 | 0.72 | heisenbug | judge (override) | heisenbug | — |
| Abyss | 0 | 3 | 3 | 0.50 | heisenbug | judge | heisenbug | — |
| Yaws | 0 | 1 | 49 | 0.49 | leak | counts | race | — |
| Apache Tomcat | 0 | 2 | 3 | 0.42 | leak | judge | leak | — |
| Tornado | 1 | 0 | 12 | 0.39 | leak | counts | race | — |
| Phusion Passenger | 0 | 0 | 55 | 0.30 | race | counts | race | — |
| nginx ⚠ counts said race | 0 | 0 | 18 | 0.22 | off-by-one | judge (override) | off-by-one | — |
| Puma ⚠ counts said heisenbug | 0 | 0 | 15 | 0.21 | leak | judge (override) | leak | — |
| CL-HTTP | 0 | 1 | 0 | 0.20 | race | judge | race | — |
| h2o | 0 | 0 | 13 | 0.20 | heisenbug | counts | race | — |
| Unicorn | 0 | 0 | 8 | 0.16 | race | judge | race | — |
| Boa | 0 | 0 | 6 | 0.15 | npe | judge | npe | — |
| Cherokee | 0 | 0 | 3 | 0.10 | womm | pin | npe | — |
| lighttpd | 0 | 0 | 1 | 0.05 | off-by-one | judge | off-by-one | — |
| Jetty | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| Angie | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Uvicorn | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| Savant | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Kestrel | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Undertow | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Starman | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| Caddy ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Hiawatha ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Mongoose | 0 | 0 | 0 | 0.00 | womm | pin | npe | — |
| darkhttpd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bozohttpd | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| micro_httpd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mini_httpd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mathopd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nostromo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CivetWeb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| freenginx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenResty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| thttpd ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Traefik ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Zeus Web Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Oracle iPlanet Web Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NCSA HTTPd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CERN httpd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Roxen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LiteSpeed Web Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gunicorn ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WEBrick ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Hypercorn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Waitress ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cheroot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Meinheld ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mongrel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mongrel2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| AOLserver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Sambar Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Xitami ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Microsoft Personal Web Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WebSTAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MacHTTP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TUX web server ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NanoHTTPD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WebFS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Google Web Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Netscape Enterprise Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Monkey HTTP Server | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| OpenLiteSpeed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NGINX Unit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| miniserve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Feersum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Daphne ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Starlet ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Twiggy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| XSP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NaviServer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| uWSGI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NetPresenz ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ShimmerCat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): nginx (counts said race, now off-by-one), Puma (counts said heisenbug, now leak), Warp (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## web-server
_Name a web server_

Works on my machine:
- [ ] Monkey HTTP Server
- [ ] Mongoose
- [ ] Cherokee
- [ ] nostromo
- [ ] darkhttpd
- [ ] micro_httpd
- [ ] Nostromo
- [ ] Mongrel2
- [ ] Yaws
- [ ] Mongrel
- [ ] thttpd
- [ ] other: 

Bit Flip:
- [ ] Xitami
- [ ] Savant
- [ ] Abyss
- [ ] Feersum
- [ ] mathopd
- [ ] bozohttpd
- [ ] Twiggy
- [ ] TUX web server
- [ ] CL-HTTP
- [ ] Meinheld
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 23 |
| harvest | done | 11 |
| filter | done | 111 |
| compare | done | 0 |
| escalate | done | 100 |
| merge | done | 10 |
| obvious | done | 29 |
| recall | failed | 76 |
| dupes | pending |  |
| links | pending |  |
| precision | pending |  |
| report | pending |  |

## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-11-28 21:19 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/web-server.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (bozohttpd; Monkey HTTP Server, Mongoose, Cherokee): the owner vets them
- scripts/bank/obvious-draft/web-server.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 97, pass B kept 73 of 2386 harvested lines |
| obvious coverage | PASS | 24/24 obvious answers accepted |
| head recall | PASS | 60/60 real probe answers playable (100%); 0 Inbox-only, 0 added to the Inbox; misses:  (design/recall/web-server-probe.md) |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 35/90 answers have a verified link (39%); prompt link yes |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 90 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 4 | 4 |
| Memory leak | 10 | 10 |
| Race condition | 28 | 28 |
| Heisenbug | 39 | 39 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 0.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## web-server
_Name a web server_

Works on my machine:
- [ ] Monkey HTTP Server
- [ ] Mongoose
- [ ] Cherokee
- [ ] nostromo
- [ ] darkhttpd
- [ ] micro_httpd
- [ ] Nostromo
- [ ] Mongrel2
- [ ] Yaws
- [ ] Mongrel
- [ ] thttpd
- [ ] other: 

Bit Flip:
- [ ] Xitami
- [ ] Savant
- [ ] Abyss
- [ ] Feersum
- [ ] mathopd
- [ ] bozohttpd
- [ ] Twiggy
- [ ] TUX web server
- [ ] CL-HTTP
- [ ] Meinheld
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 23 |
| harvest | done | 11 |
| filter | done | 111 |
| compare | done | 0 |
| escalate | done | 100 |
| merge | done | 10 |
| obvious | done | 29 |
| recall | done | 0 |
| dupes | done | 0 |
| links | done | 32 |
| precision | done | 20 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 05:13 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (22): BusyBox httpd, Caudium, GlassFish, Granian, HFS, Helicon Ape, JEUS, JOnAS, Jexus, Navisoft, NetDynamics Application Server, Netscape Application Server, OpenBSD httpd, Orion Application Server, SAP NetWeaver Application Server, WebLogic Server, WebSphere Application Server, WildFly, Zope, Kore, Plexus, pshs.
- Folded into an existing answer as an alias (2): IIS Express -> IIS, Tengine -> nginx.
- Rejected to design/inbox-rejected/web-server.md: 5.
- Left for you in the Inbox: 10 (10 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 13:29 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): IBM WebSphere Application Server, IBM WebSphere Application Server Community Edition, Oracle WebLogic Server, HTTP for VM, phttpd, Purveyor, WN, Windows httpd, Twisted Web.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-server.md: 5.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:29 UTC (Sonnet; precision check 4/5; flagged (stayed in the Inbox): Mobile Web Server (Wikipedia article is about Nokia's software for hosting web servers on smartphones, but the title is a generic description rather than a clear product name; the Wikipedia category lists it under web server software, though.))

- Accepted into their suggested tiers as (auto), no source names them (4): Eclipse Grizzly, TivoWeb, WWW Interactive Multipurpose Server, Webduino.
- Folded into an existing answer as an alias (2): Planet -> Oracle iPlanet Web Server, Sun Java System Web Server -> Oracle iPlanet Web Server.
- Rejected to design/inbox-rejected/web-server.md: 4.
- Left for you in the Inbox: 14 (14 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:57 UTC (Sonnet; its 13 unsure to Opus, which answered 13; precision check 5/7; flagged (stayed in the Inbox): Copyparty (Copyparty is a file-sharing server, and the evidence only says 'File sharing software'. It is not recorded in any web server category, so web server membership is not shown.); Twisted (Twisted is a Python networking framework, not a named web server. The only evidence is a disambiguation page, and the comparison-page listing does not make it a server by name.))

- Accepted into their suggested tiers as (auto), no source names them (5): SAP NetWeaver, Perlbal, Virtuoso Universal Server, Mobile Web Server, RoadRunner.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-server.md: 6.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-22 06:08 UTC (Sonnet; its 4 unsure to Opus, which answered 4; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (10): Apache TomEE, Grizzly, Hunchentoot, Merecat, Netscape FastTrack Server, OmniHTTPd, Open Liberty, Payara Server, TinyWeb, publicfile.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-server.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:32 UTC (Sonnet; its 7 unsure to Opus, which answered 7; precision check 9/10; flagged (stayed in the Inbox): Falcon (Falcon (Ruby) is an async HTTP server for Ruby, but the bare name 'Falcon' is ambiguous with Falcon Python framework (not a server). Source lines show nothing. Unsure it is recognised as a named web server, so reject.))

- Accepted into their suggested tiers as (auto), no source names them (23): Adobe JRun, Bandit, Barracuda Web Server, Bjoern, ESPAsyncWebServer, Ferron, FrankenPHP, GN, GoServe, Inets httpd, Kangle, Lotus Domino, Lotus Domino Go Webserver, MochiWeb, OSU DECthreads HTTP server, RWS, RomPager, Static Web Server, WASD, Algernon, lwIP httpd, TclHttpd, uhttpd.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-server.md: 2.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Virata-EmWeb.
- Folded into an existing answer as an alias (1): OpenLink Virtuoso -> Virtuoso Universal Server.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-server.md: 3.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
