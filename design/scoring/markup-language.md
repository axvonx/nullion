# Scoring: markup-language (Name a markup language)

345 answers (Bit Flip and Works on my machine left out); 8 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (1%) | 3 | 0 |
| npe | 12 (3%) | 12 | 0 |
| leak | 59 (17%) | 59 | 0 |
| race | 21 (6%) | 21 | 0 |
| heisenbug | 250 (72%) | 250 | 0 |

Same tier as today: 345/345 (100%).

## Off-by-one (3)

HTML 6.5 [59890c 1189032q 4f 0s 29205p], XML 5.6 [13851c 0q 0f 0s 0p], Markdown 5.2 [38102c 538q 11f 0s 129p]

## Null pointer exception (12)

LaTeX 3.0 [23757c 0q 1f 0s 6p], RSS 2.8 [32800c 0q 0f 0s 1097p], mrkdwn 2.3 [0c 0q 0f 0s 2p], TeX 2.2 [10085c 0q 0f 0s 0p], SVG 2.0* [12974c 0q 0f 0s 0p], RTF 1.9 [4493c 1844q 0f 0s 0p]^, reStructuredText 1.6 [2303c 1309q 38f 0s 48p]^, OOXML 1.2 [7002c 3800q 1f 0s 140p]^, Org-mode 1.1 [2231c 2300q 0f 0s 638p]^, MediaWiki 1.1 [12967c 3949q 14f 0s 206p]^, RDFa 0.9 [281372c 190q 2f 0s 21p]^, Typst 0.8 [3212c 53q 32f 57526s 760p]^

## Memory leak (59)

XAML 1.8 [0c 62511q 0f 0s 179p], wikitext 1.8 [0c 77q 0f 0s 41p], BBCode 1.8 [0c 614q 0f 0s 26p], troff 1.6 [0c 42q 53f 0s 61p], SGML 1.5 [0c 137q 5f 0s 128p], WSDL 1.5 [0c 9310q 0f 0s 86p], AsciiDoc 1.5 [1294c 484q 46f 0s 151p], FXML 1.3 [129c 3604q 0f 0s 3p], DocBook 1.2 [652c 363q 26f 0s 53p], OpenDocument 1.2 [4991c 89q 0f 0s 64p], roff 1.1 [0c 31q 0f 0s 0p], PHPDoc 1.1 [0c 910q 1f 0s 13p], MathML 1.1 [1294c 470q 0f 0s 124p], DokuWiki 1.0 [4970c 228q 13f 0s 35p], JSDoc 1.0 [0c 1745q 1f 0s 172p], RDF/XML 1.0 [0c 52q 0f 0s 5p], MXML 0.9 [0c 1122q 36f 0s 0p], CFML 0.9 [916c 867q 0f 0s 6p], Texinfo 0.9 [472c 30q 52f 0s 29p], VoiceXML 0.9 [158c 178q 0f 0s 1p], WordprocessingML 0.8 [508c 123q 0f 0s 1p], TWiki 0.8 [208c 63q 4f 0s 11p], SAML 0.8 [0c 3716q 0f 0s 0p], VRML 0.8 [1282c 93q 0f 0s 60p], KDoc 0.8 [0c 70q 2f 0s 1p], PresentationML 0.8 [0c 38q 0f 0s 0p], GraphML 0.8 [565c 210q 0f 0s 2p], SSML 0.8 [343c 167q 0f 0s 23p], XForms 0.8 [147c 606q 21f 0s 29p], OPML 0.7 [778c 38q 0f 0s 105p], SpreadsheetML 0.7 [0c 81q 0f 0s 2p], XSL Formatting Objects 0.7 [321c 1826q 0f 0s 13p], XWiki 0.7 [1222c 171q 0f 0s 22p], TSDoc 0.7 [0c 30q 0f 0s 3p], Quarkdown 0.7 [0c 0q 2f 16448s 39p], POD 0.7 [167c 63q 0f 0s 0p], XBRL 0.7 [0c 234q 0f 0s 26p], Scaladoc 0.7 [0c 145q 0f 0s 2p], TTML 0.7 [0c 36q 0f 0s 9p], SMIL 0.6 [468c 227q 0f 0s 56p], Microsoft Office 2003 XML formats 0.6 [0c 86q 0f 0s 1p], RDoc markup 0.6 [0c 214q 0f 0s 0p], TwiML 0.6 [0c 750q 0f 0s 5p], TikiWiki 0.6 [1105c 64q 2f 0s 2p], AsciiMath 0.6 [117c 36q 1f 0s 17p], Collaborative Application Markup Language 0.6 [0c 649q 0f 0s 0p], XLIFF 0.6 [0c 232q 0f 0s 2p], AIML 0.5 [432c 285q 0f 0s 36p], MusicXML 0.5 [1024c 65q 0f 0s 28p], COLLADA 0.5 [0c 524q 0f 0s 3p], XACML 0.5 [0c 411q 0f 0s 3p], SCXML 0.4 [0c 62q 0f 0s 20p], DGML 0.4 [81c 32q 0f 0s 1p], Business Intelligence Markup Language 0.4 [62c 192q 0f 0s 0p], Predictive Model Markup Language 0.3 [371c 306q 0f 0s 1p], WADL 0.3 [0c 215q 0f 0s 0p], Binary Application Markup Language 0.3 [26c 37q 2f 9719s 0p], SyncML 0.2 [142c 32q 0f 0s 0p], SBML 0.2 [130c 40q 1f 0s 0p]

## Race condition (21)

Atom 1.7 [2215c 0q 7f 0s 0p], nroff 1.2 [0c 0q 0f 0s 18p], KML 1.0 [2267c 0q 0f 0s 0p], GPX 0.9 [2237c 0q 0f 0s 0p], QML 0.9 [2564c 0q 0f 0s 0p], Vimwiki 0.8 [0c 4q 1f 0s 22p], Halibut 0.8 [0c 0q 21f 0s 0p], Gemtext 0.7 [0c 0q 0f 0s 34p], Txt2tags 0.7 [67c 9q 24f 158s 0p], HeaderDoc 0.6 [0c 25q 0f 0s 2p], TeXmacs 0.6 [692c 8q 21f 0s 37p], Djot 0.5 [0c 0q 1f 81s 44p], Lout 0.5 [0c 0q 22f 0s 0p], DrawingML 0.5 [884c 25q 0f 0s 0p], Edge Side Includes 0.5 [300c 26q 0f 0s 3p], scdoc 0.5 [0c 0q 47f 0s 4p], Microsoft Assistance Markup Language 0.5 [36c 24q 0f 0s 0p], SPML 0.4 [0c 19q 0f 0s 0p], FpML 0.3 [108c 22q 0f 0s 1p], Speech Application Language Tags 0.2 [0c 0q 21f 0s 0p], CCXML 0.2 [0c 10q 0f 0s 1p]

## Heisenbug (250)

enriched text 1.5 [186c 0q 0f 0s 3p], XDXF 1.4 [207c 0q 0f 0s 0p], GML 1.4 [0c 0q 0f 0s 0p], SCRIPT 1.4 [183c 0q 1f 0s 0p], Compact HTML 1.2 [0c 0q 0f 0s 0p], Ruby Document format 1.1 [28c 0q 0f 0s 0p], Maker Interchange Format 1.1 [936c 0q 0f 0s 0p], ConTeXt 1.1 [688c 0q 3f 0s 0p], Legal XML 1.1 [0c 0q 0f 0s 0p], AecXML 1.1 [0c 0q 0f 0s 0p], PIC 1.1 [408c 0q 0f 0s 0p], Doxygen markup 1.1 [0c 0q 0f 0s 0p], Textile 1.0 [622c 0q 0f 0s 0p], TeXML 1.0 [43c 0q 2f 0s 1p], Jira Formatting Notation 1.0 [0c 0q 0f 0s 0p], Confluence wiki markup 1.0 [0c 0q 0f 0s 0p], Hypertext Application Language 1.0* [567c 0q 0f 0s 0p], Rd 1.0* [0c 0q 0f 0s 0p], Unified Office Format 1.0 [111c 0q 0f 0s 0p], Scribe 0.9 [304c 0q 1f 0s 0p], Information Presentation Facility 0.9 [52c 0q 0f 0s 0p], UBBCode 0.9 [0c 0q 0f 0s 0p], WML 0.8 [370c 0q 0f 0s 0p], Simple Outline XML 0.8 [12c 0q 0f 0s 0p], XHTML Basic 0.8 [0c 0q 1f 0s 4p], tbl 0.8 [0c 0q 0f 0s 0p], RoadXML 0.8 [0c 0q 0f 0s 0p], XML Events 0.8 [0c 0q 0f 0s 0p], eqn 0.8 [95c 0q 0f 0s 0p], LinuxDoc 0.8 [61c 0q 2f 0s 1p], Xdime 0.8 [0c 0q 0f 0s 0p], DITA 0.8 [954c 0q 1f 0s 2p], Setext 0.8 [238c 0q 0f 0s 4p], UDO 0.8 [38c 0q 0f 0s 0p], Vimdoc 0.8 [0c 0q 1f 0s 8p], XUL 0.8 [970c 0q 0f 0s 2p], Skriv 0.8 [0c 0q 0f 0s 0p], ZimWiki 0.8 [0c 0q 0f 0s 4p], Scribble 0.8 [0c 0q 1f 0s 0p], Geography Markup Language 0.7 [646c 0q 0f 0s 0p], Internationalization Tag Set 0.7 [14c 0q 0f 0s 0p], PUB 0.7 [0c 0q 0f 0s 0p], DCML 0.7 [0c 0q 0f 0s 0p], Creole 0.7 [379c 0q 0f 0s 3p], mdoc 0.7 [0c 0q 0f 0s 0p], AgcXML 0.7 [0c 0q 0f 0s 0p], Muse 0.7 [0c 0q 9f 0s 0p], MakeDoc 0.6 [43c 0q 1f 0s 0p], Markdoc 0.6 [0c 5q 0f 0s 8p], XRC 0.6 [0c 0q 0f 0s 0p], HHCode 0.6 [0c 0q 0f 0s 0p], ATML 0.6 [124c 0q 0f 0s 0p], RTML 0.6 [96c 5q 2f 0s 0p], Universal Business Language 0.6 [468c 0q 0f 0s 0p], DARPA Agent Markup Language 0.6 [97c 0q 0f 0s 0p], XOXO 0.6 [0c 0q 0f 0s 0p], RUNOFF 0.6 [0c 0q 1f 0s 0p], X3D 0.5 [801c 0q 0f 0s 1p], Classification Markup Language 0.5 [26c 0q 0f 0s 0p], Time Management Markup Language 0.5 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
