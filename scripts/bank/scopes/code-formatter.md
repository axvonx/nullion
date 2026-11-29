# Scope: Name a code formatter
id: code-formatter · by: claude (draft: the owner may veto any line)

A program or project that rewrites source code's layout (indentation, spacing, line breaks, brace placement) to a consistent style, on any language, past or present: language-specific tools, configurable multi-language formatters, and the pretty-printers and beautifiers that do the same job. Formatters that only check style and report problems, and tools that reshape code for size or security, are not formatters.

## Sub-kinds
- Language-official formatters: gofmt, rustfmt, Black (Python), Perl's perltidy
- Configurable C-family formatters: clang-format, astyle, uncrustify, GNU indent
- Multi-language formatters: Prettier, dprint, Biome's formatter, Eclipse's code formatter
- JVM and other language formatters: google-java-format, ktlint, scalafmt, yapf, fantomas
- Data and query formatters: pgFormatter (pg_format), sqlfluff, jq's pretty-printing mode
- Build and config formatters: cmake-format, buildifier (Bazel), terraform's fmt subcommand as a program
- Functional-language formatters: ormolu, stylish-haskell, elm-format, ocamlformat, zprint
- Beautifiers: js-beautify, Fortran's fprettify

## In
- A formatter by its program name or project name when that is how people say it (Prettier, gofmt, clang-format).
- Any language or era: a formatter from the 1970s counts as much as one from this year, and a formatter for a niche language counts if its own project calls it one.
- Named formatting styles a formatter implements as a kind, such as Google Java style or the Linux kernel style, only when they are named as kinds in their own docs.

## Out
- Linters and checkers that only report: pylint, eslint without `--fix`, clang-tidy, shellcheck, golangci-lint.
- Linters with autofix: ESLint's `--fix` and RuboCop's autocorrect are linters; they do not count as formatters.
- Minifiers and obfuscators: terser, UglifyJS, javascript-obfuscator, gzip-style compressors.
- Syntax highlighters and renderers: Pygments, highlight.js, Chroma.
- Editor auto-indent, format-on-save and "reformat code" keys: a feature, not a named tool.
- Config files, flags and per-project settings: `.prettierrc`, `pyproject.toml [tool.black]`, `--style=LLVM`, `.clang-format`.
- Subcommands and single invocations: `gofmt -s`, `cargo fmt`, `go fmt`, `black --check`.
- API calls and library functions: `clang::format`, `format_source()`, `ast.unparse`.

## Examples
- off-by-one: prettier, black, gofmt, rustfmt, clang-format
- npe: astyle, uncrustify, indent, yapf, scalafmt
- leak: ocamlformat, fprettify, dprint, sqlfluff, elm-format
- race: perltidy, cmake-format, pg_format, buildifier, stylish-haskell
- heisenbug: fantomas, zprint, nixfmt, gdformat, ocp-indent
