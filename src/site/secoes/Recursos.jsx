import Titulo from '../Titulo.jsx';

export default function Recursos() {
  return (
    <section className="bloco" id="recursos">
      <div className="wrap">
        <div className="rotulo surge">Recursos</div>
        <Titulo className="surge">Tudo o que a sua produção precisa</Titulo>
        <p className="intro surge">Não precisa saber de sistema: o cadastro é guiado passo a passo e um tutorial mostra cada tela.</p>
        <div className="recursos">
          <div className="lista-rec surge">
            <div className="rec">
              <h4>
                <svg viewBox="0 0 24 24">
                  <path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6M8 13h8M8 17h5" />
                </svg>
                Ficha técnica e custo
              </h4>
              <p>O custo de cada produto sai das quantidades e do preço da matéria-prima.</p>
            </div>
            <div className="rec">
              <h4>
                <svg viewBox="0 0 24 24">
                  <path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z" />
                  <path d="M10 20.5h4" />
                </svg>
                Aviso de compra
              </h4>
              <p>Defina o mínimo de cada item e saiba na hora o que comprar.</p>
            </div>
            <div className="rec">
              <h4>
                <svg viewBox="0 0 24 24">
                  <path d="M4 19l6-6 4 4 6-8" />
                  <path d="M15 9h5v5" />
                </svg>
                Margem e preço sugerido
              </h4>
              <p>Veja quais produtos estão abaixo da margem mínima e o preço que a cobre.</p>
            </div>
            <div className="rec">
              <h4>
                <svg viewBox="0 0 24 24">
                  <path d="M9 7H7a4 4 0 000 8h2M15 7h2a4 4 0 010 8h-2M8.5 11h7" />
                </svg>
                Pedidos das lojas
              </h4>
              <p>Pedidos pagos entram na fila; o estoque liberado volta para os anúncios pelo SKU.</p>
            </div>
          </div>
          <div className="painel-rec surge luz">
            <div className="prod-l cab">
              <span>Produto</span>
              <span>Custo</span>
              <span>Preço</span>
              <span>Margem</span>
            </div>
            <div className="prod-l">
              <span>Brownie</span>
              <span>R$ 2,74</span>
              <span>R$ 9,00</span>
              <span className="m">70%</span>
            </div>
            <div className="prod-l">
              <span>Pão de mel</span>
              <span>R$ 3,10</span>
              <span>R$ 7,00</span>
              <span className="m">56%</span>
            </div>
            <div className="prod-l">
              <span>Bolo de pote</span>
              <span>R$ 6,90</span>
              <span>R$ 9,50</span>
              <span className="m ruim">27%</span>
            </div>
            <div className="prod-l">
              <span>Cookie</span>
              <span>R$ 1,85</span>
              <span>R$ 5,00</span>
              <span className="m">63%</span>
            </div>
            <div className="sugerido">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#9DB4F0"
                strokeWidth="1.8"
                strokeLinecap="round"
                style={{ flexShrink: '0' }}
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5M12 16.5v.1" />
              </svg>
              <span>
                Bolo de pote está abaixo da margem mínima de 30%. Preço sugerido:{' '}
                <b style={{ color: '#fff', fontWeight: '500' }}>R$ 9,86</b>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
