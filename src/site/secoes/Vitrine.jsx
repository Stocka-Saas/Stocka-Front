import Titulo from '../Titulo.jsx';

export default function Vitrine() {
  return (
    <section className="vitrine">
      <div className="wrap">
        <div className="rotulo surge">Feito para quem produz</div>
        <Titulo className="surge">
          Cada unidade pedida <span className="cinza">sabe para onde vai</span>
        </Titulo>
      </div>
      <div className="chips" aria-hidden="true">
        <div className="chips-trilho">
          <span>Fila de produção</span>
          <span>Baixa automática</span>
          <span>Estoque mínimo</span>
          <span>Ficha técnica</span>
          <span>Custo por unidade</span>
          <span>Margem mínima</span>
          <span>Pedidos das lojas</span>
          <span>Avisos por e-mail</span>
          <span>Equipe com funções</span>
          <span>Relatórios em planilha</span>
          <span>Fila de produção</span>
          <span>Baixa automática</span>
          <span>Estoque mínimo</span>
          <span>Ficha técnica</span>
          <span>Custo por unidade</span>
          <span>Margem mínima</span>
          <span>Pedidos das lojas</span>
          <span>Avisos por e-mail</span>
          <span>Equipe com funções</span>
          <span>Relatórios em planilha</span>
        </div>
      </div>
      <div className="wrap">
        <div className="destaque surge" id="destaque">
          <div className="txt">
            <div className="rotulo">Painel</div>
            <h3>O dia da fábrica em uma tela</h3>
            <p>
              Quanto foi produzido, quanto falta entregar e o que precisa comprar. Sem planilha, sem caderno e sem perguntar para ninguém.
            </p>
            <a className="btn btn-1" href="/criar-conta">
              Criar minha conta
            </a>
          </div>
          <div className="medidor">
            <svg viewBox="0 0 240 140" aria-hidden="true">
              <path d="M20 125a100 100 0 01200 0" fill="none" stroke="#22252E" strokeWidth="12" strokeLinecap="round" />
              <path
                className="arco"
                id="arco"
                d="M20 125a100 100 0 01200 0"
                fill="none"
                stroke="#6F8FE8"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="314.2"
                strokeDashoffset="314.2"
              />
            </svg>
            <div className="num">
              <b id="pct">0%</b>
              <span>das unidades pedidas já entregues</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
