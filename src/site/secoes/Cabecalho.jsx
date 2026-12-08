import { useEffect, useRef, useState } from 'react';
import { estaLogado } from '../util.js';

const LINKS = [['#como-funciona', 'Como funciona'], ['#recursos', 'Recursos'], ['#planos', 'Planos'], ['#duvidas', 'Dúvidas']];

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const barra = useRef(null);
  const entrar = estaLogado() ? ['/app', 'Abrir o sistema'] : ['/entrar', 'Entrar'];

  // Borda ao rolar e barra de progresso da página.
  useEffect(() => {
    let pedido = false;
    const atualiza = () => {
      pedido = false;
      setRolou(scrollY > 8);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (barra.current) barra.current.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0).toFixed(4) + ')';
    };
    const onScroll = () => { if (!pedido) { pedido = true; requestAnimationFrame(atualiza); } };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', atualiza);
    atualiza();
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', atualiza); };
  }, []);

  return (
    <header className={'nav' + (rolou ? ' rolou' : '')} id="nav">
      <div className="progresso" ref={barra} aria-hidden="true" />
      <div className="wrap">
        <a className="marca" href="#topo" aria-label="Stocka, início">
          <img className="marca-ico" src="/logo.svg" alt="" width="28" height="28" /> <span className="marca-txt">Stocka</span>
        </a>
        <nav className="links" aria-label="Seções">
          {LINKS.map(([href, t]) => <a key={href} href={href}>{t}</a>)}
        </nav>
        <div className="nav-acoes">
          <a className="btn btn-2 btn-sm" href={entrar[0]}>{entrar[1]}</a>
          <a className="btn btn-1 btn-sm" href="/criar-conta">Comece grátis</a>
          <button className="menu-btn" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto} aria-controls="gaveta" onClick={() => setAberto(a => !a)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M5 9h14M5 15h14" />
            </svg>
          </button>
        </div>
      </div>
      <div className={'gaveta' + (aberto ? ' aberta' : '')} id="gaveta" onClick={e => { if (e.target.closest('a')) setAberto(false); }}>
        {LINKS.map(([href, t]) => <a key={href} href={href}>{t}</a>)}
        <a className="btn btn-2" href={entrar[0]}>{entrar[1]}</a>
      </div>
    </header>
  );
}
