import Titulo from '../Titulo.jsx';

export default function ComoFunciona() {
  return (
    <section className="bloco" id="como-funciona">
      <div className="wrap">
        <div className="rotulo surge">Como funciona</div>
        <Titulo className="surge">
          Da matéria-prima à entrega <span className="cinza">num só sistema</span>
        </Titulo>
        <div className="passos">
          <article className="passo surge luz">
            <div className="ilu">
              <div className="ficha">
                <div className="cab">
                  <span>Brownie · ficha técnica</span>
                  <span className="mono" style={{ color: 'var(--ink3)' }}>
                    1 un
                  </span>
                </div>
                <div className="l">
                  <span>Farinha de trigo</span>
                  <b>0,08 kg</b>
                </div>
                <div className="l">
                  <span>Cacau 50%</span>
                  <b>0,03 kg</b>
                </div>
                <div className="l">
                  <span>Açúcar</span>
                  <b>0,06 kg</b>
                </div>
                <div className="tot">
                  <span>Custo por unidade</span>
                  <span>R$ 2,74</span>
                </div>
              </div>
            </div>
            <div className="rotulo num">01 · Cadastre</div>
            <h3>Matéria-prima e ficha técnica</h3>
            <p>Diga o que cada produto leva. O sistema calcula o custo de cada unidade e quanto sai do estoque a cada produção.</p>
          </article>
          <article className="passo surge luz">
            <div className="ilu">
              <div className="lojas">
                <div className="loja">NU</div>
                <div className="fio" />
                <div className="cubo">
                  <img src="/logo.svg" alt="" width="40" height="38" style={{ filter: 'brightness(0) invert(1)' }} />
                </div>
                <div className="fio" style={{ transform: 'scaleX(-1)' }} />
                <div className="loja">ML</div>
              </div>
            </div>
            <div className="rotulo num">02 · Conecte</div>
            <h3>Suas lojas, sem digitar pedido</h3>
            <p>Ligue a Nuvemshop, a Shopify, o Mercado Livre ou a sua API. Os pedidos pagos entram sozinhos na fila de produção.</p>
          </article>
          <article className="passo surge luz">
            <div className="ilu">
              <div className="registro">
                <div className="mov" style={{ animation: 'none' }}>
                  <span className="tg prd">PRD</span>
                  <div className="tx">
                    <div>Produção · Brownie</div>
                    <div>Lote L-0108 · 16 un</div>
                  </div>
                </div>
                <div className="mov" style={{ animation: 'none', opacity: '.6' }}>
                  <span className="tg ent">SAÍ</span>
                  <div className="tx">
                    <div>Baixa automática</div>
                    <div>Farinha −1,28 kg · Cacau −0,48 kg</div>
                  </div>
                </div>
                <span className="btn-reg">+ Registrar produção</span>
              </div>
            </div>
            <div className="rotulo num">03 · Produza</div>
            <h3>Registre e o estoque se ajusta</h3>
            <p>Cada lote registrado baixa a matéria-prima da ficha técnica. Quando algo chega ao mínimo, você recebe o aviso de compra.</p>
          </article>
          <article className="passo surge luz">
            <div className="ilu">
              <div className="kanban">
                <span className="viaja" aria-hidden="true" />
                <div>
                  <div className="h">
                    <span>Na fila</span>
                    <span>4</span>
                  </div>
                  <i />
                  <i />
                  <i />
                </div>
                <div>
                  <div className="h">
                    <span>Produzindo</span>
                    <span>2</span>
                  </div>
                  <i className="az" />
                  <i />
                </div>
                <div>
                  <div className="h">
                    <span>Enviado</span>
                    <span>7</span>
                  </div>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
            <div className="rotulo num">04 · Entregue</div>
            <h3>Cada pedido com prazo e destino</h3>
            <p>Acompanhe os pedidos da fila até o envio. O estoque liberado volta para as lojas como quantidade disponível.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
