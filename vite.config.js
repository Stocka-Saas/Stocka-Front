import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Backend (API) usado no desenvolvimento. Troque com BACKEND_URL=https://... npm run dev
const BACKEND = process.env.BACKEND_URL || 'http://127.0.0.1:3333';

const proxy = Object.fromEntries(['/api', '/integracoes', '/pagamentos', '/v1', '/fotos'].map(p => [p, { target: BACKEND, changeOrigin: true }]));

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
});
