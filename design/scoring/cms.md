# Scoring: cms (Name a CMS or website builder)

944 answers (Bit Flip and Works on my machine left out); 18 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 2 (0%) | 2 | 0 |
| npe | 30 (3%) | 30 | 0 |
| leak | 105 (11%) | 105 | 0 |
| race | 39 (4%) | 39 | 0 |
| heisenbug | 768 (81%) | 768 | 0 |

Same tier as today: 944/944 (100%).

## Off-by-one (2)

WordPress 5.8 [18472c 192711q 12f 0s 4183p], Wix 4.7 [19622c 792q 0f 0s 15p]

## Null pointer exception (30)

Shopify 4.2 [23939c 8993q 1f 786s 1832p], Squarespace 4.2 [5025c 828q 0f 0s 463p], Webflow 3.1 [1691c 276q 0f 0s 236p], Drupal 3.1 [5300c 0q 13f 0s 0p], Blogger 3.0* [6707c 2930q 0f 0s 1380p], Joomla 2.7 [3109c 15286q 6f 5173s 61p], Weebly 2.7 [1406c 174q 0f 0s 58p], Contentful 2.7 [763c 0q 0f 0s 0p], GitBook 2.6 [0c 179q 0f 0s 117p], SharePoint 2.6 [17779c 30705q 0f 0s 765p], Substack 2.5 [31304c 0q 0f 0s 8084p], Google Sites 2.5 [5653c 751q 0f 0s 64p], Ghost 2.4 [1385c 0q 3f 0s 0p], Magento 2.4 [2117c 38008q 1f 0s 66p], Bubble 2.4 [0c 67q 0f 0s 0p], Hashnode 2.2 [0c 0q 0f 0s 51p], WooCommerce 2.2 [1094c 33117q 0f 0s 180p], Microsoft SharePoint 2.2 [0c 0q 0f 0s 765p], Framer 2.2 [0c 0q 1f 0s 0p], Carrd 2.2 [0c 0q 0f 0s 42p], Strapi 2.2 [0c 2848q 0f 0s 48p], Microsoft FrontPage 2.1 [3377c 120q 0f 0s 30p], GoDaddy Website Builder 2.1 [0c 0q 0f 0s 0p], Canva Website Builder 2.0 [0c 0q 0f 0s 1p], HubSpot CMS 2.0 [0c 28q 0f 0s 1p], BigCommerce 2.0 [0c 1677q 0f 0s 18p], Tumblr 2.0* [29814c 2061q 1f 0s 512p], OpenCart 2.0 [123c 5334q 1f 0s 5p], Contenido 2.0* [0c 0q 0f 0s 0p], PrestaShop 1.9 [476c 5899q 4f 9273s 15p]^

## Memory leak (105)

django CMS 1.9 [187c 1477q 0f 0s 7p], Read the Docs 1.9 [0c 561q 0f 0s 569p], Sitecore 1.8 [849c 6468q 0f 0s 9p], vBulletin 1.8 [10428c 465q 0f 0s 78p], GeoCities 1.8 [7977c 0q 0f 0s 452p], Umbraco 1.8 [680c 4491q 0f 0s 9p], phpBB 1.6 [2123c 594q 5f 0s 287p], Craft CMS 1.6 [0c 240q 0f 0s 11p], Storyblok 1.6 [0c 72q 0f 0s 8p], TYPO3 1.6 [865c 9622q 4f 0s 8p], Kirby 1.5 [0c 83q 0f 0s 8p], Adobe Experience Manager 1.5 [480c 5051q 0f 0s 0p], Payload 1.5 [0c 895q 0f 0s 19p], LiveJournal 1.5 [4878c 0q 0f 0s 162p], 1C-Bitrix 1.4 [0c 147q 0f 0s 0p], Shopware 1.4 [247c 1500q 0f 0s 3p], XenForo 1.4 [915c 130q 0f 0s 26p], Movable Type 1.4 [281c 95q 0f 0s 0p], osCommerce 1.4 [116c 352q 0f 0s 0p], MyBB 1.4 [485c 212q 3f 0s 11p], Directus 1.4 [0c 343q 0f 0s 52p], Grav 1.4 [354c 210q 2f 0s 2p], Ning 1.4 [626c 34q 0f 0s 1p], MODX 1.4 [208c 1048q 0f 0s 6p], Vanilla Forums 1.4 [190c 40q 1f 0s 1p], Statamic 1.3 [0c 59q 0f 0s 21p], Acquia 1.3 [0c 80q 0f 0s 8p], Plone 1.3 [381c 2909q 2f 0s 16p], October CMS 1.3 [126c 1600q 1f 0s 2p], Kentico 1.3 [111c 1769q 0f 0s 2p], Volusion 1.3 [0c 124q 0f 0s 1p], Hygraph 1.2 [0c 33q 0f 0s 5p], Invision Community 1.2 [478c 51q 0f 0s 3p], Liferay 1.2 [424c 6514q 1f 0s 4p], Zen Cart 1.2 [87c 282q 0f 0s 2p], X-Cart 1.2 [0c 167q 0f 0s 0p], Big Cartel 1.2 [0c 213q 0f 0s 0p], Sitefinity 1.2 [0c 764q 0f 0s 5p], iWeb 1.2 [482c 31q 0f 0s 0p], DNN 1.2 [454c 3537q 0f 0s 1p], Kontent.ai 1.2 [0c 57q 0f 0s 0p], CS-Cart 1.2 [0c 335q 0f 0s 1p], NodeBB 1.2 [0c 47q 0f 0s 12p], BlogEngine.NET 1.2 [0c 161q 0f 0s 2p], ProcessWire 1.1 [115c 56q 0f 0s 12p], Business Catalyst 1.1 [0c 189q 0f 0s 0p], Contao 1.1 [0c 166q 2f 0s 0p], Dreamwidth 1.1 [850c 0q 0f 0s 106p], Concrete CMS 1.1 [198c 584q 0f 0s 1p], Bolt 1.1 [437c 314q 0f 0s 0p], Orchard Project 1.1 [90c 2956q 3f 0s 1p], Episerver 1.1 [311c 741q 0f 0s 5p], Bear Blog 1.1 [0c 0q 0f 0s 493p], Pimcore 1.0 [947c 362q 0f 0s 1p], OpenCms 1.0 [109c 148q 0f 0s 0p], Silverstripe CMS 1.0 [201c 2296q 0f 0s 1p], ExpressionEngine 1.0 [71c 1262q 0f 0s 2p], Flarum 1.0 [221c 12q 1f 16442s 21p], dotCMS 1.0 [88c 102q 0f 0s 0p], VirtueMart 1.0 [17c 714q 0f 0s 1p] ...

## Race condition (39)

Netlify CMS 1.9 [0c 12q 0f 0s 13p], Discourse 1.8 [1813c 0q 2f 0s 0p], Sanity 1.8 [0c 0q 2f 0s 45p], Builder.io 1.8 [0c 11q 0f 0s 0p], Tilda 1.8 [0c 9q 24f 0s 0p], Unbounce 1.7 [0c 26q 0f 0s 3p], Mobirise 1.6 [0c 13q 2f 0s 1p], DatoCMS 1.4 [0c 11q 0f 0s 17p], Decap CMS 1.3 [0c 12q 0f 0s 13p], Pressbooks 1.2 [0c 0q 0f 0s 31p], Medusa 1.2 [0c 29q 0f 0s 11p], Typepad 1.1 [316c 6q 0f 0s 70p], Posterous 1.1 [0c 26q 0f 0s 8p], SPIP 1.1 [1263c 17q 0f 0s 0p], Micro.blog 1.1 [274c 0q 1f 0s 33p], plenti 1.1 [0c 0q 1f 1078s 0p], Xanga 1.1 [0c 0q 0f 0s 21p], Cockpit 1.0 [700c 13q 11f 0s 0p], Textpattern 1.0 [58c 19q 0f 0s 10p], Viaweb 1.0 [0c 0q 0f 0s 40p], Simple Machines Forum 1.0 [405c 20q 0f 0s 3p], RedDot 0.9 [0c 15q 0f 0s 0p], DataLife Engine 0.9 [0c 28q 0f 0s 0p], Pagekit 0.9 [0c 11q 0f 0s 0p], Omeka 0.8 [336c 22q 0f 0s 5p], Anchor CMS 0.7 [0c 18q 0f 0s 0p], Telligent Community 0.7 [15c 22q 0f 0s 0p], MindTouch 0.6 [0c 11q 0f 0s 0p], SiteEdit 0.6 [0c 19q 0f 0s 0p], Indexhibit 0.6 [0c 10q 0f 0s 0p], MojoPortal 0.6 [16c 14q 0f 0s 0p], Graffiti CMS 0.5 [0c 11q 0f 0s 0p], Dropify 0.5 [0c 22q 0f 0s 0p], Zotonic 0.5 [0c 22q 2f 0s 0p], PencilBlue 0.5 [0c 20q 0f 0s 0p], Primo 0.5 [0c 0q 1f 2383s 0p], Koken 0.4 [0c 12q 0f 0s 0p], Kooboo 0.4 [0c 15q 0f 0s 1p], Gloo 0.4 [0c 21q 7f 0s 0p]

## Heisenbug (768)

Strikingly 1.8 [0c 0q 0f 0s 0p], Mailchimp Website Builder 1.7 [0c 0q 0f 0s 0p], Prismic 1.7 [0c 7q 0f 0s 8p], Site123 1.6 [0c 0q 0f 0s 1p], Wagtail 1.6 [306c 0q 0f 0s 0p], Softr 1.5 [0c 0q 0f 0s 0p], Webnode 1.5 [124c 0q 0f 0s 1p], Contentstack 1.5 [0c 0q 0f 0s 8p], Leadpages 1.5 [0c 0q 0f 0s 0p], Circle 1.5 [0c 0q 2f 0s 0p], Plasmic 1.5 [0c 0q 0f 0s 0p], Super 1.4 [0c 0q 0f 0s 0p], Instapage 1.4 [0c 0q 0f 0s 2p], Jimdo 1.4 [318c 0q 0f 0s 3p], Tripod 1.3 [1271c 0q 0f 0s 0p], Discuz! 1.3 [379c 0q 0f 0s 2p], Hatena Blog 1.3 [0c 0q 0f 0s 0p], Podia 1.3 [0c 0q 0f 0s 5p], Ecwid 1.3 [0c 0q 0f 0s 2p], Builderall 1.3 [0c 0q 0f 0s 0p], Onepage 1.3 [0c 0q 0f 0s 0p], Zyro 1.3 [0c 0q 0f 0s 1p], Readymag 1.3 [0c 0q 0f 0s 2p], Kajabi 1.3 [0c 4q 0f 0s 4p], Weblium 1.3 [0c 0q 0f 0s 0p], Vox 1.3 [44c 0q 0f 0s 0p], UCoz 1.2 [147c 0q 0f 0s 1p], Nuvemshop 1.2 [0c 0q 0f 0s 1p], Typedream 1.2 [0c 0q 0f 0s 1p], Webs 1.2 [393c 0q 0f 0s 3p], Sitely 1.2 [0c 0q 0f 0s 0p], Prose.io 1.2 [0c 0q 3f 0s 0p], DouPHP 1.2 [0c 0q 0f 0s 0p], Homestead 1.2 [0c 0q 0f 0s 0p], Web Presence Builder 1.2 [0c 0q 0f 0s 0p], Svbtle 1.2 [0c 0q 0f 0s 7p], Pixieset 1.2 [0c 0q 0f 0s 6p], Shopline 1.2 [0c 0q 0f 0s 1p], Nicepage 1.2 [0c 0q 1f 0s 1p], Adobe Muse 1.2 [342c 0q 0f 0s 0p], Ucraft 1.2 [0c 0q 0f 0s 0p], Plesk SiteBuilder 1.2 [0c 0q 0f 0s 0p], Keystatic 1.2 [0c 0q 0f 0s 4p], Tistory 1.1 [136c 0q 0f 0s 3p], Spree Commerce 1.1 [91c 0q 0f 0s 0p], PHP-Nuke 1.1 [854c 0q 0f 0s 10p], Mambo 1.1 [230c 0q 0f 0s 0p], LPMotor 1.1 [0c 0q 0f 0s 0p], Salla 1.1 [0c 0q 0f 0s 0p], Alfresco 1.1 [0c 0q 0f 0s 0p], Squidoo 1.1 [0c 0q 0f 0s 0p], Known 1.1 [16c 0q 0f 0s 0p], Fo.ru 1.1 [0c 0q 1f 0s 0p], I'm Web 1.1 [0c 0q 0f 0s 0p], Contentrain 1.1 [0c 0q 0f 0s 1p], Durable 1.1 [0c 0q 0f 0s 0p], Web Page Maker 1.1 [0c 0q 0f 0s 0p], Sellfy 1.1 [0c 0q 0f 0s 1p], Mezzanine 1.0 [0c 0q 1f 0s 0p], Pixpa 1.0 [0c 0q 0f 0s 0p] ...

## Recency: lifted one tier by a rise in the last two years

- Lovable: Race condition -> Memory leak — hn "lovable.dev": 13 in the two years to 2024-12, 140 since (71 of them in the last 12 months), by 6 people before and 92 since in 134 threads

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
