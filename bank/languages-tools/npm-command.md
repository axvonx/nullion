# Name an npm command
id: npm-command · domain: languages-tools · status: approved
> A subcommand of the npm CLI (install, run, init, publish, ci, audit), current or removed, with built-in aliases like i, but not npm packages, npx, or scripts defined in package.json.

## Off-by-one
- init | innit | create | npm init (auto)
- run | run-script | npm run | npm run-script (auto)
- start | npm start (auto)
- test | tst | npm test (auto)
- install | add | isntall | npm install | npm i (auto)
- uninstall | remove | unlink | npm uninstall | npm rm (auto)
- update | upgrade | npm update | npm up (auto)

## Null pointer exception
- audit | npm audit (auto)
- ci | clean-install | install-clean | npm ci (auto)
- link (auto)
- list | npm list | npm ls (auto)
- version | npm version (auto)
- cache (auto)
- config | npm config (auto)
- exec (auto)
- help | npm help (auto)
- login | adduser | signin | npm login (auto)
- outdated | npm outdated (auto)
- ping (auto)
- publish | npm publish (auto)
- restart | npm restart (auto)
- search | find | npm search (auto)
- stop | npm stop (auto)
- view | info | show (auto)
- whoami | npm whoami (auto)
- diff (auto)
- pack (auto)
- patch (auto)
- prune (auto)
- rebuild (auto)

## Memory leak
- docs (auto)
- logout | npm logout (auto)
- repo (auto)
- set (auto)
- bugs | issues (auto)

## Race condition
- shrinkwrap (auto)
- star (auto)
- unstar (auto)

## Heisenbug
- approve-scripts (auto)
- deny-scripts (auto)
- find-dupes | dupes (auto)
- help-search (auto)
- install-ci-test | cit (auto)
- install-scripts (auto)
- sbom (auto)
- undeprecate (auto)
- completion (auto)
- doctor (auto)
- fund (auto)
- token (auto)
- access (auto)
- dedupe | ddp (auto)
- deprecate (auto)
- dist-tag (auto)
- edit (auto)
- explain | why (auto)
- explore (auto)
- get (auto)
- install-test (auto)
- org (auto)
- owner (auto)
- pkg (auto)
- prefix (auto)
- profile (auto)
- query (auto)
- root (auto)
- team (auto)
- xmas (auto)
- set-script (auto)
- bin (auto)
- hook (auto)

## Bit Flip
- unpublish
  note: In March 2016 Azer Koçulu used it to pull left-pad, 11 lines of code, broke builds across the JavaScript world, and got npm to restrict the command.
