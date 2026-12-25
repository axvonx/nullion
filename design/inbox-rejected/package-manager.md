# Rejected from the package-manager Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- fpm (suggested: leak) — fpm builds packages in various formats; it's a packaging tool, not a manager.
- Maven (suggested: leak) — Maven is a build system, excluded by scope.
- Package Control (suggested: race) — Package Control is an editor plugin manager for Sublime Text.
- ProGet | ProGet by Inedo (suggested: leak) — ProGet is a package repository server (registry), which is out of scope.
- Ubuntu Software Center (suggested: race) — It is an app store GUI, which is out of scope.
- Gleam (suggested: race) — Gleam is a programming language, not a package manager.
- Packagist | packagist.org (suggested: leak) — Packagist is a registry; the manager is Composer.
- sbt (suggested: leak) — sbt is a build tool; scope excludes build systems like Gradle, Maven.

## 2026-12-07

- SDKMAN! (suggested: leak) — SDKMAN installs SDKs/toolchains, a version manager like asdf; out of scope.
- TeX Live (suggested: race) — TeX Live is a TeX distribution, not a package manager itself (tlmgr is).
- pkcon (suggested: race) — pkcon is a PackageKit client binary; name PackageKit instead.
- Dependabot (suggested: leak) — Dependabot is an update bot, not a package manager.
- ProGet (suggested: race) — ProGet is a package repository server/registry, not a manager.
- App Store (suggested: leak) — App stores are explicitly out of scope.
- choosenim (suggested: race) — choosenim is a Nim version manager; out of scope.
- go get (suggested: race) — go get is a subcommand; name would be Go modules.
- vim-plug (suggested: race) — vim-plug is an editor plugin manager; explicitly out of scope.
- Yarn / npm (suggested: off-by-one) — Combined 'Yarn / npm' pair of two separate managers, not one answer; name each separately.

## 2026-12-07

- Cygwin (suggested: leak) — Cygwin is a Unix-like environment; its manager is setup.exe/apt-cyg, not Cygwin itself.
- Application Packaging Standard (suggested: heisenbug) — Application Packaging Standard is a specification, not a manager.
- Deno (suggested: leak) — Deno is a JavaScript runtime, not a package manager.

## 2026-12-18

- Leiningen (suggested: leak) — Clojure build tool; scope excludes build systems that fetch dependencies.
- RepoFlow (suggested: heisenbug) — Artifact repository server, i.e. a registry; scope excludes registries.
- Cygwin Package Manager | Cygwin 's package manager (suggested: race) — A description, not a name; the manager is Cygwin setup.
- OST (suggested: heisenbug) — Listed as an ecosyste.ms registry; registries are out of scope.
- EDOS (suggested: heisenbug) — EDOS was a research project on dependency checking, not a package manager.
- GNOME Software (suggested: race) — Graphical app-store front end; scope excludes app stores.
- Software Updater (suggested: race) — Ubuntu's update GUI only applies updates; not a package manager.

## 2026-12-22

- #inqlude (suggested: heisenbug) — Inqlude is a Qt library archive, a registry; '#' is a markdown artifact

## 2026-12-25

- Zebra (suggested: race) — the precision check: Zebra is a routing daemon, not a package manager. The Wikipedia hits are a programming language and namesakes, so this is unsupported by evidence.
