# Scope: Name a git hosting service
id: git-hosting-service · by: claude (draft: the owner may veto any line)

A service, or the self-hosted software behind one, that stores git repositories and serves them to people and tools over the network. The prompt covers hosted forges run by companies and communities, software you install on your own server, and older or niche systems that once served git. It does not cover git itself, its client tools, or the features a forge adds on top of hosting.

## Sub-kinds
- hosted forges: GitHub, GitLab.com, Bitbucket, SourceForge, Codeberg, SourceHut
- self-hosted forge software: GitLab CE/EE, Gitea, Forgejo, Gogs, Phorge (the Phabricator fork), RhodeCode
- code-review hosts: Gerrit, Phabricator, Review Board
- git-only servers: Gitolite, Gitosis, git-daemon (serve repositories with no web UI)
- cloud and enterprise: AWS CodeCommit, Azure Repos, Google Cloud Source Repositories, Assembla
- community and research forges: Savannah, Pagure, Launchpad, Apache Allura
- historical: Gitorious, Google Code (once git and Mercurial hosting), Fedora's Pagure
- hosts that serve git among other VCSs: Bitbucket (once Mercurial too), Kallithea

## In
- Any hosted or self-hosted service whose main job is storing and serving git repositories, current or historical.
- Forge software named by its project name when people say they host on it (Gitea, Forgejo, GitLab CE).
- Services that host git alongside other version control systems, when git hosting is one of their named jobs.

## Out
- git itself and its client programs or GUIs (git, git-lfs, gh, GitKraken, SourceTree, hub).
- Protocols and transports (ssh, https, git://).
- Forge features and products: pull requests, merge requests, CI runners, GitHub Pages, GitHub Actions, wikis, issue trackers.
- Repository, organisation or instance names: torvalds/linux, a company's GitHub org, a single project's repository.
- Read-only viewers that do not host (gitweb, cgit, gitk).
- Package registries (npm, PyPI, crates.io, Docker Hub, Maven Central).
- Hosts with no git role (Subversion-only hosts, Mercurial-only hosts).
- Generic cloud storage (Dropbox, Google Drive, S3) even when people push code to them.

## Examples
- off-by-one: GitHub, GitLab, Bitbucket, Codeberg
- npe: Gitea, Forgejo, Gogs, SourceHut
- leak: Gitolite, Phabricator, Gerrit, SourceForge
- race: Savannah, Pagure, Gitorious, Assembla
- heisenbug: Launchpad, RhodeCode, Apache Allura
