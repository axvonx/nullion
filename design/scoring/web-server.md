# Scoring: web-server (Name a web server)

89 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (2%) | 2 | 0 |
| npe | 9 (10%) | 10 | 0 |
| leak | 19 (21%) | 19 | 0 |
| race | 9 (10%) | 9 | 0 |
| heisenbug | 50 (56%) | 49 | 0 |

Same tier as today: 88/89 (99%).

## Off-by-one (2)

Apache httpd 5.4 [6035c 103741q 49f 4058s], nginx 4.7 [11004c 74599q 50f 0s]

## Null pointer exception (9)

IIS 3.9 [2527c 0q 0f 0s], Apache Tomcat 3.0* [3418c 43158q 30f 8286s], Caddy 2.5 [2354c 0q 26f 79666s], Gunicorn 2.3 [864c 4910q 28f 10729s], Puma 2.2 [85c 0q 0f 0s], Uvicorn 2.1 [0c 606q 27f 11173s], LiteSpeed Web Server 2.1 [1241c 386q 0f 0s], Jetty 2.0 [544c 25q 16f 4104s], Phusion Passenger 1.1 [0c 4088q 13f 5091s]^

## Memory leak (19)

Traefik 2.0 [0c 2333q 12f 0s], lighttpd 1.9 [760c 1827q 39f 0s], uWSGI 1.9 [365c 3327q 27f 3550s], OpenResty 1.8 [854c 494q 10f 0s], OpenLiteSpeed 1.7 [0c 96q 1f 1240s], WEBrick 1.7 [105c 526q 0f 0s], IBM HTTP Server 1.4 [0c 167q 0f 0s], h2o 1.3 [0c 0q 0f 11579s], Hypercorn 1.2 [0c 58q 4f 1621s], HTTP.sys 1.1 [0c 101q 0f 0s], miniserve 1.1 [0c 0q 16f 8184s], NanoHTTPD 1.1 [0c 254q 0f 0s], Mongoose 1.1 [191c 148q 14f 13160s], O'Reilly WebSite 1.0 [0c 48521q 1f 0s], Zeus Web Server 0.8 [133c 99q 1f 0s], Cherokee 0.8 [124c 112q 6f 566s], NGINX Unit 0.7 [0c 30q 2f 0s], Jigsaw 0.7 [0c 519q 0f 0s], Daphne 0.7 [0c 286q 3f 2688s]

## Race condition (9)

thttpd 1.3 [134c 22q 14f 0s], Thin 1.1 [0c 0q 2f 2274s], CivetWeb 1.0 [0c 0q 20f 3483s], Oracle HTTP Server 0.8 [0c 12q 0f 0s], Mongrel2 0.8 [0c 18q 5f 1356s], Starman 0.8 [0c 28q 3f 0s], Yaws 0.8 [154c 0q 10f 1313s], darkhttpd 0.7 [0c 0q 21f 1354s], Hiawatha 0.5 [127c 14q 17f 0s]

## Heisenbug (50)

Tornado 1.8 [292c 0q 0f 0s], Warp 1.8 [0c 0q 0f 0s], Kestrel 1.6 [0c 0q 2f 0s], Resin 1.4 [311c 0q 2f 0s], Undertow 1.4 [0c 0q 3f 0s], Mongrel 1.3 [71c 0q 2f 0s], Netscape Enterprise Server 1.1 [0c 0q 0f 0s], Microsoft Personal Web Server 1.1 [123c 0q 0f 0s], mini_httpd 1.1 [0c 4q 0f 0s], NCSA HTTPd 1.1 [299c 0q 0f 0s], XSP 1.1 [0c 0q 0f 196s], Xitami 1.0 [57c 0q 0f 0s], Cowboy 1.0* [0c 0q 0f 0s], Unicorn 1.0 [224c 0q 0f 0s], Stronghold 1.0 [0c 0q 0f 0s], Lwan 1.0 [0c 0q 4f 0s], TUX web server 0.9 [180c 0q 0f 0s], Google Web Server 0.9 [400c 0q 0f 0s], NaviServer 0.9 [139c 0q 1f 62s], khttpd 0.9 [0c 0q 0f 0s], Angie 0.9 [0c 0q 9f 0s], CERN httpd 0.9 [873c 0q 1f 0s], Abyss 0.9 [0c 0q 8f 0s], Waitress 0.8 [0c 0q 0f 0s], Oracle iPlanet Web Server 0.8 [407c 0q 0f 0s], Boa 0.8 [105c 0q 5f 0s], micro_httpd 0.8 [0c 0q 6f 0s], Appweb 0.7 [0c 0q 0f 0s], Monkey HTTP Server 0.7 [0c 0q 0f 0s], Meinheld 0.7 [0c 0q 0f 0s], WebSTAR 0.7 [84c 0q 0f 0s], Mathopd 0.6 [0c 0q 7f 60s], AOLserver 0.6 [209c 8q 3f 318s], Sambar Server 0.6 [0c 0q 0f 0s], NetPresenz 0.6 [0c 0q 0f 0s], ZServer 0.6 [0c 0q 0f 0s], GoAhead WebServer 0.6 [0c 0q 1f 0s], Feersum 0.6 [0c 0q 1f 0s], Oracle Web Listener 0.6 [0c 0q 0f 0s], nostromo 0.5 [0c 0q 0f 0s], ShimmerCat 0.5 [0c 7q 0f 0s], Roxen 0.5 [74c 0q 0f 0s], Twiggy 0.5 [0c 0q 0f 0s], MacHTTP 0.5 [0c 0q 0f 0s], Starlet 0.4 [0c 0q 1f 0s], Cheroot 0.4 [0c 0q 0f 0s], WebFS 0.4 [0c 0q 7f 0s], CL-HTTP 0.4 [0c 0q 0f 0s], Savant 0.3 [0c 0q 0f 0s], freenginx 0.0* [0c 0q 4f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
