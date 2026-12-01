# Scope: Name a static site generator
id: static-site-generator · by: claude (draft: the owner may veto any line)

A named tool that turns source content (Markdown, reStructuredText, plain text or similar) and templates into a website of static HTML files at build time, with no per-request page rendering. Counts the generator by its program or project name, in any language or ecosystem it was written in, current or historical.

## Sub-kinds
- file-based generators: Jekyll, Hugo, Pelican, Nikola, Zola, Hexo, Middleman
- JavaScript and framework generators: Eleventy, Metalsmith, Gatsby, Astro, VuePress, Docusaurus
- documentation site generators: MkDocs, Sphinx's HTML builder, Antora
- language-based publishing systems: Pollen (Racket), Lektor (Python), Hakyll and Frog (Haskell), Octopress (Ruby)

## In
- Any generator that emits a complete static HTML site from content files and templates, including documentation-focused ones (MkDocs, Sphinx, Docusaurus).
- Generators named by their project name when that is how people say it (Hugo, Jekyll, Pollen).
- Historical and abandoned generators that met the definition.

## Out
- Hosts and deployment tools that only publish built files: GitHub Pages, Netlify, Vercel, rsync, netlify-cli.
- Dynamic CMSes and blog engines that render pages per request: WordPress, Drupal, Ghost in server mode, MediaWiki.
- Headless CMSes and content APIs: Contentful, Strapi, Sanity.
- Web servers that serve static files: nginx, Apache httpd, Caddy.
- Bundlers and app builders: webpack, Vite, Parcel, Create React App.
- Markdown and document converters: Pandoc, CommonMark, markdown-it, LaTeX.
- Per-language API documentation extractors: Doxygen, javadoc, rustdoc.
- Themes, plugins, templates and config files: Jekyll themes, _config.yml, Hugo archetypes.
- Website builders sold as services: Squarespace, Wix.
- Server-rendered modes of app frameworks, such as Next.js with server rendering.

## Examples
- off-by-one: Jekyll, Hugo, Pelican, Hexo, Eleventy
- npe: Gatsby, Middleman, Zola, MkDocs, Astro
- leak: Nikola, Docusaurus, Sphinx, Antora, VuePress
- race: Metalsmith, Octopress, Hakyll, Frog
- heisenbug: Lektor, Pollen
