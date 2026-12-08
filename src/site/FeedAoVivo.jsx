import { useEffect, useState } from 'react';
import { reduzMovimento } from './util.js';

// Movimentações "ao vivo" da janela de exemplo, com o mesmo visual do sistema.
const MOVS = [
  ['PRD', 'Produção · Brownie', 'Lote L-0108 · 16 un'],
  ['VND', 'Venda · Pão de mel', 'Nuvemshop · 6 un · R$ 42,00'],
  ['ENT', 'Entrada · Ovos', '+60 un'],
  ['PRD', 'Produção · Cookie', 'Lote L-0109 · 24 un'],
  ['VND', 'Venda · Bolo de pote', 'Mercado Livre · 2 un · R$ 19,00'],
  ['ENT', 'Entrada · Cacau 50%', '+5 kg'],
];

const hora = min => {
  const d = new Date(Date.now() - (6 - min) * 60000);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
};
const item = k => { const [tag, t, sub] = MOVS[k % MOVS.length]; return { id: k, tag, t, sub, hora: hora(k + 1) }; };

export default function FeedAoVivo() {
  // Os quatro mais recentes, o mais novo em cima.
  const [lista, setLista] = useState(() => [3, 2, 1, 0].map(item));
  useEffect(() => {
    if (reduzMovimento()) return;
    let k = 4;
    const t = setInterval(() => { if (!document.hidden) { const novo = item(k++); setLista(l => [novo, ...l].slice(0, 4)); } }, 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="ap-feed">
      {lista.map(m => (
        <div className="ap-mov" key={m.id}>
          <span className="tg2">{m.tag}</span>
          <div className="tx"><div>{m.t}</div><div>{m.sub}</div></div>
          <span className="hr">{m.hora}</span>
        </div>
      ))}
    </div>
  );
}
