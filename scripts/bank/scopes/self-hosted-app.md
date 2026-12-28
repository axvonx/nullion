# Scope: Name a self-hosted app
id: self-hosted-app · by: claude (draft: the owner may veto any line)

An end-user application that a person or small team installs and runs on their own server, home lab or VPS instead of using a vendor's hosted service. The reference is the awesome-selfhosted list, and every app on it counts, including open-core and source-available ones. Apps that overlap other categories (git hosting, CMS, social networks) still count when they are self-hostable. Infrastructure, operating systems and general server daemons do not count.

## Sub-kinds
- media servers and libraries: Plex, Jellyfin, Emby, Navidrome, Audiobookshelf, Kavita
- home automation: Home Assistant, openHAB
- network-wide ad and tracker blocking: Pi-hole, AdGuard Home
- password managers: Vaultwarden, Bitwarden
- file sync, cloud and document storage: Nextcloud, ownCloud, Syncthing, Paperless-ngx, Immich
- git hosting and code forges: GitLab, Gitea, Forgejo
- CMS, blogging and wikis: WordPress, Ghost, DokuWiki
- social networks and chat: Mastodon, Mattermost, Matrix Synapse, Rocket.Chat
- web analytics and monitoring: Plausible, Matomo, Uptime Kuma
- feed readers, bookmarks and recipes: FreshRSS, Miniflux, Linkding, Wallabag, Mealie

## In
- Any app listed in awesome-selfhosted, including open-core and source-available ones (Plex, Emby, Mattermost, Ghost, Plausible).
- Bitwarden (and Vaultwarden), GitLab, Mastodon and WordPress, as self-hostable apps. This holds even though they overlap git-hosting-service and cms.
- An app by its project name (Home Assistant, Pi-hole, Nextcloud).
- Apps that are usually run in Docker, since how the app is deployed does not matter.
- Server software run through its own web page: Proxmox, Jenkins. (owner, 2026-12-27)

## Out
- Infrastructure and platform components: Docker, nginx, PostgreSQL. They are not end-user apps, and nginx is a general server daemon.
- Operating systems and hypervisors: Ubuntu Server, TrueNAS, unRAID.
- Hosted-only SaaS with no self-host option: Dropbox, Notion, Slack, Netflix.
- Dedicated game servers such as a Minecraft server, unless they are explicitly added as a separate reading.
- Self-hosting compilers, on-premises enterprise editions (Jira Data Center, Exchange) and personal custom tools.
- Mastodon-style hosted instances (mastodon.social) and other one-off installs. Name the app, not the instance.
- Client apps that only talk to a self-hosted server (the Jellyfin phone app, Bitwarden browser extension).

## Examples
- off-by-one: Nextcloud, Plex, Jellyfin, Pi-hole, Home Assistant
- npe: Vaultwarden, WordPress, Gitea, Mastodon, GitLab
- leak: Immich, Paperless-ngx, Bitwarden, Mattermost, Plausible, Emby
- race: Syncthing, Uptime Kuma, Audiobookshelf, FreshRSS, Miniflux, Navidrome
- heisenbug: Kavita, Mealie, Linkding, Wallabag, DokuWiki
