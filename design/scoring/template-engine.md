# Scoring: template-engine (Name a template engine)

68 answers (Bit Flip and Works on my machine left out); 5 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 19 (28%) | 19 | 0 |
| leak | 10 (15%) | 10 | 0 |
| race | 13 (19%) | 12 | 0 |
| heisenbug | 25 (37%) | 26 | 0 |

Same tier as today: 67/68 (99%).

## Off-by-one (1)

Mustache 5.0* [919c 1955q 1f 0s 2p]

## Null pointer exception (19)

Django templates 4.0* [0c 19632q 0f 327s 35p], Jinja 3.6 [2695c 9660q 0f 0s 107p], Handlebars 3.5 [0c 7690q 1f 0s 213p], eRuby 3.2 [165c 73q 2f 0s 4p], EJS 3.0 [132c 55q 0f 0s 29p], Go templates 2.8 [0c 827q 1f 79s 55p], Thymeleaf 2.7 [254c 9288q 2f 0s 18p], Razor 2.7 [0c 0q 0f 0s 0p], Blade 2.7 [0c 0q 0f 0s 0p], Pug 2.7 [0c 0q 0f 0s 0p], Smarty 2.6 [195c 0q 0f 0s 0p], Liquid 2.5 [0c 54q 0f 0s 18p], Lustache 2.5 [0c 0q 1f 0s 1p], eco 2.4 [0c 0q 0f 0s 0p], Velocity 2.4 [201c 74q 11f 415s 0p], Twig 2.4 [267c 0q 0f 0s 0p], Dust 2.3 [0c 441q 0f 0s 0p], Haml 2.0 [178c 3536q 0f 0s 29p], Inja 2.0 [0c 0q 13f 2003s 0p]

## Memory leak (10)

FreeMarker 2.0 [209c 3089q 10f 0s 2p], Template Toolkit 2.0 [39c 268q 0f 0s 1p], Nunjucks 1.9 [0c 516q 0f 0s 12p], Hogan 1.6 [0c 138q 0f 0s 0p], Closure Templates 1.5 [0c 75q 0f 0s 1p], StringTemplate 1.4 [0c 264q 10f 0s 0p], Text::Template 1.3 [0c 43q 0f 0s 0p], marko 1.1 [0c 64q 2f 0s 0p], Genshi 1.1 [0c 77q 2f 0s 3p], Emblem.js 0.7 [0c 61q 0f 0s 0p]

## Race condition (13)

Jakarta Server Pages 1.9 [1770c 0q 5f 0s 1p], ctemplate 1.6 [0c 3q 24f 370s 0p], swig 1.6 [0c 0q 53f 0s 0p], Erubis 1.1 [0c 25q 0f 0s 1p], Pystache 1.1 [0c 13q 2f 0s 0p], Latte 1.1 [0c 18q 3f 0s 0p], MiniJinja 1.0 [0c 0q 2f 2836s 15p], Jinjava 1.0 [0c 13q 0f 0s 0p], Askama 0.9 [0c 0q 0f 0s 23p], Quicktemplate 0.9 [0c 0q 1f 3325s 0p], xtemplate 0.9 [0c 20q 1f 90s 0p], Embperl 0.8 [0c 15q 0f 0s 3p], Selmer 0.0* [0c 12q 0f 0s 0p]

## Heisenbug (25)

Template Attribute Language 1.9 [50c 0q 0f 0s 0p], Pebble 1.8 [0c 0q 0f 0s 0p], Jet 1.7 [0c 0q 0f 0s 0p], EEx 1.6 [0c 0q 0f 0s 1p], Slim 1.5 [0c 0q 0f 0s 0p], hmpl 1.4 [0c 0q 0f 0s 0p], Eta 1.4 [0c 0q 0f 0s 0p], Groovy templates 1.4 [0c 0q 1f 0s 0p], Mako 1.4 [139c 0q 0f 0s 0p], HTML::Template 1.3 [0c 0q 1f 0s 0p], doT 1.3 [0c 0q 0f 0s 0p], etlua 1.1 [0c 0q 0f 0s 2p], Tenjin 1.1 [0c 0q 0f 0s 0p], JTE 1.1 [0c 0q 1f 0s 1p], Erubi 1.0 [0c 0q 0f 0s 0p], Plates 1.0 [0c 8q 0f 0s 0p], Plush 1.0 [0c 0q 0f 0s 0p], Tera 1.0* [0c 0q 1f 0s 0p], Chameleon 0.8 [0c 0q 4f 0s 0p], Twirl 0.7 [0c 0q 1f 0s 0p], Pongo2 0.7 [0c 5q 0f 0s 0p], Cheetah 0.7 [0c 0q 0f 0s 1p], Grantlee 0.6 [0c 0q 0f 0s 0p], Open Power Template 0.5 [0c 0q 0f 0s 0p], Squirrelly 0.0* [0c 0q 0f 0s 16p]

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
