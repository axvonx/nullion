# Scoring: self-hosted-app (Name a self-hosted app)

259 answers (Bit Flip and Works on my machine left out); 3 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 3 (1%) | 5 | 0 |
| npe | 103 (40%) | 15 | 0 |
| leak | 29 (11%) | 37 | 0 |
| race | 14 (5%) | 112 | 0 |
| heisenbug | 110 (42%) | 90 | 0 |

Same tier as today: 91/259 (35%).

## Off-by-one (3)

WordPress 5.3 [18472c 192711q 12f 0s 0p], GitLab 4.7 [15160c 18940q 6f 0s 0p], Nextcloud 4.4 [8228c 778q 0f 0s 0p]

## Null pointer exception (103)

Plex 4.2 [7721c 0q 10f 0s 0p], qBittorrent 4.2 [0c 58q 41f 0s 0p], Pi-hole 4.1 [0c 131q 2f 0s 0p], Mastodon 4.0 [25322c 0q 4f 50609s 0p], Bitwarden 4.0 [0c 0q 11f 0s 0p], Syncthing 3.8 [2683c 25q 38f 0s 0p], Jitsi Meet 3.8 [0c 363q 12f 0s 0p], Grafana 3.6 [0c 6013q 27f 0s 0p], AdGuard Home 3.6 [0c 0q 13f 0s 0p], ownCloud 3.5 [1444c 588q 13f 0s 0p], Home Assistant 3.4 [6911c 167q 6f 0s 0p], Jellyfin 3.4 [7629c 18q 13f 0s 0p], Gitea 3.3 [3706c 197q 22f 59356s 0p], Mattermost 3.3 [2045c 156q 8f 0s 0p], Rocket.Chat 3.2 [1236c 298q 0f 0s 0p], Ollama 3.1 [0c 36q 23f 0s 0p], Uptime Kuma 3.1 [0c 5q 3f 94998s 0p], MediaWiki 3.0* [12967c 3949q 14f 0s 0p], Ghost 3.0* [0c 567q 3f 0s 0p], Discourse 3.0 [1813c 0q 2f 0s 0p], JupyterLab 3.0 [0c 2692q 8f 0s 0p], Kodi 2.9 [5195c 411q 30f 0s 0p], Deluge 2.9 [884c 0q 31f 0s 0p], Immich 2.9 [397c 0q 6f 120950s 0p], PhotoPrism 2.9 [0c 0q 2f 40513s 0p], Metabase 2.9 [0c 390q 7f 0s 0p], Vaultwarden 2.9 [0c 0q 14f 0s 0p], Joplin 2.8 [2046c 0q 14f 0s 0p], Matomo 2.8 [695c 591q 7f 0s 0p], Moodle 2.7 [0c 0q 13f 0s 0p], Plausible Analytics 2.7 [0c 7q 3f 30027s 0p], Node-RED 2.7 [0c 2239q 2f 0s 0p], draw.io 2.7 [0c 187q 0f 0s 0p], Seafile 2.7 [883c 33q 16f 0s 0p], phpBB 2.7 [0c 594q 5f 0s 0p], code-server 2.6 [0c 44q 7f 0s 0p], Radarr 2.6 [0c 0q 9f 0s 0p], Drupal 2.6 [5300c 0q 13f 0s 0p], Matrix Synapse 2.6 [462c 52q 16f 0s 0p], Paperless-ngx 2.6 [0c 13q 2f 0s 0p], Mumble 2.6 [1264c 0q 32f 0s 0p], Redmine 2.6 [0c 2240q 8f 0s 0p], PeerTube 2.6 [4416c 0q 3f 0s 0p], Joomla 2.5 [0c 15286q 6f 0s 0p], mailcow 2.5 [0c 5q 0f 0s 0p], Bugzilla 2.5 [0c 693q 12f 0s 0p], Resilio Sync 2.5 [694c 37q 4f 0s 0p], Emby 2.5 [1518c 0q 4f 0s 0p], Zulip 2.4 [1316c 9q 0f 0s 0p], GoAccess 2.4 [0c 65q 29f 0s 0p], OnlyOffice 2.4 [9909c 95q 3f 0s 0p], Calibre 2.4 [4453c 0q 31f 0s 0p], Odoo 2.4 [0c 12802q 7f 0s 0p], OpenProject 2.4 [1096c 105q 1f 0s 0p], Jellyseerr 2.4 [0c 0q 1f 0s 0p], Etherpad 2.3 [0c 134q 4f 0s 0p], Collabora Online 2.3 [4456c 0q 1f 0s 0p], Apache Superset 2.3 [0c 1274q 2f 0s 0p], ntfy 2.3 [0c 0q 0f 0s 0p], Mail-in-a-Box 2.3 [0c 3q 0f 0s 0p] ...

## Memory leak (29)

OpenCart 2.0 [0c 5334q 1f 0s 0p], Magento Open Source 2.0 [0c 38008q 1f 0s 0p], Apache Guacamole 2.0 [0c 206q 15f 0s 0p], NodeBB 1.9 [0c 47q 0f 0s 0p], MyBB 1.9 [0c 212q 3f 0s 0p], openHAB 1.9 [303c 96q 9f 0s 0p], PrestaShop 1.9 [0c 5899q 4f 0s 0p], Audiobookshelf 1.9 [0c 0q 2f 15213s 0p], Phorge 1.9 [0c 499q 3f 0s 0p], TWiki 1.8 [208c 63q 4f 0s 0p], Craft CMS 1.6 [0c 240q 0f 0s 0p], Owncast 1.6 [0c 0q 4f 11729s 0p], Pydio 1.6 [155c 54q 1f 0s 0p], Documenso 1.6 [0c 0q 1f 16016s 0p], Mautic 1.6 [0c 143q 0f 0s 0p], Forgejo 1.5 [5379c 0q 19f 0s 0p], BTCPay Server 1.5 [0c 10q 2f 7946s 0p], Plone 1.4 [381c 2909q 2f 0s 0p], Kallithea 1.4 [97c 45q 2f 0s 0p], OctoPrint 1.3 [0c 45q 3f 0s 0p], Foswiki 1.2 [190c 31q 2f 0s 0p], DSpace 1.1 [0c 520q 0f 0s 0p], Homer 1.1 [14c 0q 4f 11783s 0p], Mealie 1.1 [0c 0q 2f 14088s 0p], Kirby 1.1 [0c 83q 0f 0s 0p], Kavita 1.1 [0c 0q 3f 12252s 0p], Tiki Wiki CMS Groupware 1.1 [1105c 64q 2f 0s 0p], Contao 1.1 [0c 166q 2f 0s 0p], Tandoor Recipes 1.0 [6743c 0q 2f 8762s 0p]

## Race condition (14)

Gitbucket 2.0 [0c 29q 2f 0s 0p], Invoice Ninja 1.9 [0c 22q 1f 0s 0p], Pixelfed 1.9 [1974c 0q 2f 0s 0p], Flarum 1.8 [221c 12q 1f 0s 0p], Domoticz 1.6 [0c 23q 11f 0s 0p], Piwigo 1.6 [109c 0q 5f 3891s 0p], Heimdall 1.5 [0c 0q 27f 0s 0p], Dolibarr 1.5 [0c 21q 5f 0s 0p], Radicale 1.4 [0c 14q 22f 0s 0p], Omeka 1.2 [0c 22q 0f 0s 0p], OpenKM 1.1 [0c 26q 0f 0s 0p], Hyphanet 1.0 [3834c 3q 6f 0s 0p], Mayan EDMS 0.8 [265c 29q 0f 0s 0p], Donetick 0.6 [0c 0q 1f 2807s 0p]

## Heisenbug (110)

Lidarr 2.0 [0c 0q 7f 0s 0p], MeshCentral 2.0 [0c 0q 4f 0s 0p], CryptPad 2.0 [0c 0q 2f 0s 0p], Taiga 2.0 [0c 0q 0f 0s 0p], Passbolt 2.0 [0c 0q 0f 0s 0p], OnionShare 1.9 [0c 0q 14f 0s 0p], Kiwix-serve 1.9 [0c 0q 0f 0s 0p], Grocy 1.9 [0c 0q 3f 0s 0p], Linkding 1.9 [0c 0q 1f 0s 0p], Ombi 1.9 [0c 0q 3f 0s 0p], Filestash 1.9 [0c 0q 1f 0s 0p], Dashy 1.9 [0c 0q 0f 0s 0p], Overleaf 1.9 [0c 0q 0f 0s 0p], Ampache 1.8 [99c 0q 9f 0s 0p], Countly 1.8 [0c 0q 0f 0s 0p], GoatCounter 1.8 [0c 2q 4f 0s 0p], LocalAI 1.8 [0c 0q 4f 0s 0p], Calibre-Web 1.8 [0c 0q 5f 0s 0p], SOGo 1.8 [303c 0q 11f 0s 0p], Budibase 1.8 [0c 9q 0f 0s 0p], Firefly III 1.8 [0c 0q 2f 0s 0p], Misskey 1.8 [1122c 0q 2f 0s 0p], Grist 1.7 [0c 0q 0f 0s 0p], Lychee 1.7 [0c 0q 0f 0s 0p], Outline 1.7 [0c 0q 3f 0s 0p], Mopidy 1.7 [0c 9q 15f 0s 0p], Homarr 1.7 [0c 0q 0f 0s 0p], Poste.io 1.7 [0c 0q 0f 0s 0p], Actual Budget 1.6 [0c 0q 2f 0s 0p], Huginn 1.6 [0c 0q 0f 0s 0p], Penpot 1.6 [498c 0q 1f 0s 0p], Horde 1.6 [383c 0q 4f 0s 0p], Mailu 1.6 [0c 0q 0f 0s 0p], OpenCloud 1.6 [0c 0q 5f 567s 0p], Prowlarr 1.6 [0c 0q 8f 0s 0p], Bazarr 1.6 [0c 0q 4f 0s 0p], Continuwuity 1.6 [0c 0q 5f 0s 0p], Akaunting 1.5 [0c 0q 1f 0s 0p], ioBroker 1.5 [0c 0q 0f 0s 0p], Jami 1.5 [951c 0q 6f 0s 0p], Leantime 1.5 [0c 0q 0f 0s 0p], OneDev 1.5 [0c 0q 2f 0s 0p], Habitica 1.5 [0c 0q 0f 0s 0p], Ghostfolio 1.5 [0c 0q 1f 0s 0p], Datasette 1.5 [0c 5q 5f 0s 0p], Open-Xchange 1.5 [855c 5q 1f 0s 0p], Pleroma 1.5 [0c 0q 4f 0s 0p], Gerbera 1.5 [0c 2q 18f 0s 0p], Friendica 1.4 [1018c 0q 0f 0s 0p], Baïkal 1.4 [0c 0q 7f 0s 0p], Vikunja 1.4 [0c 0q 3f 0s 0p], Mylar3 1.4 [0c 0q 1f 0s 0p], PufferPanel 1.4 [0c 0q 2f 0s 0p], Kimai 1.4 [0c 0q 2f 0s 0p], Kolab 1.4 [165c 7q 1f 0s 0p], Glance 1.4 [0c 0q 0f 0s 0p], FHEM 1.4 [0c 0q 2f 0s 0p], Phorum 1.4 [0c 0q 1f 0s 0p], BookWyrm 1.4 [0c 0q 0f 0s 0p], Planka 1.4 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
