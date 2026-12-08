import { useLayoutEffect, useRef, useState } from 'react';
import Titulo from '../Titulo.jsx';
import { PLANS } from '../util.js';

const fmt = v => v.toLocaleString('pt-BR', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
const CICLOS = [['mensal', 'Mensal'], ['anual', 'Anual', '2 meses grátis']];

export default function Planos() {
  const [ciclo, setCiclo] = useState('anual');
  const [pronto, setPronto] = useState(false);
  const grupo = useRef(null), ind = useRef(null);

  // O indicador desliza até o botão escolhido.
  useLayoutEffect(() => {
    const mexe = () => {
      const b = grupo.current?.querySelector('button.on');
      if (!b || !ind.current) return;
      ind.current.style.width = b.offsetWidth + 'px';
      ind.current.style.transform = 'translateX(' + b.offsetLeft + 'px)';
    };
    mexe();
    setPronto(true);
    addEventListener('resize', mexe);
    document.fonts?.ready.then(mexe);
    return () => removeEventListener('resize', mexe);
  }, [ciclo]);

  return (
    <section className="bloco" id="planos">
      <div className="wrap" style={{ textAlign: 'center' }}>
        <div className="rotulo surge">Planos</div>
        <Titulo className="surge" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
          Comece grátis. <span className="cinza">Assine quando quiser.</span>
        </Titulo>
        <div className={'ciclo' + (pronto ? ' pronto' : '')} ref={grupo} role="group" aria-label="Forma de cobrança">
          <span className="ind" ref={ind} aria-hidden="true" />
          {CICLOS.map(([id, nome, extra]) => (
            <button key={id} type="button" className={ciclo === id ? 'on' : undefined} onClick={() => setCiclo(id)}>
              {nome} {extra && <em>{extra}</em>}
            </button>
          ))}
        </div>
        <div className="planos" style={{ textAlign: 'left' }}>
          {PLANS.map(p => {
            const v = ciclo === 'anual' ? (p.mensal * 10) / 12 : p.mensal;
            return (
              <article key={p.id} className={'plano luz' + (p.destaque ? ' top' : '')}>
                {p.destaque && <span className="fita">Mais escolhido</span>}
                <h3>{p.nome}</h3>
                <p className="desc">{p.desc}</p>
                <div className="preco"><b>R$ {fmt(v)}</b><span>/ mês</span></div>
                <div className="cobra">{ciclo === 'anual' ? `R$ ${fmt(p.mensal * 10)} cobrados por ano` : 'Cobrado todo mês'}</div>
                <a className={'btn ' + (p.destaque ? 'btn-1' : 'btn-2')} href="/criar-conta">Começar com 7 dias grátis</a>
                <ul>
                  {p.features.map(f => (
                    <li key={f}>
                      <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" /></svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <div className="rodape-planos">Pagamento por Pix ou cartão. Sem renovação automática: você paga cada período quando quiser continuar.</div>
      </div>
    </section>
  );
}
