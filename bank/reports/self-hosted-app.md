# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

## self-hosted-app

272 candidates; 161 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| Calibre ⚠ counts said off-by-one | 203 | 26624 | 21439 | 1.00 | leak | judge (override) | leak | — |
| Element ⚠ counts said off-by-one | 640 | 29335 | 35765 | 1.00 | race | judge (override) | race | — |
| Actual Budget ⚠ counts said off-by-one | 1548 | 2180 | 18037 | 0.95 | race | judge (override) | race | — |
| Outline ⚠ counts said npe | 126 | 981 | 9909 | 0.87 | race | judge (override) | race | — |
| Plausible Analytics | 2 | 1994 | 10258 | 0.77 | npe | counts | leak | — |
| Discourse | 0 | 6173 | 3898 | 0.74 | npe | counts | leak | — |
| Vanilla Forums ⚠ counts said npe | 38 | 186 | 4838 | 0.72 | race | judge (override) | race | — |
| Ghost | 14 | 1324 | 838 | 0.71 | npe | counts | leak | — |
| Glance ⚠ counts said npe | 8 | 451 | 399 | 0.61 | race | judge (override) | race | — |
| Conduit ⚠ counts said npe | 62 | 263 | 113 | 0.60 | heisenbug | judge (override) | heisenbug | — |
| Homepage ⚠ counts said npe | 28 | 125 | 376 | 0.59 | race | judge (override) | race | — |
| Apache Superset ⚠ counts said npe | 31 | 76 | 302 | 0.56 | race | judge (override) | race | — |
| GitLab | 66 | 37 | 287 | 0.56 | leak | counts | npe | — |
| Memos | 2 | 165 | 126 | 0.47 | leak | counts | race | — |
| Moodle | 0 | 692 | 66 | 0.47 | leak | counts | npe | — |
| Plex ⚠ counts said leak | 1 | 143 | 64 | 0.42 | off-by-one | judge (override) | off-by-one | — |
| Deluge | 0 | 116 | 153 | 0.42 | leak | counts | race | — |
| Medusa | 3 | 104 | 43 | 0.42 | leak | counts | race | — |
| Bugzilla | 66 | 13 | 25 | 0.41 | leak | counts | leak | — |
| Mealie ⚠ counts said leak | 0 | 128 | 93 | 0.41 | heisenbug | judge (override) | heisenbug | — |
| DSpace ⚠ counts said leak | 1 | 122 | 41 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| MantisBT | 2 | 94 | 37 | 0.40 | leak | counts | race | — |
| Home Assistant ⚠ counts said leak | 0 | 90 | 106 | 0.40 | off-by-one | judge (override) | off-by-one | — |
| Diaspora | 0 | 110 | 36 | 0.36 | leak | counts | leak | — |
| Mastodon | 0 | 60 | 60 | 0.36 | leak | counts | npe | — |
| Gerrit | 15 | 16 | 17 | 0.35 | leak | counts | race | — |
| Homer | 0 | 73 | 38 | 0.35 | leak | counts | race | — |
| MediaWiki | 1 | 70 | 18 | 0.34 | leak | counts | leak | — |
| Paperless-ngx | 0 | 123 | 10 | 0.32 | race | counts | leak | — |
| Node-RED | 0 | 61 | 21 | 0.32 | race | counts | race | — |
| Ollama ⚠ counts said race | 0 | 15 | 95 | 0.31 | npe | judge (override) | npe | — |
| Taiga | 0 | 35 | 29 | 0.30 | race | counts | race | — |
| Citadel/UX | 0 | 37 | 16 | 0.28 | race | counts | heisenbug | — |
| Drupal ⚠ counts said race | 0 | 53 | 10 | 0.28 | npe | judge (override) | npe | — |
| Anubis | 4 | 18 | 7 | 0.28 | race | counts | heisenbug | — |
| Galene | 1 | 32 | 6 | 0.27 | race | counts | heisenbug | — |
| Horde | 0 | 23 | 13 | 0.25 | race | counts | race | — |
| Pangolin | 0 | 17 | 12 | 0.24 | race | counts | heisenbug | — |
| Heimdall | 0 | 23 | 8 | 0.24 | race | counts | race | — |
| Gogs | 0 | 10 | 20 | 0.23 | race | counts | race | — |
| Baïkal | 0 | 37 | 4 | 0.23 | race | counts | heisenbug | — |
| JupyterLab | 0 | 11 | 16 | 0.23 | race | counts | race | — |
| Kirby | 0 | 11 | 15 | 0.23 | race | counts | heisenbug | — |
| Jami | 1 | 14 | 5 | 0.22 | race | counts | race | — |
| code-server | 0 | 13 | 11 | 0.22 | race | counts | race | — |
| Huginn | 0 | 5 | 25 | 0.22 | heisenbug | counts | race | — |
| Mumble | 0 | 14 | 7 | 0.21 | heisenbug | counts | race | — |
| Collabora Online | 22 | 0 | 8 | 0.21 | heisenbug | counts | race | — |
| n8n ⚠ counts said heisenbug | 0 | 5 | 20 | 0.21 | leak | judge (override) | leak | — |
| Lychee | 0 | 11 | 8 | 0.20 | heisenbug | counts | race | — |
| Overleaf | 0 | 7 | 13 | 0.20 | heisenbug | counts | race | — |
| Apache Guacamole | 0 | 5 | 17 | 0.20 | heisenbug | counts | race | — |
| openHAB | 0 | 10 | 5 | 0.18 | heisenbug | counts | race | — |
| Koha | 0 | 28 | 1 | 0.18 | heisenbug | counts | race | — |
| Joomla | 0 | 5 | 9 | 0.18 | npe | judge | npe | — |
| Nextcloud | 0 | 6 | 6 | 0.17 | off-by-one | judge | off-by-one | — |
| Pleroma | 0 | 6 | 6 | 0.17 | race | judge | race | — |
| Odoo ⚠ counts said heisenbug | 0 | 10 | 3 | 0.17 | leak | judge (override) | leak | — |
| Kodi | 0 | 9 | 3 | 0.16 | npe | judge | npe | — |
| Gollum | 0 | 9 | 3 | 0.16 | heisenbug | judge | heisenbug | — |
| Frigate | 0 | 13 | 1 | 0.15 | heisenbug | counts | race | — |
| Omeka | 0 | 13 | 1 | 0.15 | heisenbug | counts | heisenbug | — |
| Seafile | 0 | 3 | 6 | 0.14 | race | judge | race | — |
| Metabase | 0 | 6 | 2 | 0.13 | race | judge | race | — |
| Open WebUI | 0 | 2 | 6 | 0.13 | leak | judge | leak | — |
| changedetection.io | 0 | 2 | 6 | 0.13 | race | judge | race | — |
| Pterodactyl | 0 | 3 | 3 | 0.12 | race | judge | race | — |
| ownCloud | 0 | 4 | 2 | 0.12 | npe | judge | npe | — |
| Lemmy | 1 | 1 | 3 | 0.11 | leak | judge | leak | — |
| TWiki | 0 | 5 | 1 | 0.11 | race | judge | race | — |
| Orthanc | 0 | 5 | 1 | 0.11 | heisenbug | judge | heisenbug | — |
| Redash | 0 | 3 | 2 | 0.11 | race | judge | race | — |
| Mattermost | 0 | 2 | 3 | 0.11 | leak | judge | leak | — |
| draw.io | 0 | 1 | 4 | 0.10 | race | judge | race | — |
| Grist | 0 | 2 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| Redmine | 0 | 3 | 1 | 0.09 | leak | judge | leak | — |
| BigBlueButton | 0 | 5 | 0 | 0.08 | race | judge | race | — |
| Plone | 0 | 5 | 0 | 0.08 | race | judge | race | — |
| Joplin | 0 | 2 | 1 | 0.08 | leak | judge | leak | — |
| Koel | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| Linkding | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Rocket.Chat | 0 | 2 | 1 | 0.08 | leak | judge | leak | — |
| Kolab | 0 | 2 | 1 | 0.08 | race | judge | race | — |
| Scalix | 0 | 2 | 1 | 0.08 | heisenbug | judge | heisenbug | — |
| Magento Open Source | 0 | 1 | 2 | 0.08 | leak | judge | leak | — |
| Zimbra | 0 | 1 | 2 | 0.08 | leak | judge | leak | — |
| Gitorious | 1 | 0 | 2 | 0.07 | heisenbug | judge | heisenbug | — |
| Radicale | 0 | 3 | 0 | 0.06 | race | judge | race | — |
| Kallithea | 0 | 3 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| GNUnet | 0 | 3 | 0 | 0.06 | heisenbug | judge | heisenbug | — |
| Jitsi Meet | 0 | 1 | 1 | 0.06 | leak | judge | leak | — |
| Dashy | 0 | 1 | 1 | 0.06 | race | judge | race | — |
| ERPNext | 0 | 1 | 1 | 0.06 | race | judge | race | — |
| Gerbera | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| Tahoe-LAFS | 0 | 1 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| PeerTube | 0 | 2 | 0 | 0.05 | leak | judge | leak | — |
| OpenProject | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| Calibre-Web | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| Habitica | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| DokuWiki | 0 | 2 | 0 | 0.05 | heisenbug | judge | heisenbug | — |
| SOGo | 0 | 2 | 0 | 0.05 | race | judge | race | — |
| Gitea | 0 | 0 | 2 | 0.04 | npe | judge | npe | — |
| AnythingLLM | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| Zulip | 0 | 0 | 2 | 0.04 | race | judge | race | — |
| Lidarr | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| BookStack | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Healthchecks | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Kavita | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Simple Groupware | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Resilio Sync | 0 | 1 | 0 | 0.03 | leak | judge | leak | — |
| Universal Media Server | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Syncthing | 0 | 1 | 0 | 0.03 | race | judge | race | — |
| Hyphanet | 0 | 1 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Pi-hole | 0 | 0 | 1 | 0.03 | off-by-one | judge | off-by-one | — |
| Matomo | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| phpBB | 0 | 0 | 1 | 0.03 | npe | judge | npe | — |
| PostHog | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| PrestaShop | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| Etherpad | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Misskey | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Budibase | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| Mautic | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| LibreChat | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| OpenCloud | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Bagisto | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Hubzilla | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| Foswiki | 1 | 0 | 0 | 0.03 | heisenbug | judge | heisenbug | — |
| Jellyfin ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| Bitwarden ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Emby ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Immich ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Radarr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| qBittorrent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CyberChef | 0 | 0 | 0 | 0.00 | bitflip | pin | leak | — |
| OpenCart ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Audiobookshelf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Navidrome ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Miniflux ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FreshRSS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Forgejo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Firefly III ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Grocy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| HedgeDoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Penpot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Planka ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kanboard ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ntfy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Gotify ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Listmonk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Karakeep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Linkwarden ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Komga ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Funkwhale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pixelfed ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| Friendica ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Flarum ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NodeBB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MyBB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Owncast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| OctoPrint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MeshCentral ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ampache ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PhotoPrism ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Piwigo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NocoDB ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Baserow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Appsmith ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Directus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CryptPad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Passbolt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Invoice Ninja ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Akaunting ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Dolibarr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Chatwoot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Domoticz ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mopidy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mailcow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mail-in-a-Box ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Ombi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GlitchTip ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Countly ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GoAccess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Mobilizon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Homarr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Filestash ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Pydio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Cloudreve ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Craft CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Psono ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ioBroker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FHEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mailu ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LazyLibrarian ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mylar3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kapowarr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Ghostfolio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Papermerge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mayan EDMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Concrete CMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Bludit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PufferPanel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kimai ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Leantime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FreeScout ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kopano ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| EGroupware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Group-Office ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Open-Xchange ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tine 2.0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Tiki Wiki CMS Groupware ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HumHub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FUDforum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phorum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Beehive Forum ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenKM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LogicalDOC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Feng Office ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Cyn.in ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kune ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Mindquarry ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ArchiveBox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PocketBase ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Kutt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pretix ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Docmost ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LocalAI ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Nginx Proxy Manager ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Firezone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Jirafeau ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Dawarich ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gancio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gramps Web ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HortusFox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Donetick ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Kiwix-serve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Continuwuity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Contao ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Pelican Panel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Crafty Controller ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Rallly ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Hoppscotch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Vikunja ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Wallabag ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Uptime Kuma ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Tandoor Recipes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Stirling PDF ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Bazarr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Jellyseerr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Prowlarr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Calibre-Web Automated ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gonic ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Serviio ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OnlyOffice ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Docspell ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Documenso ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DocuSeal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| InvoicePlane ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Datasette ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoatCounter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Akkoma ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GoToSocial ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BookWyrm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Gitbucket ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OneDev ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Phorge ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BTCPay Server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| Poste.io ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Vaultwarden ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| OnionShare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| Zarafa ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| phpGroupWare ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OpenDesk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): Plex (counts said leak, now off-by-one), Home Assistant (counts said leak, now off-by-one), Drupal (counts said race, now npe), Ollama (counts said race, now npe), n8n (counts said heisenbug, now leak), Odoo (counts said heisenbug, now leak), Calibre (counts said off-by-one, now leak), Outline (counts said npe, now race), Apache Superset (counts said npe, now race), Actual Budget (counts said off-by-one, now race), Mealie (counts said leak, now heisenbug), Vanilla Forums (counts said npe, now race), Glance (counts said npe, now race), Element (counts said off-by-one, now race), DSpace (counts said leak, now heisenbug), Conduit (counts said npe, now heisenbug), Homepage (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 17/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 08:47 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/self-hosted-app.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (CyberChef; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/self-hosted-app.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 240, pass B kept 242 of 2045 harvested lines |
| obvious coverage | PASS | 31/31 obvious answers accepted |
| head recall | PASS | head 28/32 well-known probe answers playable (88%, bar 80% for claude-sonnet-5-5); all depths 69/92 (75%); 0 Inbox-only, 23 added to the Inbox; misses: Sonarr, Tautulli, Airsonic-Advanced, Zigbee2MQTT, Homebridge, Technitium DNS Server, Blocky, Padloc, File Browser, Gitblit, cgit, Wiki.js ... (design/recall/self-hosted-app-probe.md) |
| link coverage | WARN | 39/260 answers have an article (39 found now) (15%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 17/20 with acceptable tier |
| answer count | PASS | 260 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 15 | 15 |
| Memory leak | 37 | 37 |
| Race condition | 112 | 112 |
| Heisenbug | 90 | 90 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 39.

Source gaps (report only, adopting a source is the owner's call): 23 listed answers the bank lacks; 20 proposed sources exist (design/source-audit/self-hosted-app.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: CyberChef**: other: CyberChef was built by the British intelligence agency GCHQ and open-sourced on GitHub in 2016.
- **Works on my machine: none**: No candidate passes all three tests: the proposed ones (Pi-hole, Kodi, Gitea, Immich, Jitsi, phpBB) are sincere popular answers, and Heimdall, Gogs and Seafile have no in-joke reputation.

Contenders:

- Bit Flip: Gitorious: cautionary: Gitorious once hosted major projects such as Qt, but it was acquired by GitLab in 2015 and shut down, and its repositories were moved to GitLab.
- Bit Flip: Phorge: other: Phorge is the community fork of Phabricator, the tool Facebook built internally, created after Phacility stopped maintaining Phabricator in 2021.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## self-hosted-app
_Name a self-hosted app_

Works on my machine:
- [ ] Heimdall
- [ ] Gogs
- [ ] Kodi
- [ ] Pi-hole
- [ ] Gitea
- [ ] Immich
- [ ] Seafile
- [ ] Jitsi
- [ ] phpBB
- [ ] other: 

Bit Flip:
- [ ] Huginn
- [ ] Gerbera
- [ ] Jirafeau
- [ ] Hyphanet
- [ ] CyberChef
- [ ] Pterodactyl
- [ ] Tahoe-LAFS
- [ ] Citadel/UX
- [ ] Galene
- [ ] Mindquarry
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 10 |
| harvest | done | 1 |
| filter | done | 48 |
| compare | done | 0 |
| escalate | done | 49 |
| merge | done | 32 |
| aliases | done | 48 |
| recall | done | 81 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:57 UTC (Sonnet; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (36): PocketBase, Medusa, Nginx Proxy Manager, Firezone, Pelican Panel, Crafty Controller, Pangolin, Serviio, Universal Media Server, Anubis, Zarafa, phpGroupWare, Gitorious, Sonarr, Tautulli, Airsonic-Advanced, Zigbee2MQTT, Homebridge, Technitium DNS Server, Blocky, Padloc, File Browser, Gitblit, cgit, Wiki.js, Grav, TiddlyWiki, XWiki, WriteFreely, Umami, Netdata, Zabbix, Gatus, Tiny Tiny RSS, Shiori, Shaarli.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/self-hosted-app.md: 0.
- Left for you in the Inbox: 3 (3 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:24 UTC (Sonnet; its 8 unsure to Opus, which answered 8; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (84): Element, Orthanc, OpenDesk, AList, Agent DVR, Airsonic, Beszel, Blue Iris, BookLore, Channels DVR, Checkmk, ComfyUI, Coppermine Photo Gallery, Cozy Cloud, Discuz!, Dockge, EC-CUBE, ESPHome, ExpressionEngine, Firefish, Geeklog, Glitch-soc, Gnuboard, Halo, Iceshrimp, Invision Community, InvokeAI, Jackett, Jellystat, Kbin, Khoj, KodBox, KodExplorer, Kometa, LibreNMS, Libresonic, LobeChat, Lsky Pro, Madsonic, Maintainerr, Mambo, Mbin, Movable Type, Nagios, NextChat, PHP-Nuke, Papra, Perplexica, Pinchflat, Pocket ID, Portainer, PostNuke, Postiz, Qinglong, Readarr, Reader, Roon Server, Ryot, SABnzbd, Sandstorm, Scrypted, Searx, Sharkey, Shinobi, SiYuan, SillyTavern, Slash, SquirrelMail, Stable Diffusion web UI, Statamic, Subsonic, Tdarr, Tududi, Typecho, WHMCS, Webmin, Whisparr, XenForo, YaBB, Z-BlogPHP, ZoneMinder, b2evolution, motionEye, vBulletin.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/self-hosted-app.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).

### 2026-12-25 13:16 UTC (Sonnet; its 1 unsure to Opus, which answered 1; nothing accepted)

- Accepted into their suggested tiers as (auto), no source names them (0): none.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/self-hosted-app.md: 1.
- Left for you in the Inbox: 1 (1 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
