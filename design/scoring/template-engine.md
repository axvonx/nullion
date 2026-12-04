# Scoring: template-engine (Name a template engine)

68 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 19 (28%) | 19 | 0 |
| leak | 10 (15%) | 10 | 0 |
| race | 12 (18%) | 12 | 0 |
| heisenbug | 26 (38%) | 26 | 0 |

Same tier as today: 68/68 (100%).

## Off-by-one (1)

Mustache 5.0* [919c 1955q 1f 0s]

## Null pointer exception (19)

Django templates 4.0* [0c 19632q 0f 327s], Jinja 3.6 [2695c 9660q 0f 0s], Handlebars 3.5 [0c 7690q 1f 0s], ERuby 3.2 [165c 73q 2f 0s], EJS 3.0 [132c 55q 0f 0s], Go templates 2.8 [0c 827q 1f 79s], Thymeleaf 2.7 [254c 9288q 2f 0s], Razor 2.7 [0c 0q 0f 0s], Blade 2.7 [0c 0q 0f 0s], Pug 2.7 [0c 0q 0f 0s], Smarty 2.6 [195c 0q 0f 0s], Liquid 2.5 [0c 54q 0f 0s], Lustache 2.5 [0c 0q 1f 0s], eco 2.4 [0c 0q 0f 0s], Velocity 2.4 [201c 74q 11f 415s], Twig 2.4 [267c 0q 0f 0s], Dust 2.3 [0c 441q 0f 0s], Haml 2.0 [178c 3536q 0f 0s], Inja 2.0 [0c 0q 13f 2003s]

## Memory leak (10)

FreeMarker 2.0 [209c 3089q 10f 0s], Template Toolkit 2.0 [39c 268q 0f 0s], Nunjucks 1.9 [0c 516q 0f 0s], Hogan 1.6 [0c 138q 0f 0s], Closure Templates 1.5 [0c 75q 0f 0s], StringTemplate 1.4 [0c 264q 10f 0s], Text::Template 1.3 [0c 43q 0f 0s], marko 1.1 [0c 64q 2f 0s], Genshi 1.1 [0c 77q 2f 0s], Emblem.js 0.7 [0c 61q 0f 0s]

## Race condition (12)

Jakarta Server Pages 1.9 [1770c 0q 5f 0s], ctemplate 1.6 [0c 3q 24f 370s], swig 1.6 [0c 0q 53f 0s], Erubis 1.1 [0c 25q 0f 0s], Pystache 1.1 [0c 13q 2f 0s], Latte 1.1 [0c 18q 3f 0s], MiniJinja 1.0 [0c 0q 2f 2836s], Jinjava 1.0 [0c 13q 0f 0s], Quicktemplate 0.9 [0c 0q 1f 3325s], xtemplate 0.9 [0c 20q 1f 90s], Embperl 0.8 [0c 15q 0f 0s], Selmer 0.0* [0c 12q 0f 0s]

## Heisenbug (26)

Template Attribute Language 1.9 [50c 0q 0f 0s], Pebble 1.8 [0c 0q 0f 0s], Jet 1.7 [0c 0q 0f 0s], EEx 1.6 [0c 0q 0f 0s], Slim 1.5 [0c 0q 0f 0s], hmpl 1.4 [0c 0q 0f 0s], Eta 1.4 [0c 0q 0f 0s], Groovy templates 1.4 [0c 0q 1f 0s], Mako 1.4 [139c 0q 0f 0s], HTML::Template 1.3 [0c 0q 1f 0s], doT 1.3 [0c 0q 0f 0s], etlua 1.1 [0c 0q 0f 0s], Tenjin 1.1 [0c 0q 0f 0s], JTE 1.1 [0c 0q 1f 0s], Erubi 1.0 [0c 0q 0f 0s], Plates 1.0 [0c 8q 0f 0s], Plush 1.0 [0c 0q 0f 0s], Tera 1.0* [0c 0q 1f 0s], Askama 0.9 [0c 0q 0f 0s], Chameleon 0.8 [0c 0q 4f 0s], Twirl 0.7 [0c 0q 1f 0s], Pongo2 0.7 [0c 5q 0f 0s], Cheetah 0.7 [0c 0q 0f 0s], Grantlee 0.6 [0c 0q 0f 0s], Open Power Template 0.5 [0c 0q 0f 0s], Squirrelly 0.0* [0c 0q 0f 0s]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
