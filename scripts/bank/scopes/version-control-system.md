# Scope: Name a version control system
id: version-control-system · by: claude (draft: the owner may veto any line)

A program, or a named design for one, that records the history of a project's files or changes so earlier states can be recovered, compared and combined. Current or historical, free or proprietary, centralised or distributed, named by its program name or its project name when that is how people say it. Not a hosting site, a command in one of these systems, or the general idea of version control.

## Sub-kinds
- centralised: Subversion (svn), CVS, Perforce (Helix Core), IBM ClearCase, Visual SourceSafe
- distributed: git, Mercurial (hg), Bazaar (bzr), Fossil, Monotone, BitKeeper
- patch-theory: Darcs, Pijul
- file-level revision control: SCCS, RCS, TeX-era and early Unix revision tools
- change-set and stacked workflow: Jujutsu (jj), Sapling, Plastic SCM
- change and configuration management: Aegis, Vesta, Codeville
- historical and proprietary: Team Foundation Version Control, PVCS, Clearcase UCM, Starteam

## In
- Any system that stores history for files or changesets, whether or not it is widely used today: Subversion and Monotone count as much as git.
- Systems named by their project or program name (Mercurial, Perforce, Fossil), including commercial and research systems that have a published name.
- Named designs or modes of a system when experts name them as a kind of system, such as Darcs's patch theory or Pijul's patch model.

## Out
- Hosting and review sites and forges: GitHub, GitLab, Bitbucket, SourceForge, Gerrit, Phabricator, Launchpad.
- Client commands, subcommands and plumbing: `svn checkout`, `git rebase`, `git stash`, `hg update`, `git-lfs` (an extension, not a system).
- Concepts and workflow words: commit, branch, merge, rebase, trunk, tag, pull request, changelist.
- Backup, sync and snapshot tools that are not version control: rsync, Dropbox version history, Time Machine, ZFS and Btrfs snapshots, APFS snapshots.
- Diff and merge tools: diff, patch, meld, kdiff3, Beyond Compare.
- Wiki and document revision history: MediaWiki's history, Google Docs version history.
- Config files and repository metadata: `.gitignore`, `.hgrc`, `.svn`, `.git`.
- Version numbering schemes: semantic versioning, CalVer.

## Examples
- off-by-one: git, svn, Mercurial
- npe: CVS, Perforce, Fossil
- leak: RCS, Bazaar, Darcs
- race: Monotone, Jujutsu, Pijul
- heisenbug: SCCS, BitKeeper, Aegis
