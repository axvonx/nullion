# Rejected from the ci-service Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- Open Build Service (suggested: heisenbug) — Package build/distribution service for Linux packages, not a CI service per se
- Integrity (suggested: heisenbug) — Vague; no evidence it is a CI service
- Bitbucket (suggested: leak) — Code host; its CI is Bitbucket Pipelines
- GitLab (suggested: off-by-one) — Code host platform; its CI feature is GitLab CI/CD
- Netlify CI (suggested: leak) — Netlify build pipeline is deployment hosting, not a standalone CI

## 2026-12-18

- SourceHut (suggested: race) — Forge platform; its CI counts only as builds.sr.ht.
- CloudBees (suggested: race) — CloudBees is a company; its products (CloudBees CI) are the CI answers, not the vendor.
- FinalBuilder (suggested: race) — FinalBuilder is a build automation tool, not a CI server; scope excludes build tools.

## 2026-12-22

- Duty (suggested: heisenbug) — Duty is a Python task runner, a build tool, not CI.
- Yandex Cloud CI (suggested: race) — No product by that name; describes Yandex Cloud CI/CD tooling.
- buildbot-nix (suggested: heisenbug) — Nix plugin and configuration for Buildbot, not a separate CI service.
- openQA (suggested: race) — Automated OS testing framework, not a CI service.
