import { fileURLToPath } from 'node:url';
import { defineConfig } from '@playwright/test';

const backend = process.env.STOCKA_E2E_BACKEND_DIR || fileURLToPath(new URL('../stocka-backend', import.meta.url));
const api = 'http://127.0.0.1:3373';
const app = 'http://127.0.0.1:5177';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: app, viewport: { width: 1340, height: 900 } },
  webServer: [
    {
      command: 'node server.mjs',
      cwd: backend,
      url: api + '/health',
      env: {
        NODE_ENV: 'test',
        HOST: '127.0.0.1',
        PORT: '3373',
        PUBLIC_ORIGIN: app,
        DATABASE_URL: '',
        DATABASE_FILE: ':memory:',
        STOCKA_DEMO: '1',
        STOCKA_JOBS: '0',
        RESEND_API_KEY: '',
        ABACATEPAY_API_KEY: '',
      },
    },
    {
      command: 'npm run dev -- --host 127.0.0.1 --port 5177 --strictPort',
      url: app,
      env: { BACKEND_URL: api },
    },
  ],
});
