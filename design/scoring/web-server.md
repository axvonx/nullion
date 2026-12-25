# Scoring: web-server (Name a web server)

163 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (1%) | 2 | 0 |
| npe | 9 (6%) | 9 | 0 |
| leak | 32 (20%) | 30 | 0 |
| race | 15 (9%) | 15 | 0 |
| heisenbug | 105 (64%) | 107 | 0 |

Same tier as today: 161/163 (99%).

## Off-by-one (2)

Apache httpd 5.4 [6035c 103741q 49f 4058s 56p], nginx 4.7 [11004c 74599q 50f 0s 2221p]

## Null pointer exception (9)

IIS 3.9 [2527c 2343q 1f 0s 3p], Apache Tomcat 3.0* [3418c 43158q 30f 8286s 0p], Caddy 2.5 [2354c 0q 26f 79666s 40p], Gunicorn 2.3 [864c 4910q 28f 10729s 74p], Puma 2.2 [85c 0q 0f 0s 0p], Uvicorn 2.1 [0c 606q 27f 11173s 46p], LiteSpeed Web Server 2.1 [1241c 386q 0f 0s 18p], Jetty 2.0 [544c 25q 16f 4104s 0p], Phusion Passenger 1.1 [169c 4088q 13f 5091s 3p]^

## Memory leak (32)

Traefik 2.0 [0c 2333q 12f 0s 353p], lighttpd 1.9 [760c 1827q 39f 0s 40p], uWSGI 1.9 [365c 3327q 27f 3550s 21p], WebLogic Server 1.8 [0c 6246q 0f 0s 27p], OpenResty 1.8 [854c 494q 10f 0s 49p], OpenLiteSpeed 1.7 [0c 96q 1f 1240s 1p], WebSphere Application Server 1.7 [615c 7291q 0f 0s 45p], WEBrick 1.7 [105c 526q 0f 0s 4p], WildFly 1.5 [809c 15642q 6f 3208s 43p], IBM HTTP Server 1.4 [0c 167q 0f 0s 1p], Open Liberty 1.3 [0c 496q 1f 0s 0p], h2o 1.3 [0c 0q 0f 11579s 0p], Lotus Domino 1.2 [0c 2821q 0f 0s 0p], Hypercorn 1.2 [0c 58q 4f 1621s 4p], HTTP.sys 1.1 [0c 101q 0f 0s 5p], miniserve 1.1 [0c 0q 16f 8184s 4p], NanoHTTPD 1.1 [0c 254q 0f 0s 0p], Mongoose 1.1 [191c 148q 14f 13160s 0p], Apache TomEE 1.0 [123c 967q 4f 481s 2p], Twisted Web 1.0 [0c 198q 1f 0s 0p], SAP NetWeaver 0.9 [0c 183q 0f 0s 4p], Zope 0.8 [493c 738q 2f 0s 34p], Cherokee 0.8 [124c 112q 6f 566s 0p], RoadRunner 0.8 [0c 9q 7f 8523s 0p], MochiWeb 0.8 [0c 69q 2f 1891s 0p], NGINX Unit 0.7 [0c 30q 2f 0s 10p], Adobe JRun 0.7 [0c 78q 0f 0s 3p], Daphne 0.7 [0c 286q 3f 2688s 0p], FrankenPHP 0.6 [0c 0q 2f 11610s 75p], Hunchentoot 0.6 [0c 99q 1f 0s 12p], Granian 0.6 [0c 0q 3f 5858s 18p], Virtuoso Universal Server 0.5 [198c 520q 16f 984s 0p]

## Race condition (15)

Static Web Server 1.7 [0c 0q 8f 2466s 0p], JOnAS 1.6 [0c 22q 0f 0s 0p], Oracle WebLogic Server 1.6 [0c 0q 0f 0s 27p], OpenBSD httpd 1.4 [0c 17q 0f 0s 9p], thttpd 1.3 [134c 22q 14f 0s 3p], Thin 1.1 [0c 0q 2f 2274s 0p], CivetWeb 1.0 [0c 0q 20f 3483s 0p], Oracle HTTP Server 0.8 [0c 12q 0f 0s 0p], Mongrel2 0.8 [12c 18q 5f 1356s 2p], Starman 0.8 [0c 28q 3f 0s 0p], Yaws 0.8 [154c 0q 10f 1313s 0p], darkhttpd 0.7 [0c 0q 21f 1354s 3p], Ferron 0.6 [0c 0q 4f 2273s 0p], Hiawatha 0.5 [127c 14q 17f 0s 1p], Algernon 0.4 [0c 0q 4f 3033s 0p]

## Heisenbug (105)

Tornado 1.8 [292c 0q 0f 0s 0p], Warp 1.8 [0c 0q 0f 0s 0p], Kestrel 1.6 [0c 0q 2f 0s 0p], IBM WebSphere Application Server 1.5 [0c 0q 0f 0s 0p], Kore 1.4 [0c 0q 9f 0s 0p], Resin 1.4 [311c 0q 2f 0s 0p], Undertow 1.4 [0c 0q 3f 0s 0p], uhttpd 1.4 [0c 7q 3f 0s 4p], Merecat 1.3 [0c 0q 4f 180s 1p], Inets httpd 1.3 [0c 0q 0f 0s 1p], Mongrel 1.3 [71c 0q 2f 0s 0p], HFS 1.2 [0c 0q 0f 0s 2p], BusyBox httpd 1.2 [0c 0q 0f 0s 5p], GlassFish 1.2 [449c 0q 8f 445s 1p], Netscape Enterprise Server 1.1 [0c 0q 0f 0s 4p], Microsoft Personal Web Server 1.1 [123c 0q 0f 0s 0p], mini_httpd 1.1 [0c 4q 0f 0s 2p], NCSA HTTPd 1.1 [299c 0q 0f 0s 7p], XSP 1.1 [23c 0q 2f 196s 0p], SAP NetWeaver Application Server 1.0 [180c 0q 0f 0s 0p], Xitami 1.0 [57c 0q 0f 0s 2p], Cowboy 1.0* [0c 0q 0f 0s 0p], Bjoern 1.0* [0c 8q 0f 0s 0p], Unicorn 1.0 [224c 0q 0f 0s 0p], RWS 1.0 [0c 0q 0f 0s 0p], Stronghold 1.0 [0c 0q 0f 0s 0p], O'Reilly WebSite 1.0 [0c 0q 1f 0s 3p], Lwan 1.0 [0c 0q 4f 0s 0p], phttpd 0.9 [0c 0q 0f 0s 0p], TUX web server 0.9 [180c 0q 0f 0s 0p], Google Web Server 0.9 [400c 0q 0f 0s 2p], Payara Server 0.9 [0c 0q 0f 0s 4p], NaviServer 0.9 [139c 0q 1f 62s 4p], Angie 0.9 [0c 0q 9f 0s 0p], CERN httpd 0.9 [873c 0q 1f 0s 3p], Abyss 0.9 [0c 0q 8f 0s 0p], Waitress 0.8 [0c 0q 0f 0s 0p], Zeus Web Server 0.8 [133c 0q 1f 0s 1p], Jexus 0.8 [0c 0q 0f 0s 1p], Oracle iPlanet Web Server 0.8 [407c 0q 3f 0s 0p], Bandit 0.8 [0c 0q 9f 0s 0p], ESPAsyncWebServer 0.8 [0c 0q 0f 0s 0p], Boa 0.8 [105c 0q 5f 0s 0p], HTTP for VM 0.8 [0c 0q 0f 0s 0p], OmniHTTPd 0.8 [0c 0q 0f 0s 0p], micro_httpd 0.8 [0c 0q 6f 0s 2p], Kangle 0.7 [0c 0q 0f 0s 0p], bozohttpd 0.7 [0c 0q 9f 0s 3p], Netscape FastTrack Server 0.7 [0c 0q 1f 0s 0p], lwIP httpd 0.7 [0c 0q 0f 0s 0p], Jigsaw 0.7 [0c 0q 0f 0s 0p], Barracuda Web Server 0.7 [0c 0q 0f 0s 0p], Appweb 0.7 [0c 0q 0f 0s 2p], Perlbal 0.7 [0c 0q 11f 0s 0p], publicfile 0.7 [0c 0q 2f 0s 3p], Meinheld 0.7 [0c 0q 0f 0s 0p], Monkey HTTP Server 0.7 [0c 0q 0f 0s 0p], WASD 0.7 [0c 0q 0f 0s 0p], GoServe 0.7 [0c 0q 0f 0s 0p], Lotus Domino Go Webserver 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
