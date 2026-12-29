// Import boundaries, checked by src/architecture.test.ts (so `npm test` and the deploy fail on a new
// violation). Run by hand with `npx depcruise src`.
//
// Every exception below is a known, accepted import with a reason. Add one only on purpose: the
// point of this file is that drift fails red instead of accumulating unseen.
const TEST = '(\\.test\\.ts$|^src/test-support/)';

module.exports = {
  forbidden: [
    {
      name: 'core-is-innermost',
      comment: 'src/core holds the game rules everything else builds on; it imports only itself and src/math.',
      severity: 'error',
      from: { path: '^src/core/', pathNot: TEST },
      to: {
        path: '^src/(?!core/|math/)',
        // modes.ts reads its mode names and blurbs from the writing files (src/text.ts is DOM-free).
        pathNot: '^src/text\\.ts$',
      },
    },
    {
      name: 'math-imports-nothing',
      comment: 'src/math is sums, free of the game: any folder may use it, so it uses none.',
      severity: 'error',
      from: { path: '^src/math/', pathNot: TEST },
      to: { path: '^src/(?!math/)|node_modules' },
    },
    {
      name: 'game-no-presentation',
      comment: 'src/game is rules and state, free of DOM code; it must not reach into UI, rendering, audio or debug.',
      severity: 'error',
      from: {
        path: '^src/game/',
        // The Card Catalog's entries are defined by the art: which critters, libraries and topic
        // props exist, and each layer's family. Moving that data out of the art modules is a
        // possible future refactor, not drift.
        pathNot: [TEST, '^src/game/catalog\\.ts$', '^src/game/catalog-registry\\.ts$'],
      },
      to: { path: '^src/(ui|render|debug|audio|layers)/|^src/main\\.ts$' },
    },
    {
      name: 'world-does-not-know-the-ui',
      comment: 'The UI is drawn over the world and drives it, never the other way round. What both draw with lives in src/pixel, what tells a layer in src/layers.',
      severity: 'error',
      from: { path: '^src/(render|audio|layers)/', pathNot: TEST },
      to: { path: '^src/ui/' },
    },
    {
      name: 'pixel-is-shared',
      comment: 'src/pixel is what the UI and the world both draw with (letters, sprites, the page zoom), so it knows neither.',
      severity: 'error',
      from: { path: '^src/pixel/', pathNot: TEST },
      to: { path: '^src/(?!pixel/|core/|math/|palette\\.ts$)' },
    },
    {
      name: 'prod-no-test-code',
      comment: 'Shipped code never imports tests or test support.',
      severity: 'error',
      from: { pathNot: TEST },
      to: { path: TEST },
    },
    {
      name: 'no-runtime-cycles',
      comment: 'Import cycles through runtime imports (type-only cycles are erased at compile time and allowed).',
      severity: 'error',
      from: {},
      to: { circular: true, viaOnly: { dependencyTypesNot: ['type-only'] } },
    },
  ],
  options: {
    // TypeScript 7 lacks the compiler API dependency-cruiser needs, so it parses with swc.
    parser: 'swc',
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '\\.(css|md|png|wav|svg)$|^src/.*\\.d\\.ts$' },
  },
};
