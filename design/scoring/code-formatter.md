# Scoring: code-formatter (Name a code formatter)

149 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families).

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 21 (14%) | 21 | 0 |
| leak | 7 (5%) | 7 | 0 |
| race | 23 (15%) | 23 | 0 |
| heisenbug | 97 (65%) | 97 | 0 |

Same tier as today: 149/149 (100%).

## Off-by-one (1)

Prettier 5.1 [0c 1682q 8f 52478s]

## Null pointer exception (21)

Black 4.2 [245c 0q 31f 42229s], clang-format 3.4 [0c 850q 0f 0s], golines 2.7 [0c 0q 4f 0s], Brittany 2.7 [0c 0q 1f 684s], typstyle 2.7 [0c 0q 11f 916s], GNU indent 2.6 [0c 11q 37f 0s], rustfmt 2.6 [0c 22q 3f 7053s], styler 2.5 [0c 0q 0f 0s], Eclipse code formatter 2.5 [0c 0q 0f 0s], autopep8 2.4 [0c 100q 30f 4655s], google-java-format 2.4 [0c 30q 7f 6233s], pyink 2.4 [0c 0q 0f 0s], yew-fmt 2.4 [0c 0q 1f 29s], astyle 2.3 [0c 59q 39f 0s], bpfmt 2.2 [0c 0q 1f 0s], yapf 2.1 [0c 28q 6f 13988s], php-cs-fixer 2.1 [0c 95q 0f 0s], sql-formatter 2.0 [0c 0q 3f 2897s], gofmt 2.0* [0c 59q 0f 0s], Biome 1.8 [0c 0q 10f 26245s]^, oxfmt 0.0* [0c 0q 5f 23664s]^

## Memory leak (7)

scalafmt 1.9 [0c 39q 2f 1495s], uncrustify 1.8 [0c 142q 35f 3079s], ktlint 1.8 [0c 43q 5f 6790s], shfmt 1.6 [0c 0q 28f 9229s], perltidy 1.5 [0c 43q 13f 0s], sqlfluff 1.4 [0c 48q 4f 10037s], js-beautify 1.0* [0c 96q 16f 0s]

## Race condition (23)

gofumpt 1.8 [0c 0q 8f 4113s], ktfmt 1.8 [0c 2q 3f 1355s], csharpier 1.8 [0c 0q 3f 2370s], goimports 1.7 [0c 20q 4f 0s], sqruff 1.6 [0c 0q 5f 1430s], stylua 1.5 [0c 0q 19f 2359s], dprint 1.4 [0c 0q 6f 4152s], swift-format 1.4 [0c 1q 4f 2972s], treefmt 1.4 [0c 0q 7f 1103s], alejandra 1.4 [0c 0q 4f 1432s], pg_format 1.3 [0c 0q 7f 1963s], yamlfmt 1.3 [0c 0q 9f 1852s], ormolu 1.3 [0c 0q 8f 1075s], tombi 1.3 [0c 0q 10f 1229s], elm-format 1.3 [0c 0q 3f 1335s], verible 1.2 [0c 0q 4f 1982s], taplo 1.1 [0c 0q 12f 2437s], cmake-format 1.0 [0c 20q 4f 1076s], rubyfmt 1.0 [0c 0q 3f 1237s], nixfmt 1.0 [0c 0q 4f 1643s], cljfmt 1.0 [0c 0q 3f 1231s], stylish-haskell 0.8 [0c 0q 6f 1025s], bibtex-tidy 0.6 [0c 0q 3f 1129s]

## Heisenbug (97)

Spotless 1.9 [0c 0q 1f 0s], darker 1.9 [0c 0q 1f 686s], ghokin 1.8 [0c 0q 0f 0s], htmlbeautifier 1.7 [0c 0q 0f 0s], jq 1.7 [0c 0q 0f 0s], Laravel Pint 1.7 [0c 8q 0f 0s], hindent 1.7 [0c 0q 3f 581s], fantomas 1.6 [0c 6q 3f 839s], gdformat 1.6 [0c 0q 0f 0s], docformatter 1.6 [0c 0q 1f 601s], buildifier 1.5 [0c 0q 0f 0s], mdformat 1.5 [0c 0q 9f 831s], sqlfmt 1.5 [0c 0q 3f 550s], xmlformatter 1.5 [0c 0q 1f 3s], palantir-java-format 1.5 [0c 0q 1f 939s], nufmt 1.4 [0c 0q 3f 242s], ufmt 1.4 [0c 0q 2f 110s], dfmt 1.4 [0c 0q 0f 0s], hackfmt 1.3 [0c 0q 0f 0s], djlint 1.3 [0c 0q 2f 966s], markdownfmt 1.3 [0c 0q 2f 0s], crlfmt 1.3 [0c 0q 0f 0s], ocamlformat 1.2 [0c 2q 4f 733s], fnlfmt 1.2 [0c 0q 7f 0s], blade-formatter 1.2 [0c 0q 2f 546s], jsonnetfmt 1.2 [0c 0q 1f 0s], erlfmt 1.2 [0c 0q 5f 468s], rufo 1.2 [0c 0q 1f 938s], ocp-indent 1.1 [0c 0q 3f 0s], pretty-php 1.1 [0c 0q 2f 152s], yamlfix 1.1 [0c 0q 7f 265s], JuliaFormatter 1.1 [0c 0q 0f 0s], efmt 1.1 [0c 0q 1f 79s], odinfmt 1.1 [0c 0q 1f 0s], zprint 1.1 [0c 0q 3f 625s], luafmt 1.0 [0c 0q 0f 0s], janet-format 1.0 [0c 0q 0f 0s], Scalariform 1.0 [0c 0q 1f 521s], fixjson 1.0 [0c 0q 2f 164s], pasfmt 1.0 [0c 0q 1f 107s], nginxfmt 1.0 [0c 0q 1f 2s], mdsf 0.9 [0c 0q 1f 112s], xmlformat 0.9 [0c 0q 8f 0s], latexindent 0.9 [0c 0q 0f 0s], easy-coding-standard 0.9 [0c 0q 0f 0s], kulala-fmt 0.9 [0c 0q 1f 1s], snakefmt 0.9 [0c 0q 2f 198s], hurlfmt 0.9 [0c 0q 0f 0s], mdslw 0.9 [0c 0q 1f 0s], purs-tidy 0.8 [0c 0q 0f 0s], sleek 0.8 [0c 0q 5f 279s], cljstyle 0.8 [0c 0q 3f 318s], twig-cs-fixer 0.8 [0c 0q 0f 0s], rstfmt 0.8 [0c 0q 1f 83s], gnatpp 0.8 [0c 0q 0f 0s], cbfmt 0.8 [0c 0q 4f 188s], lua-format 0.8 [0c 0q 3f 810s], fish_indent 0.8 [0c 0q 0f 0s], qmlformat 0.8 [0c 0q 0f 0s], standard-clj 0.7 [0c 0q 0f 0s] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars]
