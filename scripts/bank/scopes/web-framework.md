# Scope: Name a web framework
id: web-framework · by: claude (draft: the owner may veto any line)

A named software framework that gives a developer the structure for building web applications or HTTP services: routing, request handling, templating or components, and usually persistence hooks. It covers any programming language, past or present, and any framework that is documented or published, whether as a project, a package, or a paper. Servers, template engines, ORMs, CSS-only libraries, and other tools that a web app might use are not frameworks in this sense and belong under Out.

## Sub-kinds
- full-stack web frameworks: batteries-included app frameworks such as Django, Ruby on Rails, Laravel, ASP.NET Core, Spring, Symfony
- micro and minimal frameworks: Flask, Sinatra, Express, Bottle, Koa, Gin, Echo
- API and HTTP service frameworks: FastAPI, Actix Web, Axum, Rocket, Ktor, Fastify, Servant
- component and server-rendered UI frameworks: Seaside, Wicket, Vaadin, Yesod, Phoenix LiveView, Play
- client-side application frameworks: Angular, Vue, Ember, Svelte (as a framework)
- meta-frameworks built on a UI library: Next.js, Nuxt, SvelteKit, Remix

## In
- Front-end frameworks and UI libraries people call frameworks: React, Vue, Svelte, SolidJS, Preact, Lit.
- Any language or era: Seaside (Smalltalk), Weblocks (Common Lisp), Zope (Python), Catalyst (Perl), Snap (Haskell) count as much as Rails or Django.
- A framework by its project name when that is how people say it: Rails for Ruby on Rails, Next for Next.js.
- Frameworks for HTTP services with no HTML at all, such as JSON API frameworks.
- Historical and discontinued frameworks, if documented.

## Out
- Application servers and HTTP servers: Gunicorn, Puma, Tomcat, Jetty, nginx, Apache httpd, Node.js itself.
- Template engines: Jinja2, ERB, Handlebars, Mustache.
- ORMs and database layers, standalone: SQLAlchemy, Hibernate, Sequel.
- CSS-only libraries: Tailwind, Bulma.
- Build and bundler tools: webpack, Vite, Rollup.
- Static site generators: Jekyll, Hugo, Eleventy.
- CMS products and finished applications: WordPress, Drupal, Ghost.
- Protocols and specs: REST, GraphQL, WebSocket.
- Test frameworks: Selenium, Jest, Capybara.
- Individual API calls, config keys, route helpers, and middleware names.

## Examples
- off-by-one: Flask, Sinatra, Express, Bottle, Gin
- npe: Django, Ruby on Rails, Laravel, Phoenix, Actix Web
- leak: Seaside, Yesod, Vaadin, Wicket, Ktor
- race: Next.js, Nuxt, SvelteKit, Remix, Meteor
- heisenbug: Weblocks, Snap, Hanami, Tornado, Catalyst
