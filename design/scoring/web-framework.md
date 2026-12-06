# Scoring: web-framework (Name a web framework)

129 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 4 (3%) | 4 | 0 |
| npe | 25 (19%) | 25 | 0 |
| leak | 45 (35%) | 45 | 0 |
| race | 5 (4%) | 5 | 0 |
| heisenbug | 50 (39%) | 50 | 0 |

Same tier as today: 129/129 (100%).

## Off-by-one (4)

React 5.1 [13686c 476755q 2f 0s 255p], Laravel 5.0* [5106c 211530q 2f 0s 1024p], Django 4.6 [4791c 313021q 0f 0s 2613p], Ruby on Rails 4.5 [14697c 339139q 20f 59071s 987p]

## Null pointer exception (25)

Flask 4.4 [3414c 0q 0f 0s 0p], Express 4.4 [1295c 95509q 1f 0s 200p], Angular 4.3 [5578c 262737q 3f 0s 112p], Vue.js 4.3 [3817c 107354q 2f 212493s 308p], Next.js 4.1 [9298c 40766q 0f 0s 4083p], ASP.NET 4.0* [3675c 376026q 0f 0s 0p], Spring Boot 3.9 [3397c 148121q 1f 0s 0p], Spring 3.9 [3167c 211136q 7f 60334s 0p], FastAPI 3.1 [3525c 6657q 0f 0s 2125p], Svelte 2.9 [3123c 0q 0f 0s 0p], Gatsby 2.6 [309c 5966q 0f 0s 7p], Symfony 2.6 [1227c 74104q 0f 0s 207p], Nest.js 2.5 [925c 12509q 8f 0s 385p], Backbone.js 2.5 [543c 20615q 0f 0s 31p], Nuxt 2.5 [856c 12684q 0f 0s 336p], Gin 2.3 [0c 886q 0f 0s 3p], SvelteKit 2.3 [0c 2738q 0f 0s 447p], Ember.js 2.2 [661c 23979q 0f 0s 29p], Streamlit 2.2 [0c 2169q 0f 0s 317p], Spark 2.1 [0c 561q 0f 0s 2p], Sinatra 2.1 [169c 5391q 1f 0s 0p], Preact 2.1 [0c 0q 0f 0s 0p], CodeIgniter 1.9 [485c 69624q 3f 18150s 23p]^, Meteor 1.8 [317c 29106q 2f 44789s 15p]^, CakePHP 1.7 [361c 31727q 5f 8797s 11p]^

## Memory leak (45)

Remix 2.0 [441c 483q 0f 0s 0p], Astro 2.0 [0c 594q 2f 0s 18p], Fastify 1.9 [368c 769q 0f 0s 161p], Struts 1.9 [0c 3608q 4f 1373s 4p], Play Framework 1.8 [295c 17282q 0f 0s 0p], aiohttp 1.7 [0c 1680q 0f 0s 56p], Dojo 1.7 [0c 9225q 6f 0s 0p], Actix 1.7 [0c 511q 0f 0s 100p], Knockout 1.7 [275c 20272q 0f 0s 21p], Quarkus 1.7 [792c 4458q 4f 0s 120p], Bottle 1.7 [0c 0q 2f 8803s 6p], Eclipse Vert.x 1.6 [208c 2656q 3f 0s 0p], Phoenix 1.6 [425c 4056q 1f 0s 0p], Echo 1.6 [49c 150q 3f 0s 0p], Starlette 1.6 [0c 309q 1f 0s 73p], Dropwizard 1.5 [0c 2011q 0f 0s 13p], Fiber 1.5 [0c 199q 0f 0s 7p], Micronaut 1.4 [171c 1792q 6f 0s 52p], Lit 1.4 [0c 680q 0f 0s 12p], Sails 1.4 [324c 6581q 0f 0s 2p], Hapi 1.4 [0c 1364q 3f 0s 8p], Sanic 1.4 [0c 206q 1f 0s 0p], Axum 1.4 [0c 153q 0f 0s 279p], web2py 1.3 [135c 2134q 2f 2165s 3p], Grails 1.3 [449c 29878q 9f 0s 48p], Ktor 1.3 [0c 1231q 2f 0s 42p], Mithril 1.3 [0c 0q 3f 14517s 25p], AdonisJS 1.2 [0c 743q 0f 0s 24p], CherryPy 1.1 [62c 1392q 0f 0s 10p], Google Web Toolkit 1.1 [696c 20823q 0f 0s 9p], Riot.js 1.1 [0c 226q 0f 0s 4p], Armeria 1.1 [0c 35q 0f 0s 0p], Helidon 1.0 [0c 153q 1f 0s 21p], Ractive.js 1.0 [0c 433q 0f 0s 0p], Ratpack 1.0 [0c 87q 1f 0s 0p], Mojolicious 1.0 [88c 682q 0f 0s 21p], Javalin 0.9 [0c 89q 0f 0s 29p], TurboGears 0.9 [38c 111q 1f 0s 10p], Litestar 0.9 [0c 3q 2f 8573s 58p], CanJS 0.8 [0c 225q 0f 0s 0p], Yesod 0.8 [166c 1335q 1f 0s 13p], Light-4j 0.8 [0c 44q 0f 0s 0p], Enyo 0.6 [133c 196q 0f 0s 0p], Kemal 0.6 [0c 34q 0f 0s 0p], Binding.scala 0.5 [0c 52q 0f 0s 0p]

## Race condition (5)

Koa 1.9 [0c 17q 0f 0s 4p], ActFramework 0.9 [0c 15q 0f 0s 0p], Jooby 0.7 [0c 16q 0f 0s 4p], Knockback.js 0.6 [0c 23q 0f 0s 0p], Ninja 0.6 [0c 0q 55f 0s 0p]

## Heisenbug (50)

Tornado 1.9 [292c 0q 0f 0s 0p], Jersey 1.8 [0c 0q 4f 0s 0p], Blade 1.7 [0c 0q 0f 0s 0p], Pyramid 1.5 [0c 0q 0f 0s 0p], Polymer 1.5 [0c 0q 0f 0s 0p], Quart 1.4 [0c 0q 0f 0s 0p], Apache Wicket 1.3 [196c 0q 0f 0s 0p], Robyn 1.3 [0c 0q 0f 0s 0p], Reagent 1.2 [0c 0q 2f 19s 0p], Responder 1.2 [0c 0q 5f 0s 0p], Apache Tapestry 1.1 [97c 0q 1f 0s 0p], Aurelia 1.1 [0c 0q 1f 0s 0p], Falcon 1.1 [0c 0q 11f 0s 0p], Eve 1.1 [0c 0q 0f 0s 0p], Klein 1.1 [0c 0q 3f 0s 0p], Curacao 0.8 [0c 0q 0f 0s 0p], Solon 0.8 [0c 0q 0f 0s 0p], BlackSheep 0.8 [0c 2q 0f 0s 0p], Exoskeleton 0.7 [0c 0q 0f 0s 0p], Webware 0.7 [0c 0q 0f 0s 0p], Microdot 0.7 [0c 0q 0f 0s 0p], Pippo 0.7 [0c 0q 0f 0s 0p], Inverno 0.7 [0c 0q 0f 0s 0p], Panther 0.7 [0c 0q 0f 0s 0p], Revenj 0.6 [0c 0q 0f 0s 0p], Rapidoid 0.6 [0c 8q 0f 0s 0p], Jawn 0.6 [0c 0q 2f 0s 0p], MuServer 0.6 [0c 0q 0f 0s 0p], Proteus 0.6 [0c 0q 3f 0s 0p], Minijax 0.6 [0c 0q 0f 0s 0p], Magician 0.5 [0c 0q 0f 0s 0p], TODAY-Web 0.5 [0c 0q 0f 0s 0p], ActiveJ 0.5 [0c 0q 0f 0s 1p], RestExpress 0.5 [0c 0q 0f 0s 0p], Duel 0.5 [0c 0q 1f 0s 0p], Gemini 0.5 [0c 0q 0f 0s 0p], LoveQQ 0.4 [0c 0q 0f 0s 0p], Emmett 0.4 [0c 0q 0f 0s 0p], Bayou 0.4 [0c 0q 0f 0s 0p], mrhttp 0.4 [0c 0q 0f 0s 0p], HServer 0.4 [0c 0q 0f 0s 0p], Wizzardo HTTP 0.4 [0c 0q 0f 0s 0p], Voovan 0.3 [0c 0q 0f 0s 0p], socketify.py 0.3 [0c 0q 0f 0s 0p], jsblocks 0.3 [0c 4q 0f 0s 0p], Redkale 0.3 [0c 0q 0f 0s 0p], Avaje Jex 0.3 [0c 0q 0f 0s 1p], OfficeFloor 0.2 [0c 0q 0f 0s 1p], Lavaca 0.2 [0c 0q 0f 0s 0p], tio-boot 0.0* [0c 0q 0f 0s 0p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
