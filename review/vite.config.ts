// The review surface (`npm run review`, http://127.0.0.1:4871): docs/review-sheets.md, "The review surface".
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { reviewApi } from './server';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '..');

export default defineConfig({
  root: here,
  plugins: [reviewApi(repo)],
  server: { host: '127.0.0.1', port: 4871, strictPort: true, open: false, fs: { allow: [repo] } },
  clearScreen: false,
});
