# Rejected from the build-tool Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- TeamCity (suggested: leak) — TeamCity is a CI server, excluded by scope.
- Bazelisk (suggested: leak) — Bazelisk is a launcher wrapper that fetches Bazel, not a build tool itself.

## 2026-12-18

- Open Build Service (suggested: heisenbug) — Hosted package-build service, like CI services; out of scope
- Incredibuild (suggested: race) — Distributed compile accelerator like distcc; doesn't drive builds from descriptions

## 2026-12-23

- west (suggested: heisenbug) — Zephyr meta-tool for repo management; build command just wraps CMake/Ninja.

## 2026-12-25

- Yocto Project (suggested: leak) — the precision check: Yocto Project is an umbrella project for building embedded Linux distributions, not a single build tool; its build engine is BitBake (the actual build tool), so Yocto is not a named program that drives builds. Listed in Wikipedia's Build automation category, but that shows existence, not scope fit. If kept, tier would be race or heisenbug, not leak.
