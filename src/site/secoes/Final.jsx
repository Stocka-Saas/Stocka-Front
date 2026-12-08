import { useEffect, useState } from 'react';
import Titulo from '../Titulo.jsx';
import { reduzMovimento } from '../util.js';

const ETAPAS = ['Criando a conta…', 'Cadastrando matéria-prima…', 'Montando a ficha técnica…', 'Registrando a produção…'];

export default function Final() {
  // Quantas etapas aparecem concluídas; o ciclo volta a zero depois da última.
  const [feitas, setFeitas] = useState(() => (reduzMovimento() ? ETAPAS.length : 0));
  useEffect(() => {
    if (reduzMovimento()) return;
    let e = 0;
    const t = setInterval(() => { setFeitas(e % (ETAPAS.length + 1)); e++; }, 900);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="final">
      <Titulo className="surge">Organize a produção ainda hoje</Titulo>
      <p className="surge">Crie a conta, cadastre a matéria-prima e registre a primeira produção em poucos minutos.</p>
      <div className="ctas surge">
        <a className="btn btn-1" href="/criar-conta">Comece grátis</a>
        <a className="btn btn-2" href="/entrar">Já tenho conta</a>
      </div>
      <div className="etapas" aria-hidden="true">
        {ETAPAS.map((t, i) => <span key={t} className={i < feitas ? 'ok' : undefined}>{t}</span>)}
      </div>
    </section>
  );
}
