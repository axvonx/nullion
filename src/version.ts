import { enforce } from '#src/core/enforce';

/**
 * What build this is. The one source is package.json's `version` (semver; a pre-release tag is the stage, e.g.
 * `0.1.0-alpha`); bump it there and note the release in CHANGELOG.md. Shown on the title screen, in Settings and at
 * the foot of the end card, and in the browser console as `nullion.version`.
 */
export const VERSION: string = __APP_VERSION__;

const m = /^(\d+)\.(\d+)\.(\d+)(?:-([a-z]+)(?:\.\d+)?)?$/.exec(VERSION);
enforce(m, `package.json version ${VERSION} is not semver with an optional stage (0.1.0-alpha)`);

/** The release stage: a pre-release tag, or "stable" for a plain version (1.0.0 and on). */
export const STAGE: string = m[4] ?? 'stable';

/** How the game names itself in one short line: "nullion v0.1.0-alpha". */
export const VERSION_LABEL = `nullion v${VERSION}`;

/** The repository, for links to the exact bank a build carries. */
export const REPO_URL = 'https://github.com/axvonx/nullion';

/**
 * The answer bank's version, separate from the game's: the bank ships with every build but changes far more often,
 * so it is the date of the last commit touching bank/ (derived at build time, never bumped by hand), with that
 * commit's hash to tell same-day banks apart. `+dirty` marks a build with uncommitted bank edits.
 */
export const BANK = __BANK_VERSION__;
enforce(/^\d{4}-\d{2}-\d{2}$/.test(BANK.date), `bank date ${BANK.date} is not YYYY-MM-DD`);
enforce(/^[0-9a-f]{40}$/.test(BANK.sha), `bank sha ${BANK.sha} is not a full commit hash`);

/** "bank 2026-11-30", or "bank 2026-11-30+dirty". */
export const BANK_LABEL = `bank ${BANK.date}${BANK.dirty ? '+dirty' : ''}`;

/** The bank exactly as this build has it (the commit; uncommitted edits aside). */
export const BANK_URL = `${REPO_URL}/tree/${BANK.sha}/bank`;

/** Game and bank in one line, for reports: "v0.5.0-alpha · bank 2026-11-30 (3fa9c1d)". */
export const BUILD_LINE = `v${VERSION} · ${BANK_LABEL} (${BANK.sha.slice(0, 7)})`;
