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

## Out
- Formats and markup languages: reStructuredText, Markdown, AsciiDoc, Texinfo, DocBook, HTML, PDF.
- Converters that only change format: Pandoc, asciidoctor (rendering a single file), mandoc (a formatter).
- Doc-comment syntax and tags: @param, docstrings, `///`, Javadoc tags, JSDoc blocks.
- Hosts and sites: Read the Docs, GitHub Pages, GitBook, ReadMe.io, docs.python.org.
- Generic static site generators: Hugo, Jekyll, Eleventy are out unless a documentation generator is their named purpose (MkDocs and VitePress stay in).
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
- heisenbug: Texinfo's makeinfo, DocBook XSL, txt2man, RDoc, phpDocumentor
