const backendUrl = process.env.BACKEND_URL?.trim();
if (!backendUrl) throw new Error('Configure BACKEND_URL na Vercel com a URL HTTPS do backend no Render.');

const backend = new URL(backendUrl);
if (backend.protocol !== 'https:' || backend.pathname !== '/' || backend.username || backend.password || backend.search || backend.hash) {
  throw new Error('BACKEND_URL deve conter apenas a origem HTTPS do backend no Render.');
}

const caminhosBackend = ['/api', '/integracoes', '/pagamentos', '/v1', '/fotos'];
const paginas = ['/app', '/entrar', '/criar-conta', '/termos', '/privacidade'];

export const config = {
  framework: null,
  installCommand: 'npm ci --include=dev',
  buildCommand: 'npm run build',
  outputDirectory: 'dist',
  redirects: [{ source: '/app/', destination: '/app', permanent: false }],
  rewrites: [
    ...caminhosBackend.map(path => ({ source: path + '/:path*', destination: backend.origin + path + '/:path*' })),
    ...paginas.map(path => ({ source: path, destination: '/index.html' })),
  ],
  headers: [{
    source: '/(.*)',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
    ],
  }],
};
