# Scoring: template-engine (Name a template engine)

164 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 26 (16%) | 26 | 0 |
| leak | 27 (16%) | 27 | 0 |
| race | 16 (10%) | 16 | 0 |
| heisenbug | 94 (57%) | 94 | 0 |

Same tier as today: 164/164 (100%).

## Off-by-one (1)

Mustache 5.0* [919c 1955q 4f 513s 2p]

## Null pointer exception (26)

Django templates 4.0* [0c 313021q 0f 327s 35p], Jinja 3.6 [2695c 9660q 1f 0s 107p], Handlebars 3.5 [0c 7690q 1f 0s 213p], eRuby 3.2 [165c 73q 2f 0s 4p], EJS 3.0 [132c 55q 0f 0s 29p], Go templates 2.8 [0c 827q 1f 79s 55p], Thymeleaf 2.7 [254c 9288q 2f 0s 18p], Razor 2.7 [0c 0q 0f 0s 0p], Blade 2.7 [0c 7390q 0f 0s 0p], Pug 2.7 [0c 0q 3f 0s 0p], Smarty 2.6 [195c 0q 0f 0s 0p], Liquid 2.5 [0c 54q 0f 0s 18p], Lustache 2.5 [0c 0q 1f 0s 1p], Underscore.js templates 2.5 [0c 0q 0f 0s 1p], Ructe 2.4 [0c 0q 0f 0s 0p], eco 2.4 [0c 0q 0f 0s 0p], Velocity 2.4 [201c 318q 11f 415s 0p], Twig 2.4 [267c 14q 0f 0s 0p], Dust 2.3 [0c 441q 0f 0s 0p], Rinja 2.2 [0c 0q 0f 0s 0p], Edge 2.1 [0c 0q 0f 0s 0p], Amber 2.1 [0c 0q 0f 0s 0p], Hamlit 2.1 [0c 2q 0f 0s 0p], Haml 2.0 [178c 3536q 0f 0s 29p], Jtwig 2.0 [0c 26q 0f 0s 0p], Inja 2.0 [0c 0q 13f 2003s 0p]

## Memory leak (27)

FreeMarker 2.0 [209c 3089q 10f 0s 2p], Template Toolkit 2.0 [39c 268q 0f 0s 1p], Nunjucks 1.9 [0c 516q 0f 0s 12p], Hogan 1.6 [0c 138q 0f 0s 0p], NVelocity 1.6 [0c 99q 0f 0s 0p], Rythm 1.5 [0c 61q 0f 0s 0p], Closure Templates 1.5 [0c 75q 0f 0s 1p], StringTemplate 1.4 [0c 264q 10f 0s 0p], Text::Template 1.3 [0c 43q 0f 0s 0p], doT 1.3 [0c 46q 0f 0s 0p], DotLiquid 1.3 [0c 124q 0f 0s 0p], Scalate 1.2 [0c 72q 0f 0s 1p], marko 1.1 [0c 64q 2f 0s 0p], Facelets 1.1 [0c 1816q 0f 0s 0p], JsRender 1.1 [0c 472q 1f 2662s 5p], Enlive 1.1 [0c 89q 0f 0s 0p], Scriban 1.1 [0c 31q 0f 0s 3p], Genshi 1.1 [0c 77q 2f 0s 3p], Spark View Engine 1.1 [0c 218q 0f 0s 0p], templ 1.0* [0c 0q 5f 10635s 0p], Jade4j 1.0 [0c 53q 0f 0s 0p], PHP Text Template 0.9 [0c 0q 5f 7418s 0p], PHPTAL 0.8 [0c 38q 0f 0s 0p], TinyButStrong 0.8 [0c 162q 0f 0s 0p], Emblem.js 0.7 [0c 61q 0f 0s 0p], Heist 0.4 [0c 47q 0f 0s 0p], Dwoo 0.4 [0c 32q 1f 0s 0p]

## Race condition (16)

Jakarta Server Pages 1.9 [1770c 0q 5f 0s 1p], ctemplate 1.6 [0c 3q 24f 370s 0p], swig 1.6 [0c 0q 53f 0s 0p], RazorLight 1.3 [0c 20q 0f 0s 0p], Erubis 1.1 [0c 25q 0f 0s 1p], Pystache 1.1 [0c 13q 2f 0s 0p], Latte 1.1 [0c 18q 3f 0s 0p], MiniJinja 1.0 [0c 0q 2f 2836s 15p], Jinjava 1.0 [0c 13q 0f 0s 0p], Jamon 0.9 [0c 25q 0f 0s 0p], Askama 0.9 [0c 0q 0f 0s 23p], Quicktemplate 0.9 [0c 0q 1f 3325s 0p], xtemplate 0.9 [0c 20q 1f 90s 0p], Embperl 0.8 [0c 15q 0f 0s 3p], NHaml 0.8 [0c 24q 0f 0s 0p], Selmer 0.0* [0c 12q 0f 0s 0p]

## Heisenbug (94)

Template Attribute Language 1.9 [50c 0q 0f 0s 0p], Pebble 1.8 [0c 0q 0f 0s 0p], Jet 1.7 [0c 0q 0f 0s 0p], Djula 1.7 [0c 0q 0f 0s 2p], EEx 1.6 [0c 0q 0f 0s 1p], mstch 1.6 [0c 0q 8f 600s 0p], GoRazor 1.6 [0c 0q 0f 0s 0p], JStachio 1.6 [0c 0q 0f 0s 1p], Leaf 1.6 [0c 0q 0f 0s 0p], ErlyDTL 1.5 [0c 4q 0f 0s 0p], Stencil 1.5 [0c 0q 2f 0s 0p], Slim 1.5 [0c 0q 0f 0s 0p], Tornado templates 1.5 [0c 0q 0f 0s 0p], hmpl 1.4 [0c 0q 0f 0s 0p], Eta 1.4 [0c 0q 0f 0s 0p], Ace 1.4 [0c 0q 0f 0s 0p], Groovy templates 1.4 [0c 0q 1f 0s 0p], HTML::Mason 1.4 [0c 0q 3f 0s 3p], Mako 1.4 [139c 0q 0f 0s 0p], Qute 1.4 [0c 0q 1f 0s 0p], Soy 1.3 [0c 0q 0f 0s 0p], Nustache 1.3 [0c 6q 0f 0s 0p], HTML::Template 1.3 [0c 0q 1f 0s 0p], Kid 1.3 [0c 0q 0f 0s 0p], Whisker 1.3 [0c 0q 1f 0s 0p], Antlers 1.2 [0c 0q 0f 0s 0p], bbmustache 1.2 [0c 0q 0f 0s 0p], CTPP 1.2 [0c 0q 0f 0s 1p], Beard 1.1 [0c 0q 3f 0s 0p], etlua 1.1 [0c 0q 0f 0s 2p], Text::Xslate 1.1 [0c 4q 0f 0s 0p], Hero 1.1 [0c 0q 1f 0s 0p], Tenjin 1.1 [0c 0q 0f 0s 0p], Fluid 1.1 [0c 0q 3f 0s 0p], Barber 1.1 [0c 0q 0f 0s 0p], art-template 1.1 [0c 0q 0f 0s 0p], JTE 1.1 [0c 0q 1f 0s 1p], Erubi 1.0 [0c 0q 0f 0s 0p], Plates 1.0 [0c 8q 0f 0s 0p], Stubble 1.0 [0c 0q 2f 0s 0p], Trimou 1.0 [0c 0q 0f 0s 0p], Plush 1.0 [0c 0q 0f 0s 0p], Tera 1.0* [0c 0q 1f 0s 0p], HEEx 1.0* [0c 1q 0f 0s 15p], XSP 1.0 [0c 0q 0f 0s 0p], Markaby 1.0 [0c 5q 0f 0s 1p], Consolidate.js 0.9 [0c 0q 0f 0s 0p], upon 0.9 [0c 0q 0f 0s 0p], Chunk Templates 0.9 [0c 7q 0f 0s 0p], Plim 0.9 [0c 0q 0f 0s 0p], Beetl 0.9 [0c 0q 0f 0s 0p], Fenom 0.8 [0c 0q 0f 0s 0p], Ginger 0.8 [0c 0q 2f 0s 0p], Volt 0.8 [0c 0q 0f 0s 0p], rust-mustache 0.8 [0c 0q 2f 226s 0p], Horrorshow 0.8 [0c 0q 0f 0s 0p], Petal 0.8 [0c 0q 2f 0s 0p], Chameleon 0.8 [0c 0q 4f 0s 0p], Maud 0.7 [0c 0q 0f 0s 0p], Twirl 0.7 [0c 0q 1f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
