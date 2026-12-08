import { createRoot } from 'react-dom/client';

const routes = {
  '/': { load: () => import('./site/Site.jsx') },
  '/app': { title: 'Stocka', load: () => import('./app/App.jsx') },
  '/entrar': { title: 'Entrar · Stocka', load: () => import('./conta/Conta.jsx') },
  '/criar-conta': { title: 'Criar conta · Stocka', load: () => import('./conta/Conta.jsx') },
  '/termos': { title: 'Termos de uso · Stocka', load: () => import('./legal/Termos.jsx') },
  '/privacidade': { title: 'Política de privacidade · Stocka', load: () => import('./legal/Privacidade.jsx') },
};

function redirect(path) {
  const { search, hash } = location;
  const query = new URLSearchParams(search);
  if (path === '/') {
    if (query.has('criar')) return '/criar-conta';
    if (query.has('entrar')) return '/entrar';
    if (query.has('recuperar') || hash.startsWith('#google') || hash.startsWith('#esqueci')) return '/entrar' + search + hash;
    if (['convite', 'nuvem-instalar', 'nuvem', 'loja', 'pagamento'].some(key => query.has(key))) return '/app' + search + hash;
  }
  if (path === '/app' && !search && !hash) {
    try {
      if (!localStorage.getItem('estoque_token') && !sessionStorage.getItem('estoque_nuvem_instalar')) return '/entrar';
    } catch {
      // O formulário do aplicativo continua disponível com o armazenamento bloqueado.
    }
  }
  return null;
}

function preparePage(path) {
  if (path === '/') return setThemeColor('#08090C');
  if (path === '/entrar' || path === '/criar-conta') {
    setThemeColor('#ffffff', '(prefers-color-scheme: light)');
    setThemeColor('#121213', '(prefers-color-scheme: dark)');
    return;
  }
  if (path === '/app') {
    let theme;
    try { theme = localStorage.getItem('estoque_theme'); } catch {}
    if (theme !== 'dark' && theme !== 'light') theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
  }
}

function setThemeColor(content, media) {
  const meta = document.createElement('meta');
  meta.name = 'theme-color';
  meta.content = content;
  if (media) meta.media = media;
  document.head.append(meta);
}

async function start() {
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const target = redirect(path);
  if (target) {
    location.replace(target);
    return;
  }
  const root = createRoot(document.getElementById('root'));
  if (!Object.hasOwn(routes, path)) {
    document.title = 'Página não encontrada · Stocka';
    root.render(<main><h1>Página não encontrada</h1><a href="/">Voltar ao Stocka</a></main>);
    return;
  }
  const { title, load } = routes[path];
  if (title) document.title = title;
  preparePage(path);
  const { default: Page } = await load();
  root.render(<Page />);
}

void start();
