# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: web framework.

## web-framework

94 candidates; 81 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Django | 0 | 2 | 3 | 0.80 | off-by-one | judge | off-by-one | — |
| Flask | 0 | 1 | 3 | 0.80 | off-by-one | judge | off-by-one | — |
| FastAPI | 0 | 0 | 1 | 0.40 | off-by-one | judge | off-by-one | — |
| Sanic | 0 | 1 | 0 | 0.40 | leak | judge | leak | — |
| web2py | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Apache Tapestry | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Google Web Toolkit | 0 | 0 | 1 | 0.40 | leak | judge | leak | — |
| Gemini | 0 | 0 | 1 | 0.40 | heisenbug | judge | heisenbug | — |
| React | 0 | 0 | 1 | 0.40 | off-by-one | judge | off-by-one | — |
| aiohttp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BlackSheep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bottle ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CherryPy | 0 | 0 | 0 | 0.00 | womm | pin | leak | — |
| Emmett ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Eve ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Falcon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Klein | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Litestar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Microdot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mrhttp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Panther ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pyramid ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Quart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Responder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Robyn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tornado ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| TurboGears ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Webware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ActiveJ ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Armeria ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Avaje Jex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Blade ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Curacao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dropwizard ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Helidon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Inverno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Javalin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Jawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jooby ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Light-4j ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LoveQQ ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Micronaut ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Minijax ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MuServer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ninja ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OfficeFloor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pippo | 0 | 0 | 0 | 0.00 | womm | pin | race | — |
| Play Framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Quarkus ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Rapidoid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ratpack ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RestExpress ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Revenj ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Solon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Spring ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Eclipse Vert.x ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Voovan ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Apache Wicket ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Angular ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Aurelia ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Backbone.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CanJS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dojo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ember.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Exoskeleton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Knockout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Mithril ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Polymer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Ractive.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vue.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Starlette ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ActFramework ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HServer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jersey ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Magician ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Proteus ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Spark ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tio-boot ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TODAY-Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Wizzardo HTTP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Binding.scala | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| Duel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Enyo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jsblocks ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Knockback.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lavaca ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Lit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Preact ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| Reagent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Riot.js ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Svelte ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| socketify.py ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bayou ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Redkale ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): none

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

19/20 sampled answers are members (95%); 19/20 also have an acceptable tier. Not members: LoveQQ (I cannot confirm a web framework by this name exists, and I can't open the batch file here to check. Strict rule: false when unsure.).

## Pipeline report

Generated 2026-11-27 22:52 UTC by scripts/bank/pipeline.py. Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/web-framework.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine PINNED BY AN LLM (Binding.scala; CherryPy, Klein, Pippo): the owner vets them
- scripts/bank/obvious-draft/web-framework.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| obvious coverage | PASS | 37/37 obvious answers accepted |
| duplicates | PASS | 0 likely duplicate pairs |
| link coverage | WARN | 59/126 answers have a verified link (47%); prompt link yes |
| precision | PASS | 19/20 sampled answers are members (95%), 19/20 with acceptable tier |
| answer count | PASS | 126 tiered answers (roadmap admission test: at least 40) |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 14 | 14 |
| Works on my machine | 3 | 0 |
| Null pointer exception | 35 | 35 |
| Memory leak | 24 | 24 |
| Race condition | 24 | 24 |
| Heisenbug | 25 | 25 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 4.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## web-framework
_Name a web framework_

Works on my machine:
- [ ] CherryPy
- [ ] Backbone.js
- [ ] Ember.js
- [ ] Webware
- [ ] Klein
- [ ] Pippo
- [ ] other: 

Bit Flip:
- [ ] OfficeFloor
- [ ] Microdot
- [ ] Binding.scala
- [ ] Revenj
- [ ] Redkale
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 11 |
| harvest | done | 1 |
| filter | done | 53 |
| compare | done | 0 |
| escalate | done | 27 |
| merge | done | 6 |
| obvious | done | 18 |
| dupes | done | 0 |
| links | done | 30 |
| precision | done | 27 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-01 03:14 UTC (Sonnet; precision check 4/4)

- Accepted into their suggested tiers as (auto), no source names them (4): Mojolicious, Yesod, Kemal, Seaside.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-framework.md: 0.
- Left for you in the Inbox: 0 (0 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 02:25 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (56): AIDA/Web, ASP.NET Dynamic Data, Action Pack, Apache Click, Apache OFBiz, Apache Shale, Apache Sling, AppFuse, Oracle APEX, BlueBream, Catalyst, ColdBox, Connect, CubicWeb, Dancer, Drogon, Eclipse RAP, Ext JS, Fat-Free Framework, FuelPHP, Geddy, JBoss Seam, JavaServer Faces, Kraken, Laminas, Lithium, Lift, MonoRail, Nevow, Opa, OpenACS, OpenLaszlo, Oracle ADF, PRADO, Padrino, Phalcon, Pylons, Quixote, Rack, Repoze, Restify, Rocket, Scalatra, Shiny, Snap Framework, Stripes, ToscaWidgets, Vaadin, web.py, WebObjects, Wt, Yii, ZK, Zope, JWt, Morfik.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-framework.md: 0.
- Left for you in the Inbox: 5 (5 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 14:45 UTC (Sonnet; precision check 7/10; flagged (stayed in the Inbox): Flex (Flex is Adobe's RIA/UI framework or the lexical analyzer, not a server-side web framework. The comparison page evidence is a bare name that fits a namesake, so it is not credible for this prompt.); Bootstrap (Bootstrap is a front-end CSS framework; the Wikipedia comparison list entry is likely a mis-scrape, and the disambiguation is a namesake. Tier 'Null pointer exception' is also far too common.); Zope 2 (Zope 2 is a version of Zope, not a separate framework. It is a variant of the Zope entry, so it is an alias. The evidence shows Zope exists but not a separate kind.))

- Accepted into their suggested tiers as (auto), no source names them (7): Jamroom, Netty, Base One Foundation Component Library, CSLA .NET, CompoundJS, Flatiron, LoopBack.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-framework.md: 0.
- Left for you in the Inbox: 6 (6 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-07 20:22 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (56): Bootstrap, Flex, Prototype.js, StrongLoop, Zope 2, A-Frame, ASP.NET MVC, ASP.NET Web Forms, ATL Server, Adobe ColdFusion, Ajax4JSF, Apache Axis, Apache Axis2, Apache Beehive, Apache CXF, Apache Cocoon, Apache Flex, Apache MyFaces, Apache Struts 1, ArsDigita Community System, Barracuda, Bistro Framework, Blazor, Canigó, Direct Web Remoting, Gyroscope, Hono, Hoodie, Horde, ICEfaces, iUI, JHipster, Jakarta Faces, Kitura, MODX, Maverick Framework, Merb, Mojito, OpenUI5, Oracle Application Development Framework, Perfect, Plack, Qcodo, qooxdoo, Quasar, RESTHeart, Seasar, Servant, Spring Web Flow, Vapor, WebApp.Net, WebSharper, WebSphere sMash, Web Dynpro, Apache Wink, XINS.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/web-framework.md: 1.
- Left for you in the Inbox: 13 (13 unsure, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-18 02:57 UTC (Sonnet; its 10 unsure to Opus, which answered 10; precision check 7/10, second sample 1/1; flagged (stayed in the Inbox): OpenSilver (Open-source reimplementation of Silverlight for C#/XAML; a client-side app framework, borderline, but not a web framework per se. Reject for consistency with Silverlight.); Microsoft Silverlight (Rich internet application plugin framework for client-side apps, not a framework for building web apps or HTTP services on the server side.); ASP.NET AJAX (Set of ASP.NET extensions (client-side AJAX library), not a standalone web framework; an extension of ASP.NET.))

- Accepted into their suggested tiers as (auto), no source names them (8): Eclipse Mojarra, Crypton, Fuse Services Framework, Nodal, Oracle Application Express, Ozone Widget Framework, WCF Data Services, Windows Communication Foundation.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-framework.md: 1.
- Left for you in the Inbox: 4 (4 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-23 04:32 UTC (Sonnet; its 2 unsure to Opus, which answered 2; precision check 9/10; flagged (stayed in the Inbox): Gorilla (Gorilla is a toolkit (gorilla/mux, websocket) for Go, not a framework by that bare name; bare 'Gorilla' mostly means the animal, so it is too ambiguous. Evidence lines are empty.))

- Accepted into their suggested tiers as (auto), no source names them (39): Neos Flow, Beego, Buffalo, Camping, Caveman2, Chi, CppCMS, Cuba, Elysia, FastEndpoints, Fresh, Fusebox, Giraffe, Grape, Hanami, Iris, Jester, Lapis, Lumen, Luminus, Nancy, Nitrogen, Oak, Ocsigen, Qwik, Qwik City, RedwoodJS, Revel, Roda, Scotty, ServiceStack, Slim, SolidJS, SolidStart, Suave, WebWork, Agoo, Rack::App, Rage.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-framework.md: 3.
- Left for you in the Inbox: 5 (5 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 05:22 UTC (Sonnet; its 0 unsure to Opus, which answered 0; precision check 1/1)

- Accepted into their suggested tiers as (auto), no source names them (1): Analog.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/web-framework.md: 4.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
