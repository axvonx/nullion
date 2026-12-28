# Scope: Name a documentation generator
id: documentation-generator · by: claude (draft: the owner may veto any line)

A program or project that builds documentation (an API reference, a documentation site, or a man or info page) from source code, its comments, or a documentation source tree, on any language or platform, current or historical. Counts whether it is a single tool or a toolchain, and whether it is general or built for one language.

## Sub-kinds
- source-comment API references: Doxygen, Javadoc, JSDoc, TypeDoc, rustdoc, godoc, pdoc, YARD, phpDocumentor, DocFX
- documentation-site builders: Sphinx, MkDocs, Docusaurus, mdBook, VitePress, Antora, Docsify
- man-page generators: help2man, pod2man, ronn, txt2man, DocBook XSL stylesheets
- info-manual builders: Texinfo's makeinfo
- API-spec renderers: Redoc, Widdershins (OpenAPI to Markdown)
- language-specific historical generators: ROBODoc, Epydoc, Natural Docs, RDoc, NDoc, Sandcastle
- C-library documentation: gtk-doc (GNOME), Doxygen's historical peers such as Kdoc
- Microsoft and .NET generators: DocFX, Sandcastle Help File Builder

## In
- Any language or platform: Java, Python, C, Ruby, Perl, PHP, Rust, Go and TypeScript generators all count alike.
- Historical generators that no longer ship but were used for real projects (ROBODoc, Epydoc, NDoc).
- Generators that read a documentation source tree (Sphinx, mdBook, Antora) or a machine-readable spec (Redoc).
- A generator by its program name or its project name when that is how people say it (Doxygen, Sphinx, Javadoc).
- VuePress (align 2026-12-14: Docs-focused site builder, like VitePress.)
- Jupyter Book (align 2026-12-14: Sphinx-based builder of documentation and books from notebooks.)
- Codedoc (align 2026-12-14: Named purpose is building technical documentation sites.)
- Docnado (align 2026-12-14: Documentation site builder from Markdown, by name and purpose.)
- Docpress (align 2026-12-14: Builds documentation sites from Markdown; docs is its purpose.)
- GrazeDocs (align 2026-12-14: Documentation generator by name and purpose.)
- Teedoc (align 2026-12-14: Documentation website generator by stated purpose.)
- Starlight (align 2026-12-14: Astro's documentation site framework; docs is its purpose.)
- Rspress (align 2026-12-14: Documentation site generator, comparable to VitePress.)
- Couscous (align 2026-12-14: Builds project documentation sites from Markdown files.)
- MarkBind (align 2026-12-14: Builds software project documentation sites from Markdown.)
- Orchid (align 2026-12-14: Documentation engine for building project docs sites.)
- GitBook: the original tool built books from Markdown. (owner, 2026-12-28)

## Out
- Formats and markup languages: reStructuredText, Markdown, AsciiDoc, Texinfo, DocBook, HTML, PDF.
- Converters that only change format: Pandoc, asciidoctor (rendering a single file), mandoc (a formatter).
- Doc-comment syntax and tags: @param, docstrings, `///`, Javadoc tags, JSDoc blocks.
- Hosts and sites: Read the Docs, GitHub Pages, ReadMe.io, docs.python.org.
- Generic static site generators: Hugo, Jekyll, Eleventy are out when they are general-purpose site builders with no documentation focus; a tool built to produce documentation sites or books from docs content stays in (MkDocs, VitePress, VuePress, Starlight, Jupyter Book).
- Changelog and release-note generators: git-cliff, conventional-changelog, release-drafter.
- Linters and checkers that only verify docs: pydocstyle, Vale, doctest, markdownlint.
- Config files, commands and flags: Doxyfile, conf.py, `sphinx-build`, `doxygen -g`, `javadoc -d`.
- Per-project generated sites and their names (the output of a generator, not the generator).
- Wiki engines: MediaWiki, DokuWiki, Confluence.

## Examples
- off-by-one: Doxygen, Javadoc, Sphinx, JSDoc, MkDocs
- npe: TypeDoc, rustdoc, pdoc, Docusaurus, help2man
- leak: Epydoc, Natural Docs, gtk-doc, Widdershins, mdBook
- race: ROBODoc, Antora, Docsify, ronn, pod2man
- heisenbug: DocBook XSL, txt2man, RDoc, phpDocumentor

## Rulings
- 2026-12-14 · VuePress is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Jupyter Book is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Codedoc is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Docnado is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Docpress is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · GrazeDocs is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Teedoc is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Starlight is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Rspress is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Couscous is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · MarkBind is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · Orchid is in · by: align (two Sonnet calls agreed) · owner may veto
- 2026-12-14 · the Out line on static-site-generator tests the property, not the label (GitHub #9; was: "Generic static site generators: Hugo, Jekyll, Eleventy are out unless a documentation generator is their named purpose (MkDocs and VitePress stay in).") · by: align (Sonnet, from the hybrids' rulings) · owner may veto
