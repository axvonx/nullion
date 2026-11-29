# Scope: Name a template engine
id: template-engine · by: claude (draft: the owner may veto any line)

A program or library that fills placeholders in text with data, from a template file or string. It covers server-side pages, email, config and report generation, static sites and client-side HTML, in any language ecosystem, current or historical. Answers are the engine's own name (Jinja, Mustache, Liquid) or its language name when people say that (Go templates), not the products or frameworks that embed it.

## Sub-kinds
- logic-less engines: Mustache, Handlebars (curly-brace tags, no code in the template)
- full-featured server engines: Jinja, Twig, Smarty, Django templates, FreeMarker, Velocity
- embedded-code engines: ERB, EJS, Razor, Mako, Genshi (plain code inside markup)
- indentation-based markup engines: Pug (formerly Jade), Haml, Slim
- static-site and content engines: Liquid (Jekyll, Shopify), Go templates (Hugo, Helm's rendering), Nunjucks, Blade
- JVM and enterprise engines: Thymeleaf, Velocity, FreeMarker
- compiled-language engines: Askama and Tera (Rust), Inja and ctemplate (C++), Cheetah (Python, historical)
- classic Perl and older engines: Template Toolkit, Text::Template

## In
- Any template engine with its own name or its language's name, in any ecosystem: Python, Ruby, PHP, Java, JavaScript, Go, Rust, C++, Perl, Lisp.
- Historical and obscure engines that experts name in docs or papers (Cheetah, Genshi, ctemplate).
- A template language with its own name and grammar, even if one framework ships it (Blade, Razor, Liquid).

## Out
- Static site generators, CMSs, web frameworks and build tools (Jekyll, Hugo, Eleventy, Django, Laravel, Helm): the engine they use counts, the tool does not.
- API calls and bindings (render_template, render_to_string, ERB.new, text/template as an import path).
- File extensions and template files (.j2, .hbs, .erb, index.html.twig).
- Syntax pieces: tags, blocks, filters and directives (`{% for %}`, Jinja's `|safe`, `{{ }}`).
- Generic string interpolation and formatting: f-strings, printf and sprintf, envsubst, Perl string interpolation.
- Macro processors and preprocessors (m4, cpp, TeX macros), unless the project calls one a template engine.
- Markup and frontend component syntaxes (Markdown, AsciiDoc, JSX, Vue and Angular templates).
- Per-instance templates ("our invoice template").

## Examples
- off-by-one: Jinja, Handlebars, Mustache, ERB, Liquid
- npe: Twig, Smarty, Thymeleaf, Razor, Velocity
- leak: FreeMarker, Mako, Genshi, Pug, Tera
- race: Nunjucks, Blade, EJS, Haml, Cheetah
- heisenbug: Template Toolkit, ctemplate, Inja, Slim, Askama
