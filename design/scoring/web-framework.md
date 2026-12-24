# Scoring: web-framework (Name a web framework)

295 answers (Bit Flip and Works on my machine left out); 7 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (1%) | 4 | 0 |
| npe | 30 (10%) | 27 | 0 |
| leak | 121 (41%) | 84 | 0 |
| race | 18 (6%) | 67 | 0 |
| heisenbug | 122 (41%) | 113 | 0 |

Same tier as today: 195/295 (66%).

## Off-by-one (4)

React 5.1 [13686c 476755q 2f 0s 255p], Laravel 5.0* [5106c 211530q 2f 0s 1024p], Django 4.6 [4791c 313021q 0f 0s 2613p], Ruby on Rails 4.5 [14697c 339139q 20f 59071s 987p]

## Null pointer exception (30)

Bootstrap 4.4 [4405c 103106q 4f 175111s 0p], Flask 4.4 [3414c 0q 38f 73648s 0p], Express 4.4 [1295c 95509q 1f 0s 200p], Angular 4.3 [5578c 262737q 3f 0s 112p], Vue.js 4.3 [3817c 107354q 2f 212493s 308p], Next.js 4.1 [9298c 40766q 1f 0s 4083p], ASP.NET 4.0* [3675c 376026q 0f 0s 0p], Spring Boot 3.9 [3397c 148121q 1f 0s 0p], Spring 3.9 [3167c 211136q 7f 60334s 0p], FastAPI 3.1 [3525c 6657q 0f 0s 2125p], Svelte 2.9 [3123c 5858q 0f 0s 0p], ASP.NET MVC 2.7 [731c 201461q 1f 0s 49p], Gatsby 2.6 [309c 5966q 0f 0s 7p], Symfony 2.6 [1227c 74104q 0f 0s 207p], Nest.js 2.5 [925c 12509q 8f 0s 385p], Backbone.js 2.5 [543c 20615q 0f 0s 31p], Nuxt 2.5 [856c 12684q 0f 0s 336p], Gin 2.3 [0c 886q 0f 0s 3p], SvelteKit 2.3 [0c 2738q 0f 0s 447p], Ember.js 2.2 [661c 23979q 0f 0s 29p], Streamlit 2.2 [0c 2169q 0f 0s 317p], Spark 2.1 [0c 561q 0f 0s 2p], Sinatra 2.1 [169c 5391q 18f 12464s 0p], Preact 2.1 [0c 0q 0f 0s 0p], ASP.NET Web Forms 2.0 [580c 16204q 0f 0s 13p], Blazor 2.0 [0c 13805q 0f 0s 285p], CodeIgniter 1.9 [485c 69624q 3f 18150s 23p]^, Netty 1.9 [296c 0q 9f 35079s 0p]^, Meteor 1.8 [317c 29106q 2f 44789s 15p]^, CakePHP 1.7 [361c 31727q 5f 8797s 11p]^

## Memory leak (121)

Remix 2.0 [441c 483q 0f 0s 0p], Astro 2.0 [0c 594q 2f 0s 18p], Fastify 1.9 [368c 769q 0f 0s 161p], Struts 1.9 [0c 3608q 4f 1373s 4p], SolidJS 1.8 [0c 276q 0f 0s 215p], Play Framework 1.8 [295c 17282q 0f 0s 0p], aiohttp 1.7 [0c 1680q 0f 0s 56p], Yii 1.7 [444c 0q 0f 14270s 6p], Dojo 1.7 [0c 9225q 6f 0s 0p], Actix 1.7 [0c 511q 0f 0s 100p], Knockout 1.7 [275c 20272q 0f 0s 21p], Quasar 1.7 [154c 1445q 1f 0s 3p], Quarkus 1.7 [792c 4458q 4f 0s 120p], Bottle 1.7 [0c 0q 2f 8803s 6p], Eclipse Vert.x 1.6 [208c 2656q 3f 0s 0p], Phoenix 1.6 [425c 4056q 1f 0s 0p], Prototype.js 1.6 [0c 2767q 3f 0s 10p], Echo 1.6 [49c 150q 3f 0s 0p], Scotty 1.6 [0c 105q 3f 0s 0p], Starlette 1.6 [0c 309q 1f 0s 73p], Dropwizard 1.5 [0c 2011q 0f 0s 13p], LoopBack 1.5 [0c 1605q 1f 0s 0p], Fiber 1.5 [0c 199q 0f 0s 7p], Apache Struts 1 1.5 [165c 1237q 0f 0s 4p], Micronaut 1.4 [171c 1792q 6f 0s 52p], Ext JS 1.4 [597c 24889q 0f 0s 25p], Lit 1.4 [0c 680q 0f 0s 12p], Sails 1.4 [324c 6581q 0f 0s 2p], Chi 1.4 [0c 75q 0f 0s 0p], Hapi 1.4 [0c 1364q 3f 0s 8p], JHipster 1.4 [175c 4875q 2f 0s 6p], Sanic 1.4 [0c 206q 1f 0s 0p], Axum 1.4 [0c 153q 0f 0s 279p], web2py 1.3 [135c 2134q 2f 2165s 3p], Shiny 1.3 [676c 29087q 11f 0s 0p], Grails 1.3 [449c 29878q 9f 0s 48p], Ktor 1.3 [0c 1231q 2f 0s 42p], Mithril 1.3 [0c 260q 3f 14517s 25p], Restify 1.3 [0c 621q 0f 0s 3p], Flex 1.3 [0c 23848q 59f 0s 0p], web.py 1.3 [0c 889q 1f 0s 9p], Adobe ColdFusion 1.3 [0c 14403q 0f 0s 103p], ServiceStack 1.3 [0c 5275q 0f 0s 3p], Qwik 1.2 [0c 122q 0f 0s 42p], Laminas 1.2 [537c 20449q 3f 0s 9p], A-Frame 1.2 [213c 2955q 0f 0s 0p], Vaadin 1.2 [430c 6974q 0f 0s 28p], AdonisJS 1.2 [0c 743q 0f 0s 24p], Beego 1.2 [0c 288q 0f 0s 1p], Spring Web Flow 1.1 [0c 1300q 0f 0s 0p], OpenUI5 1.1 [95c 7057q 1f 0s 3p], CherryPy 1.1 [62c 1392q 0f 0s 10p], Pylons 1.1 [0c 834q 1f 0s 0p], Buffalo 1.1 [0c 0q 3f 8426s 1p], Google Web Toolkit 1.1 [696c 20823q 0f 0s 9p], Riot.js 1.1 [0c 226q 0f 0s 4p], Armeria 1.1 [0c 35q 0f 0s 0p], Phalcon 1.0 [162c 2040q 1f 0s 4p], Apache CXF 1.0 [0c 5486q 0f 0s 1p], Oracle APEX 1.0 [730c 6895q 0f 0s 0p] ...

## Race condition (18)

Koa 1.9 [0c 17q 0f 0s 4p], Hono 1.4 [16c 21q 0f 0s 17p], Mojito 1.3 [0c 10q 0f 0s 0p], RedwoodJS 1.2 [0c 28q 1f 0s 14p], SolidStart 1.1 [0c 10q 0f 0s 27p], Cuba 1.0* [0c 20q 6f 0s 0p], Elysia 1.0 [0c 19q 1f 0s 19p], ActFramework 0.9 [0c 15q 0f 0s 0p], FastEndpoints 0.8 [0c 18q 0f 0s 3p], PRADO 0.7 [13c 27q 0f 0s 0p], Jooby 0.7 [0c 16q 0f 0s 4p], Apache Click 0.6 [18c 21q 0f 0s 0p], Knockback.js 0.6 [0c 23q 0f 0s 0p], Ninja 0.6 [0c 0q 55f 0s 0p], Roda 0.6 [0c 22q 2f 0s 0p], Qcodo 0.4 [28c 22q 0f 0s 0p], OpenACS 0.4 [0c 15q 2f 0s 5p], ToscaWidgets 0.4 [0c 14q 0f 0s 0p]

## Heisenbug (122)

Tornado 1.9 [292c 0q 0f 0s 0p], Jersey 1.8 [0c 0q 4f 0s 0p], Blade 1.7 [0c 0q 0f 0s 0p], Rack 1.6 [0c 0q 0f 0s 0p], Connect 1.6 [0c 0q 0f 0s 0p], Lumen 1.6 [0c 0q 4f 0s 1p], Slim 1.6 [0c 0q 0f 0s 0p], Grape 1.6 [0c 0q 1f 0s 0p], Pyramid 1.5 [0c 9q 0f 0s 0p], Polymer 1.5 [0c 0q 0f 0s 0p], Rocket 1.5 [47c 0q 6f 0s 4p], JavaServer Faces 1.5 [0c 0q 0f 0s 2p], Quart 1.4 [0c 0q 0f 0s 0p], Jakarta Faces 1.3 [0c 0q 0f 0s 1p], Apache Wicket 1.3 [196c 0q 0f 0s 0p], Vapor 1.3 [112c 0q 0f 0s 0p], Robyn 1.3 [0c 0q 0f 0s 0p], Reagent 1.2 [0c 0q 2f 19s 0p], WebWork 1.2 [0c 0q 0f 0s 0p], Snap Framework 1.2 [141c 0q 0f 0s 0p], Iris 1.2 [0c 0q 0f 0s 0p], Responder 1.2 [0c 0q 5f 0s 0p], Apache Tapestry 1.1 [97c 0q 1f 0s 0p], Aurelia 1.1 [0c 0q 1f 0s 0p], Falcon 1.1 [0c 0q 11f 0s 0p], Catalyst 1.1 [191c 0q 0f 0s 0p], Eve 1.1 [0c 0q 0f 0s 0p], Klein 1.1 [0c 0q 3f 0s 0p], Fresh 1.0 [0c 0q 0f 0s 14p], Nodal 1.0* [82c 0q 0f 0s 0p], Servant 1.0 [96c 0q 0f 0s 0p], Windows Communication Foundation 1.0 [0c 0q 0f 0s 1p], Plack 0.9 [112c 0q 0f 0s 0p], Rack::App 0.9 [0c 0q 0f 0s 2p], Dancer 0.9 [38c 0q 14f 0s 0p], Rage 0.9 [0c 0q 1f 0s 0p], Perfect 0.9 [0c 0q 0f 0s 0p], Oracle Application Express 0.9 [0c 0q 0f 0s 0p], ZK 0.8 [283c 0q 0f 0s 0p], Curacao 0.8 [0c 0q 0f 0s 0p], Revel 0.8 [0c 0q 1f 0s 0p], Solon 0.8 [0c 0q 0f 0s 0p], BlackSheep 0.8 [0c 2q 0f 0s 0p], Lapis 0.8 [0c 8q 0f 0s 0p], Quixote 0.8 [10c 0q 1f 0s 0p], Repoze 0.8 [0c 0q 0f 0s 0p], Qwik City 0.8 [0c 0q 0f 0s 0p], Nitrogen 0.8 [0c 0q 18f 0s 0p], Exoskeleton 0.7 [0c 0q 0f 0s 0p], Flatiron 0.7 [0c 0q 0f 0s 0p], Webware 0.7 [0c 0q 0f 0s 0p], Apache Sling 0.7 [86c 0q 0f 0s 0p], Suave 0.7 [0c 0q 1f 0s 0p], Zope 2 0.7 [0c 0q 0f 0s 0p], Oracle Application Development Framework 0.7 [0c 0q 0f 0s 0p], Microdot 0.7 [0c 0q 0f 0s 0p], Pippo 0.7 [0c 0q 0f 0s 0p], JWt 0.7 [0c 0q 0f 0s 0p], WebApp.Net 0.7 [0c 4q 0f 0s 0p], Inverno 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
