# Scoring: web-server (Name a web server)

89 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 9 (10%) | 9 | 0 |
| leak | 16 (18%) | 16 | 0 |
| race | 9 (10%) | 9 | 0 |
| heisenbug | 53 (60%) | 53 | 0 |

Same tier as today: 89/89 (100%).

## Off-by-one (2)

Apache httpd 5.4 [6035c 103741q 49f 4058s 56p], nginx 4.7 [11004c 74599q 50f 0s 2221p]

## Null pointer exception (9)

IIS 3.9 [2527c 0q 0f 0s 3p], Apache Tomcat 3.0* [3418c 43158q 30f 8286s 0p], Caddy 2.5 [2354c 0q 26f 79666s 40p], Gunicorn 2.3 [864c 4910q 28f 10729s 74p], Puma 2.2 [85c 0q 0f 0s 0p], Uvicorn 2.1 [0c 606q 27f 11173s 46p], LiteSpeed Web Server 2.1 [1241c 386q 0f 0s 18p], Jetty 2.0 [544c 25q 16f 4104s 0p], Phusion Passenger 1.1 [0c 4088q 13f 5091s 3p]^

## Memory leak (16)

Traefik 2.0 [0c 2333q 12f 0s 353p], lighttpd 1.9 [760c 1827q 39f 0s 40p], uWSGI 1.9 [365c 3327q 27f 3550s 21p], OpenResty 1.8 [854c 494q 10f 0s 49p], OpenLiteSpeed 1.7 [0c 96q 1f 1240s 1p], WEBrick 1.7 [105c 526q 0f 0s 4p], IBM HTTP Server 1.4 [0c 167q 0f 0s 1p], h2o 1.3 [0c 0q 0f 11579s 0p], Hypercorn 1.2 [0c 58q 4f 1621s 4p], HTTP.sys 1.1 [0c 101q 0f 0s 5p], miniserve 1.1 [0c 0q 16f 8184s 4p], NanoHTTPD 1.1 [0c 254q 0f 0s 0p], Mongoose 1.1 [191c 148q 14f 13160s 0p], Cherokee 0.8 [124c 112q 6f 566s 0p], NGINX Unit 0.7 [0c 30q 2f 0s 10p], Daphne 0.7 [0c 286q 3f 2688s 0p]

## Race condition (9)

thttpd 1.3 [134c 22q 14f 0s 3p], Thin 1.1 [0c 0q 2f 2274s 0p], CivetWeb 1.0 [0c 0q 20f 3483s 0p], Oracle HTTP Server 0.8 [0c 12q 0f 0s 0p], Mongrel2 0.8 [0c 18q 5f 1356s 2p], Starman 0.8 [0c 28q 3f 0s 0p], Yaws 0.8 [154c 0q 10f 1313s 0p], darkhttpd 0.7 [0c 0q 21f 1354s 3p], Hiawatha 0.5 [127c 14q 17f 0s 1p]

## Heisenbug (53)

Tornado 1.8 [292c 0q 0f 0s 0p], Warp 1.8 [0c 0q 0f 0s 0p], Kestrel 1.6 [0c 0q 2f 0s 0p], Resin 1.4 [311c 0q 2f 0s 0p], Undertow 1.4 [0c 0q 3f 0s 0p], Mongrel 1.3 [71c 0q 2f 0s 0p], Netscape Enterprise Server 1.1 [0c 0q 0f 0s 4p], Microsoft Personal Web Server 1.1 [123c 0q 0f 0s 0p], mini_httpd 1.1 [0c 4q 0f 0s 2p], NCSA HTTPd 1.1 [299c 0q 0f 0s 7p], XSP 1.1 [0c 0q 0f 196s 0p], Xitami 1.0 [57c 0q 0f 0s 2p], Cowboy 1.0* [0c 0q 0f 0s 0p], Unicorn 1.0 [224c 0q 0f 0s 0p], Stronghold 1.0 [0c 0q 0f 0s 0p], O'Reilly WebSite 1.0 [0c 0q 1f 0s 3p], Lwan 1.0 [0c 0q 4f 0s 0p], TUX web server 0.9 [180c 0q 0f 0s 0p], Google Web Server 0.9 [400c 0q 0f 0s 2p], NaviServer 0.9 [139c 0q 1f 62s 4p], Angie 0.9 [0c 0q 9f 0s 0p], CERN httpd 0.9 [873c 0q 1f 0s 3p], Abyss 0.9 [0c 0q 8f 0s 0p], Waitress 0.8 [0c 0q 0f 0s 0p], Zeus Web Server 0.8 [133c 0q 1f 0s 1p], Oracle iPlanet Web Server 0.8 [407c 0q 0f 0s 0p], Boa 0.8 [105c 0q 5f 0s 0p], micro_httpd 0.8 [0c 0q 6f 0s 2p], bozohttpd 0.7 [0c 0q 9f 0s 3p], Jigsaw 0.7 [0c 0q 0f 0s 0p], Appweb 0.7 [0c 0q 0f 0s 2p], Meinheld 0.7 [0c 0q 0f 0s 0p], Monkey HTTP Server 0.7 [0c 0q 0f 0s 0p], WebSTAR 0.7 [84c 0q 0f 0s 0p], Mathopd 0.6 [0c 0q 7f 60s 0p], AOLserver 0.6 [209c 8q 3f 318s 16p], Sambar Server 0.6 [0c 0q 0f 0s 0p], NetPresenz 0.6 [0c 0q 0f 0s 0p], ZServer 0.6 [0c 0q 0f 0s 1p], GoAhead WebServer 0.6 [0c 0q 1f 0s 0p], Feersum 0.6 [0c 0q 1f 0s 9p], Oracle Web Listener 0.6 [0c 0q 0f 0s 0p], nostromo 0.5 [0c 0q 0f 0s 0p], ShimmerCat 0.5 [0c 7q 0f 0s 0p], Roxen 0.5 [74c 0q 0f 0s 6p], Twiggy 0.5 [0c 0q 0f 0s 0p], MacHTTP 0.5 [0c 0q 0f 0s 2p], Starlet 0.4 [0c 0q 1f 0s 0p], Cheroot 0.4 [0c 0q 0f 0s 0p], WebFS 0.4 [0c 0q 7f 0s 0p], CL-HTTP 0.4 [0c 0q 0f 0s 2p], Savant 0.3 [0c 0q 0f 0s 0p], freenginx 0.0* [0c 0q 4f 0s 11p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
