/** package.json's version, injected by vite.config.ts. Read it through src/version.ts. */
declare const __APP_VERSION__: string;

/** The answer bank's version (last commit touching bank/), injected by vite.config.ts. Read it through src/version.ts. */
declare const __BANK_VERSION__: { date: string; sha: string; dirty: boolean };
