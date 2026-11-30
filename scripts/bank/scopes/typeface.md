# Scope: Name a font or typeface
id: typeface · by: claude (draft: the owner may veto any line)

A named typeface or font family, by the design name people actually say, on any computing platform or in typesetting and document software. Covers metal-type heritage faces that have digital revivals, and faces shipped with operating systems, office suites, browsers and terminals. Counts the family name (Helvetica, Fira Code), not a single weight or style of it.

## Sub-kinds
- text serif and sans-serif families: Times New Roman, Garamond, Helvetica, Futura, Gill Sans
- system UI faces: San Francisco, Segoe UI, Roboto, Ubuntu, Noto Sans
- open-source families: DejaVu Sans, Liberation Sans, Source Sans, Inter, Fira Sans
- monospace and coding faces: Courier, Menlo, Monaco, Consolas, Fira Code, Source Code Pro
- display and decorative faces: Impact, Papyrus, Cooper Black, Comic Sans
- blackletter and script faces: Fraktur, Zapf Chancery, Snell Roundhand
- symbol and dingbat faces: Wingdings, Webdings, Symbol, Zapf Dingbats
- bitmap and pixel faces: Chicago, Geneva, Terminus, VGA, Monaco (classic Mac bitmap)

## Main sources
- Google Fonts: Google's full public family list, nearly 2,000 families (no directory-listing cap)
- Homebrew font casks: every font-* cask, the families people install on a Mac
- Debian fonts-* packages: the families Linux distributions ship
- Wikipedia typeface categories: the historical, commercial and system faces no package registry lists

## In
- Font families and typefaces named by their design or family name, whether commercial, open-source, historical or current.
- Symbol, emoji and dingbat fonts that are named as fonts (Wingdings, Apple Color Emoji).
- Every family listed by a font registry named under Main sources (Google Fonts, Homebrew font casks, Debian fonts-* packages) is a typeface, however obscure or new (Le Murmure, a Velvetyne titling face): keep it. A Debian line is the package's name with its description in parentheses; the description is evidence, never part of the answer's name. Drop only a registry line that is not a single family: a script- or language-support bundle (fonts-indic), a metapackage or a font collection, a symbol-only utility set, or a bare weight or style.
- Faces named by the family they belong to when people refer to them that way (Helvetica for Helvetica Neue).

## Out
- Font file names and formats (arial.ttf, Helvetica.ttc, TTF, OTF, WOFF).
- CSS and API names (font-family, font-weight, serif, sans-serif, monospace, CTFontCreateWithName).
- Individual weights and styles as their own answers (Helvetica Bold, Arial Italic).
- Rendering engines and libraries (FreeType, HarfBuzz, Pango, CoreText, DirectWrite).
- Font managers and tools (Font Book, fc-list, gucharmap).
- Typographic terms that are not typefaces (kerning, leading, serif, ligature, em).

## Examples
- off-by-one: Arial, Times New Roman, Helvetica, Courier New, Verdana
- npe: Garamond, Futura, Gill Sans, Bodoni, Baskerville
- leak: Comic Sans, Impact, Papyrus, Wingdings, Calibri
- race: Univers, Frutiger, Gotham, Source Sans, Fira Sans
- heisenbug: Sabon, Plantin, Rotis Serif, Cooper Black, Clarendon
