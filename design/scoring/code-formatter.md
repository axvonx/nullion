# Scoring: code-formatter (Name a code formatter)

149 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (1%) | 1 | 0 |
| npe | 21 (14%) | 21 | 0 |
| leak | 7 (5%) | 7 | 0 |
| race | 24 (16%) | 23 | 0 |
| heisenbug | 96 (64%) | 97 | 0 |

Same tier as today: 148/149 (99%).

## Off-by-one (1)

Prettier 5.1 [0c 1682q 8f 52478s 0p]

## Null pointer exception (21)

Black 4.2 [245c 0q 31f 42229s 0p], clang-format 3.4 [0c 850q 0f 0s 0p], golines 2.7 [0c 0q 4f 0s 2p], Brittany 2.7 [0c 0q 1f 684s 0p], typstyle 2.7 [0c 0q 11f 916s 0p], GNU indent 2.6 [0c 11q 37f 0s 0p], rustfmt 2.6 [0c 22q 3f 7053s 56p], styler 2.5 [0c 0q 0f 0s 0p], Eclipse code formatter 2.5 [0c 0q 0f 0s 0p], autopep8 2.4 [0c 100q 30f 4655s 1p], google-java-format 2.4 [0c 30q 7f 6233s 0p], pyink 2.4 [0c 0q 0f 0s 0p], yew-fmt 2.4 [0c 0q 1f 29s 0p], astyle 2.3 [0c 59q 39f 0s 0p], bpfmt 2.2 [0c 0q 1f 0s 0p], yapf 2.1 [0c 28q 6f 13988s 6p], php-cs-fixer 2.1 [0c 95q 0f 0s 2p], sql-formatter 2.0 [0c 0q 3f 2897s 11p], gofmt 2.0* [0c 59q 0f 0s 91p], Biome 1.8 [0c 0q 10f 26245s 0p]^, oxfmt 0.0* [0c 0q 5f 23664s 44p]^

## Memory leak (7)

scalafmt 1.9 [0c 39q 2f 1495s 5p], uncrustify 1.8 [0c 142q 35f 3079s 1p], ktlint 1.8 [0c 43q 5f 6790s 2p], shfmt 1.6 [0c 0q 28f 9229s 3p], perltidy 1.5 [0c 43q 13f 0s 4p], sqlfluff 1.4 [0c 48q 4f 10037s 5p], js-beautify 1.0* [0c 96q 16f 0s 0p]

## Race condition (24)

gofumpt 1.8 [0c 0q 8f 4113s 7p], ktfmt 1.8 [0c 2q 3f 1355s 1p], csharpier 1.8 [0c 0q 3f 2370s 11p], jq 1.7 [0c 0q 0f 0s 31p], goimports 1.7 [0c 20q 4f 0s 4p], sqruff 1.6 [0c 0q 5f 1430s 0p], stylua 1.5 [0c 0q 19f 2359s 0p], dprint 1.4 [0c 0q 6f 4152s 8p], swift-format 1.4 [0c 1q 4f 2972s 0p], treefmt 1.4 [0c 0q 7f 1103s 6p], alejandra 1.4 [0c 0q 4f 1432s 0p], pg_format 1.3 [0c 0q 7f 1963s 0p], yamlfmt 1.3 [0c 0q 9f 1852s 3p], ormolu 1.3 [0c 0q 8f 1075s 0p], tombi 1.3 [0c 0q 10f 1229s 0p], elm-format 1.3 [0c 0q 3f 1335s 0p], verible 1.2 [0c 0q 4f 1982s 0p], taplo 1.1 [0c 0q 12f 2437s 2p], cmake-format 1.0 [0c 20q 4f 1076s 0p], rubyfmt 1.0 [0c 0q 3f 1237s 2p], nixfmt 1.0 [0c 0q 4f 1643s 2p], cljfmt 1.0 [0c 0q 3f 1231s 4p], stylish-haskell 0.8 [0c 0q 6f 1025s 0p], bibtex-tidy 0.6 [0c 0q 3f 1129s 0p]

## Heisenbug (96)

Spotless 1.9 [0c 0q 1f 0s 0p], darker 1.9 [0c 0q 1f 686s 0p], ghokin 1.8 [0c 0q 0f 0s 0p], htmlbeautifier 1.7 [0c 0q 0f 0s 0p], Laravel Pint 1.7 [0c 8q 0f 0s 0p], hindent 1.7 [0c 0q 3f 581s 0p], fantomas 1.6 [0c 6q 3f 839s 4p], gdformat 1.6 [0c 0q 0f 0s 0p], docformatter 1.6 [0c 0q 1f 601s 1p], buildifier 1.5 [0c 0q 0f 0s 2p], mdformat 1.5 [0c 0q 9f 831s 2p], sqlfmt 1.5 [0c 0q 3f 550s 1p], xmlformatter 1.5 [0c 0q 1f 3s 0p], palantir-java-format 1.5 [0c 0q 1f 939s 1p], nufmt 1.4 [0c 0q 3f 242s 0p], ufmt 1.4 [0c 0q 2f 110s 0p], dfmt 1.4 [0c 0q 0f 0s 0p], hackfmt 1.3 [0c 0q 0f 0s 0p], djlint 1.3 [0c 0q 2f 966s 5p], markdownfmt 1.3 [0c 0q 2f 0s 0p], crlfmt 1.3 [0c 0q 0f 0s 0p], ocamlformat 1.2 [0c 2q 4f 733s 5p], fnlfmt 1.2 [0c 0q 7f 0s 0p], blade-formatter 1.2 [0c 0q 2f 546s 0p], jsonnetfmt 1.2 [0c 0q 1f 0s 0p], erlfmt 1.2 [0c 0q 5f 468s 0p], rufo 1.2 [0c 0q 1f 938s 0p], ocp-indent 1.1 [0c 0q 3f 0s 0p], pretty-php 1.1 [0c 0q 2f 152s 1p], yamlfix 1.1 [0c 0q 7f 265s 0p], JuliaFormatter 1.1 [0c 0q 0f 0s 2p], efmt 1.1 [0c 0q 1f 79s 0p], odinfmt 1.1 [0c 0q 1f 0s 0p], zprint 1.1 [0c 0q 3f 625s 0p], luafmt 1.0 [0c 0q 0f 0s 1p], janet-format 1.0 [0c 0q 0f 0s 0p], Scalariform 1.0 [0c 0q 1f 521s 0p], fixjson 1.0 [0c 0q 2f 164s 0p], pasfmt 1.0 [0c 0q 1f 107s 0p], nginxfmt 1.0 [0c 0q 1f 2s 0p], mdsf 0.9 [0c 0q 1f 112s 0p], xmlformat 0.9 [0c 0q 8f 0s 0p], latexindent 0.9 [0c 0q 0f 0s 0p], easy-coding-standard 0.9 [0c 0q 0f 0s 0p], kulala-fmt 0.9 [0c 0q 1f 1s 0p], snakefmt 0.9 [0c 0q 2f 198s 0p], hurlfmt 0.9 [0c 0q 0f 0s 1p], mdslw 0.9 [0c 0q 1f 0s 0p], purs-tidy 0.8 [0c 0q 0f 0s 0p], sleek 0.8 [0c 0q 5f 279s 0p], cljstyle 0.8 [0c 0q 3f 318s 0p], twig-cs-fixer 0.8 [0c 0q 0f 0s 0p], rstfmt 0.8 [0c 0q 1f 83s 0p], gnatpp 0.8 [0c 0q 0f 0s 0p], cbfmt 0.8 [0c 0q 4f 188s 0p], lua-format 0.8 [0c 0q 3f 810s 2p], fish_indent 0.8 [0c 0q 0f 0s 0p], qmlformat 0.8 [0c 0q 0f 0s 0p], standard-clj 0.7 [0c 0q 0f 0s 0p], djangofmt 0.7 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
