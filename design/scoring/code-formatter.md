# Scoring: code-formatter (Name a code formatter)

281 answers (Bit Flip and Works on my machine left out); 19 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 1 (0%) | 1 | 0 |
| npe | 27 (10%) | 27 | 0 |
| leak | 10 (4%) | 10 | 0 |
| race | 31 (11%) | 31 | 0 |
| heisenbug | 212 (75%) | 212 | 0 |

Same tier as today: 281/281 (100%).

## Off-by-one (1)

Prettier 5.1 [0c 1682q 8f 52478s 0p]

## Null pointer exception (27)

Black 4.2 [245c 0q 31f 42229s 0p], clang-format 3.4 [0c 850q 0f 0s 0p], golines 2.7 [0c 0q 4f 0s 2p], Brittany 2.7 [0c 0q 1f 684s 0p], typstyle 2.7 [0c 0q 11f 916s 0p], GNU indent 2.6 [0c 11q 37f 0s 0p], rustfmt 2.6 [0c 22q 3f 7053s 56p], styler 2.5 [0c 0q 0f 0s 0p], Eclipse code formatter 2.5 [0c 0q 0f 0s 0p], terraform fmt 2.4 [0c 0q 0f 0s 1p], isort 2.4 [0c 66q 3f 6964s 17p], autopep8 2.4 [0c 100q 30f 4655s 1p], google-java-format 2.4 [0c 30q 7f 6233s 0p], pyink 2.4 [0c 0q 0f 0s 0p], yew-fmt 2.4 [0c 0q 1f 29s 0p], astyle 2.3 [0c 59q 39f 0s 0p], bpfmt 2.2 [0c 0q 1f 0s 0p], HTML Tidy 2.2 [0c 167q 49f 0s 4p], deno fmt 2.2 [0c 4q 0f 0s 6p], yapf 2.1 [0c 28q 6f 13988s 6p], php-cs-fixer 2.1 [0c 95q 0f 0s 2p], sql-formatter 2.0 [0c 0q 3f 2897s 11p], dart format 2.0 [0c 0q 0f 0s 0p], gofmt 2.0* [0c 59q 0f 0s 91p], buf 2.0* [0c 0q 0f 0s 0p], Biome 1.8 [0c 0q 10f 26245s 0p]^, oxfmt 0.0* [0c 0q 5f 23664s 44p]^

## Memory leak (10)

scalafmt 1.9 [0c 39q 2f 1495s 5p], uncrustify 1.8 [0c 142q 35f 3079s 1p], ktlint 1.8 [0c 43q 5f 6790s 2p], shfmt 1.6 [0c 0q 28f 9229s 3p], perltidy 1.5 [0c 43q 13f 0s 4p], xmllint 1.5 [0c 394q 0f 0s 5p], sqlfluff 1.4 [0c 48q 4f 10037s 5p], js-beautify 1.0* [0c 96q 16f 0s 0p], Rome 1.0* [0c 141q 5f 0s 0p], usort 0.6 [0c 409q 2f 0s 0p]

## Race condition (31)

Ruff 1.9 [0c 0q 0f 0s 20p], gofumpt 1.8 [0c 0q 8f 4113s 7p], CodeMaid 1.8 [0c 14q 1f 1984s 0p], ktfmt 1.8 [0c 2q 3f 1355s 1p], csharpier 1.8 [0c 0q 3f 2370s 11p], jq 1.7 [0c 0q 0f 0s 31p], goimports 1.7 [0c 20q 4f 0s 4p], gdformat 1.6 [0c 0q 4f 1651s 0p], sqruff 1.6 [0c 0q 5f 1430s 0p], stylua 1.5 [0c 0q 19f 2359s 0p], Atom Beautify 1.5 [0c 24q 0f 0s 0p], dprint 1.4 [0c 0q 6f 4152s 8p], swift-format 1.4 [0c 1q 4f 2972s 0p], treefmt 1.4 [0c 0q 7f 1103s 6p], alejandra 1.4 [0c 0q 4f 1432s 0p], pg_format 1.3 [0c 0q 7f 1963s 0p], yamlfmt 1.3 [0c 0q 9f 1852s 3p], ormolu 1.3 [0c 0q 8f 1075s 0p], tombi 1.3 [0c 0q 10f 1229s 0p], elm-format 1.3 [0c 0q 3f 1335s 0p], verible 1.2 [0c 0q 4f 1982s 0p], taplo 1.1 [0c 0q 12f 2437s 2p], CSSTidy 1.1 [0c 18q 6f 0s 0p], cmake-format 1.0 [0c 20q 5f 1076s 0p], rubyfmt 1.0 [0c 0q 3f 1237s 2p], nixfmt 1.0 [0c 0q 4f 1643s 2p], cljfmt 1.0 [0c 0q 3f 1231s 4p], stylish-haskell 0.8 [0c 0q 6f 1025s 0p], Mago 0.7 [0c 0q 4f 3617s 0p], bibtex-tidy 0.6 [0c 0q 3f 1129s 0p], SuperHTML 0.3 [0c 0q 10f 1418s 2p]

## Heisenbug (212)

MBeautifier 2.0 [0c 0q 0f 0s 0p], prettier-java 2.0 [0c 0q 0f 0s 0p], Spotless 1.9 [0c 0q 1f 0s 0p], darker 1.9 [0c 0q 1f 686s 0p], iStyle 1.8 [0c 0q 1f 186s 0p], dockfmt 1.8 [0c 0q 2f 443s 0p], ghokin 1.8 [0c 0q 0f 0s 0p], htmlbeautifier 1.7 [0c 0q 0f 0s 0p], Laravel Pint 1.7 [0c 8q 4f 0s 0p], hindent 1.7 [0c 0q 3f 581s 0p], BSD indent 1.7 [0c 0q 0f 0s 0p], fantomas 1.6 [0c 6q 3f 839s 4p], phpcbf 1.6 [0c 0q 0f 0s 2p], docformatter 1.6 [0c 0q 1f 601s 1p], phptidy 1.6 [0c 0q 7f 0s 0p], jsonpp 1.6 [0c 0q 2f 0s 1p], buildifier 1.5 [0c 0q 0f 0s 2p], dartfmt 1.5 [0c 8q 0f 0s 0p], mdformat 1.5 [0c 0q 9f 831s 2p], SPAG 1.5 [0c 0q 0f 0s 0p], phpCB 1.5 [0c 0q 0f 0s 0p], formatter-maven-plugin 1.5 [0c 0q 0f 0s 0p], refmt 1.5 [0c 0q 1f 25s 0p], sqlfmt 1.5 [0c 0q 3f 550s 1p], xmlformatter 1.5 [0c 0q 1f 3s 0p], palantir-java-format 1.5 [0c 0q 1f 939s 1p], nufmt 1.4 [0c 0q 3f 242s 0p], OpenTofu fmt 1.4 [0c 0q 0f 0s 2p], CSScomb 1.4 [0c 9q 0f 0s 1p], ruby-beautify 1.4 [0c 0q 1f 0s 0p], ufmt 1.4 [0c 0q 2f 110s 0p], dfmt 1.4 [0c 0q 0f 0s 0p], hackfmt 1.3 [0c 0q 0f 0s 0p], SQL Prompt 1.3 [0c 0q 0f 0s 0p], djlint 1.3 [0c 0q 2f 966s 5p], markdownfmt 1.3 [0c 0q 2f 0s 0p], Smart Indenter 1.3 [0c 0q 0f 0s 0p], conform.nvim 1.3 [0c 0q 0f 0s 1p], phpfmt 1.3 [0c 0q 0f 0s 0p], NArrange 1.3 [0c 0q 1f 0s 0p], crlfmt 1.3 [0c 0q 0f 0s 0p], formatR 1.2 [0c 7q 12f 260s 0p], ocamlformat 1.2 [0c 2q 4f 733s 5p], phpStylist 1.2 [0c 0q 1f 0s 0p], Polystyle 1.2 [0c 0q 0f 0s 0p], sqlformat 1.2 [0c 0q 0f 0s 0p], purty 1.2 [0c 0q 0f 0s 0p], fnlfmt 1.2 [0c 0q 7f 0s 0p], Floskell 1.2 [0c 0q 2f 184s 0p], blade-formatter 1.2 [0c 0q 2f 546s 0p], jsonnetfmt 1.2 [0c 0q 1f 0s 0p], reorder-python-imports 1.2 [0c 0q 1f 0s 1p], erlfmt 1.2 [0c 0q 5f 468s 0p], prettier-plugin-java 1.2 [0c 0q 1f 0s 0p], rufo 1.2 [0c 0q 1f 938s 0p], brunette 1.2 [0c 0q 0f 0s 0p], add-trailing-comma 1.1 [0c 0q 0f 0s 0p], ocp-indent 1.1 [0c 0q 3f 0s 0p], format-all 1.1 [0c 0q 0f 0s 0p], Unibeautify 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
