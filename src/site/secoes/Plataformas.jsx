import Titulo from '../Titulo.jsx';

export default function Plataformas() {
  return (
    <section className="bloco">
      <div className="wrap">
        <div className="rotulo surge">Em todo lugar</div>
        <Titulo className="surge">
          Um sistema. <span className="cinza">Computador, celular e avisos.</span>
        </Titulo>
        <div className="plataformas">
          <article className="plat surge luz">
            <div className="topo">
              <h3>Computador</h3>
              <span className="mono">navegador</span>
            </div>
            <p>Abra no navegador e use. Nada para instalar nem atualizar.</p>
            <div className="tela">
              <div
                style={{
                  width: '80%',
                  height: '110px',
                  borderRadius: '8px',
                  border: '1px solid var(--line2)',
                  display: 'grid',
                  gridTemplateColumns: '28px 1fr',
                  overflow: 'hidden',
                }}
              >
                <div style={{ background: '#0B0C10', borderRight: '1px solid var(--line2)' }} />
                <div style={{ padding: '8px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '5px', alignContent: 'start' }}>
                  <i style={{ height: '26px', borderRadius: '4px', background: 'var(--navy)' }} />
                  <i style={{ height: '26px', borderRadius: '4px', background: '#22252E' }} />
                  <i style={{ height: '26px', borderRadius: '4px', background: '#22252E' }} />
                  <i style={{ gridColumn: '1/-1', height: '52px', borderRadius: '4px', background: '#1A1D25' }} />
                </div>
              </div>
            </div>
          </article>
          <article className="plat surge luz">
            <div className="topo">
              <h3>Celular</h3>
              <span className="mono">qualquer tela</span>
            </div>
            <p>Registre a produção no chão da fábrica, direto do celular.</p>
            <div className="tela">
              <div className="cel">
                <i className="az" />
                <i />
                <i style={{ width: '70%' }} />
                <i />
                <div className="pilula">
                  <b />
                  <b />
                  <b />
                  <b />
                </div>
              </div>
            </div>
          </article>
          <article className="plat surge luz">
            <div className="topo">
              <h3>Avisos</h3>
              <span className="mono">sino e e-mail</span>
            </div>
            <p>Saiba de pedidos novos, atrasos e compras sem ficar olhando a tela.</p>
            <div className="tela">
              <div className="notif">
                <span className="ic">CMP</span>
                <div>
                  <div>Cacau 50% chegou ao mínimo</div>
                  <div>3,2 kg em estoque · comprar</div>
                </div>
              </div>
              <div className="notif">
                <span className="ic">PED</span>
                <div>
                  <div>Novo pedido</div>
                  <div></div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
