# Scope: Name a markup language
id: markup-language · by: claude (draft: the owner may veto any line)
subtitle: Includes XML-based data vocabularies, not JSON, YAML, or templating languages

A markup language is a named notation for text that marks up structure, presentation or meaning with tags, delimiters or commands, for documents, web pages, wikis, typesetting, help files or vocabularies built on them. It covers current and historical languages, the standards families they belong to, and the dialects and vocabularies experts give their own names. Data formats, programming languages, templating languages and the tools that process markup are outside it, as are the specific tags and attributes a language defines.

## Sub-kinds
- document standards: SGML, XML, HTML, DocBook, DITA, TEI
- lightweight markup: Markdown, reStructuredText, AsciiDoc, Textile, Org-mode markup, Creole
- wiki markup: MediaWiki wikitext, Confluence wiki markup, DokuWiki syntax
- forum markup: BBCode, Wakka markup
- typesetting: LaTeX, TeX, ConTeXt, Lout, Typst, Scribe
- roff family: troff, nroff, groff macros, RUNOFF, Texinfo
- XML vocabularies: SVG, MathML, XAML, SMIL, MusicXML, RSS, Atom
- in-source documentation markup: POD (Perl), Doxygen markup

## In
- Any markup language, current or historical, that experts name as a language in a real codebase, its docs or a paper, including languages that are no longer in use (RUNOFF, Scribe).
- Dialects and standards that carry their own name (DocBook, DITA, Texinfo, AsciiDoc), each as its own answer.
- XML vocabularies with their own name (SVG, MathML, XAML), which are distinct answers from XML. This includes the domain vocabularies that hold structured data in XML (GraphML, KML, QuakeML, OpenDRIVE, GML): an XML vocabulary is a markup language (owner ruling, 2026-11-29).
- Math markup with its own name (MathML, AsciiMath). LaTeX math is LaTeX.

## Out
- Data serialization formats that are not markup: JSON, YAML, TOML, CSV, protobuf. (A data format written as an XML vocabulary is In.)
- Templating languages: Jinja, Handlebars, ERB, Mustache. They fill markup and are not markup languages.
- XML schema and transform languages: DTD, XSD, RELAX NG, XPath, XSLT.
- Page description languages: PostScript, PDF.
- Versions and flavours of a named language: HTML5, XHTML 1.0, CommonMark and GitHub Flavored Markdown count as their parent language (HTML, Markdown).
- Individual tags, elements and attributes (`<div>`, `<img>`, `class=`).
- Tools and renderers that process markup: Pandoc, Sphinx, Hugo, Jekyll.
- Syntax extensions inside programming languages, such as JSX.

## Examples
- off-by-one: HTML, Markdown, XML, LaTeX, SVG
- npe: BBCode, reStructuredText, AsciiDoc, troff, Textile
- leak: SGML, DocBook, Creole, Org-mode, MediaWiki markup
- race: ConTeXt, POD, Texinfo, MathML, DITA
- heisenbug: Scribe, RUNOFF, Lout, SMIL, TEI
