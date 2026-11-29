# Scope: Name a web server
id: web-server · by: claude (draft: the owner may veto any line)

A named program that accepts HTTP or HTTPS requests over the network and serves responses, whether from files, from a gateway into an application, or by proxying to another backend. Any platform, current or historical: Unix-like systems, Windows, and the early web. Counts by the name people use for the server, not the name of the project that ships it.

## Sub-kinds
- general-purpose HTTP servers: Apache httpd, nginx, lighttpd, Caddy, Microsoft IIS
- lightweight and embedded servers: thttpd, Boa, Mongoose, Monkey HTTP Server, Hiawatha, Cherokee
- reverse proxies that also serve pages: Traefik, Caddy, nginx when used as the front door
- servlet containers and app servers that answer HTTP by design: Apache Tomcat, Jetty, Undertow
- platform servers in their own stacks: Kestrel (ASP.NET), OpenLiteSpeed, Node-hosted Fastify's bundled server if it has its own name
- historical servers: NCSA HTTPd, CERN httpd, Netscape Enterprise Server, Zeus, Roxen
- Windows-era and shareware servers: Abyss, Xitami, Savant
- WSGI, Rack and similar gateways that run apps behind a web server: Gunicorn, uWSGI, Puma (only when the docs call them servers)

## In
- Any named web server, current or historical, on any operating system.
- A server by its program name or project name when that is how people say it (nginx, Apache, IIS).
- Servers that answer HTTP or HTTPS as their core job, including those that also reverse-proxy.
- Servlet containers and app servers whose docs describe them as web servers (Tomcat, Jetty).

## Out
- Pure load balancers and forward proxies: HAProxy, Squid, Varnish, Envoy used only as a proxy. These are near misses a judge would argue about, so they are ruled out.
- Frameworks and libraries that handle HTTP but are not named as servers: Express, Flask, Rails, Node's `http` module.
- Dev-only launchers: `python -m http.server`, `php -S`, `live-server`.
- Apache Software Foundation projects that aren't web servers: Kafka, Hadoop, and Tomcat's sibling projects. "Apache" means httpd; Tomcat is its own entry.
- Clients and browsers: curl, wget, Firefox, Chrome.
- CDNs and hosted services (Cloudflare, Akamai, S3 static hosting) as opposed to server software.
- API calls, directives and file names: `httpd.conf`, `nginx.conf`, `ServerName`, `mod_ssl`, `ngx_http_core_module`.
- Specific instances, hostnames and deployments: `www1`, one company's cluster.

## Examples
- off-by-one: Apache httpd, nginx, IIS, Caddy, lighttpd
- npe: Cherokee, Hiawatha, thttpd, Boa, Mongoose
- leak: Tomcat, Jetty, Traefik, Netscape Enterprise Server, Zeus
- race: NCSA HTTPd, CERN httpd, Roxen, Monkey HTTP Server, OpenLiteSpeed
- heisenbug: Abyss, Xitami, Savant, Kestrel, Undertow
