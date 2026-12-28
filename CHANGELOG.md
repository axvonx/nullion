# Changelog

The game's version lives in `package.json` (read by `src/version.ts`). Semver, `0.x`; the pre-release tag is the
stage. The answer bank has its own derived version (the date of the last commit touching `bank/`), so bank content
gets no lines here from 0.5.0 on; earlier releases list it. The rules are in CLAUDE.md's Version section: each
Unreleased line ends with its bump, `(minor)` or `(patch)`, and `npm run bump` cuts the release. This is the dev log:
player-facing release notes, when they exist, live in `writing/`.

## Unreleased

- World: the marks round the Bounce frog no longer cover the room in gray, and pointing beside it no longer counts as pointing at it: a part a critter has put away is left out of its size. (patch)
