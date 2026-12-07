# Head-recall probe: npm-command (Name an npm command)

Head (9 probe answers with >= 1000 monthly Wikipedia views; probe written by claude-sonnet-5-5): 100% playable, bar 80%. All depths: 59 of 66 real probe answers are playable (89%); 0 only in the Inbox; 7 new ones added to the Inbox; 0 probe answers judged not members (out of scope or not real).

## Misses by sub-kind
- install and dependency management: shrinkwrap
- registry and publishing: star, unstar
- removed and joke commands: xmas, set-script, bin, hook

## Inbox only (rejected in play until promoted)

## Judged
- shrinkwrap (×1): **to the Inbox** as shrinkwrap (race): npm shrinkwrap was a real subcommand (lockfile creation), later folded into package-lock handling but still documented.
- star (×1): **to the Inbox** as star (race): npm star is a registry subcommand listed in the docs for favoriting packages.
- unstar (×1): **to the Inbox** as unstar (race): npm unstar is the documented counterpart that removes a star from a package.
- xmas (×1): **to the Inbox** as xmas (heisenbug): xmas is a joke npm command, named explicitly in the scope's In list.
- set-script (×1): **to the Inbox** as set-script (heisenbug): npm set-script was a real command later removed, listed in the scope's removed commands.
- bin (×1): **to the Inbox** as bin (heisenbug): npm bin was a real command (prints the bin folder) later removed, listed in the scope.
- hook (×1): **to the Inbox** as hook (heisenbug): npm hook was a real registry-hook management command, later removed, listed in the scope.

## Covered
- install
- ci
- uninstall
- update
- link
- dedupe
- prune
- rebuild
- install-test
- install-ci-test
- run
- start
- test
- stop
- restart
- exec
- explore
- init
- version
- pkg
- edit
- root
- prefix
- publish
- unpublish
- deprecate
- pack
- dist-tag
- undeprecate
- owner
- access
- team
- org
- login
- logout
- whoami
- token
- profile
- list
- outdated
- search
- view
- diff
- docs
- bugs
- repo
- explain
- query
- ping
- audit
- doctor
- sbom
- config
- help
- cache
- get
- set
- completion
- help-search
