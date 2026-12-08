import FeedAoVivo from '../FeedAoVivo.jsx';
export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <a className="selo" href="#lojas">
          <i>Novo</i>
          Pedidos da Nuvemshop, Shopify e Mercado Livre <span aria-hidden="true">→</span>
        </a>
        <h1 aria-label="O controle de produção para sua fábrica e sua equipe">
          <span className="pw" style={{ '--i': '0' }}>
            O
          </span>{' '}
          <span className="pw" style={{ '--i': '1' }}>
            controle
          </span>{' '}
          <span className="pw" style={{ '--i': '2' }}>
            de
          </span>{' '}
          <span className="pw" style={{ '--i': '3' }}>
            <span className="caixa" aria-hidden="true">
              <span className="cx-txt">
                <span className="cx-fantasma">produção</span>
                <span className="cx-digita">
                  <span className="cx-letras">produção</span>
                  <i className="cursor" />
                </span>
              </span>
              <span className="cx-caixa">
                <span className="tag">Produção</span>
                <b />
                <b />
                <b />
                <b />
              </span>
            </span>
          </span>{' '}
          <span className="cinza">
            <span className="pw" style={{ '--i': '4' }}>
              para
            </span>{' '}
            <span className="pw" style={{ '--i': '5' }}>
              sua
            </span>{' '}
            <span className="pw" style={{ '--i': '6' }}>
              <em>fábrica</em>
            </span>{' '}
            <span className="pw" style={{ '--i': '7' }}>
              e
            </span>{' '}
            <span className="pw" style={{ '--i': '8' }}>
              sua
            </span>{' '}
            <span className="pw" style={{ '--i': '9' }}>
              <em>equipe</em>
            </span>
          </span>
        </h1>
        <p className="sub">
          Matéria-prima, ficha técnica, produção e pedidos das suas lojas num só lugar. Direto no navegador, no computador ou no celular.
        </p>
        <div className="ctas">
          <a className="btn btn-1" href="/criar-conta">
            Comece grátis
          </a>
          <a className="btn btn-2" href="#como-funciona">
            Ver como funciona
          </a>
        </div>
        <div className="nota">7 dias grátis · sem cartão · nada para instalar</div>
        <div
          className="janela surge"
          id="janela"
          role="img"
          aria-label="Exemplo do painel do sistema: produção do dia, matéria-prima, pedidos e movimentações"
        >
          <div className="jan-top">
            <div className="bolinhas">
              <span />
              <span />
              <span />
            </div>
            <div className="jan-url">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#8C8D8B" strokeWidth="2.2" strokeLinecap="round">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 018 0v3" />
              </svg>
              controledeestoque · Painel
            </div>
            <div className="jan-fim" />
          </div>
          <div className="ap-palco" id="palco">
            <div className="ap" id="ap" aria-hidden="true">
              <div className="ap-lado">
                <div className="ap-marca">
                  <img src="/logo.svg" alt="" />
                  <div style={{ minWidth: '0' }}>
                    <div style={{ fontSize: '13px', fontWeight: '600' }}>Fábrica Doce Lar</div>
                    <div style={{ fontSize: '11px', color: 'var(--ink3)' }}>Controle de estoque</div>
                  </div>
                  <span className="ap-sb">
                    <svg className="i" width="16" height="16" viewBox="0 0 24 24">
                      <path d="M15 6l-6 6 6 6" />
                    </svg>
                  </span>
                </div>
                <div className="ap-nav">
                  <div className="ap-grp">Operação</div>
                  <div className="ap-it on">
                    <svg className="i" width="19" height="19" viewBox="0 0 24 24">
                      <rect x="4" y="4" width="7" height="7" rx="2" />
                      <rect x="13" y="4" width="7" height="7" rx="2" />
                      <rect x="4" y="13" width="7" height="7" rx="2" />
                      <rect x="13" y="13" width="7" height="7" rx="2" />
                    </svg>
                    Painel
                  </div>
                  <div className="ap-it">
                    <svg className="i" width="19" height="19" viewBox="0 0 24 24">
                      <path d="M3 20V10l5 3V10l5 3V6h4l1 14z" />
                      <path d="M3 20h18" />
                    </svg>
                    Produção
                    <span className="ap-bd">70</span>
                  </div>
                  <div className="ap-it">
                    <svg className="i" width="19" height="19" viewBox="0 0 24 24">
                      <rect x="5" y="4" width="14" height="17" rx="2" />
                      <path d="M9 9h6M9 13h6M9 17h3" />
                    </svg>
                    Pedidos
                  </div>
                  <div className="ap-grp">Estoque</div>
                  <div className="ap-it">
                    <svg className="i" width="19" height="19" viewBox="0 0 24 24">
                      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
                      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
                    </svg>
                    Matéria-prima
                    <span className="ap-bd v">1</span>
                  </div>
                  <div className="ap-it">
                    <svg className="i" width="19" height="19" viewBox="0 0 24 24">
                      <path d="M3 12V4h8l10 10-8 8z" />
                      <circle cx="7.5" cy="8.5" r="1.5" />
                    </svg>
                    Produtos
                  </div>
                  <div className="ap-grp">Conexões</div>
                  <div className="ap-it">
                    <svg className="i" width="19" height="19" viewBox="0 0 24 24">
                      <path d="M9 7H7a4 4 0 000 8h2M15 7h2a4 4 0 010 8h-2M8.5 11h7" />
                    </svg>
                    Integrações
                  </div>
                </div>
                <div className="ap-plano">
                  <div className="ap-pl-top">
                    <span className="ap-pl-ico">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 10H5.6z" />
                      </svg>
                    </span>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: '600' }}>Plano Profissional</div>
                      <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>Válido até 05/02/2027</div>
                    </div>
                  </div>
                  <div className="ap-med">
                    <div className="ap-med-l">
                      <span>Usuários</span>
                      <span>2 de 5</span>
                    </div>
                    <div className="ap-bar">
                      <i style={{ width: '40%' }} />
                    </div>
                  </div>
                  <div className="ap-med">
                    <div className="ap-med-l">
                      <span>Lojas conectadas</span>
                      <span>1 de 3</span>
                    </div>
                    <div className="ap-bar">
                      <i style={{ width: '33%' }} />
                    </div>
                  </div>
                  <div className="ap-cta">
                    <span>Gerenciar plano</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
              <div className="ap-main">
                <div className="ap-topo">
                  <div className="emp">Fábrica Doce Lar</div>
                  <span className="ap-ib">
                    <svg className="i" width="17" height="17" viewBox="0 0 24 24">
                      <circle cx="9" cy="8" r="3.2" />
                      <path d="M3 19c.5-3.2 3-5 6-5s5.5 1.8 6 5" />
                      <path d="M16 5.2a3 3 0 010 5.6M18 14.3c1.6.6 2.7 2.3 3 4.7" />
                    </svg>
                  </span>
                  <span className="ap-ib">
                    <svg className="i" width="17" height="17" viewBox="0 0 24 24">
                      <path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z" />
                      <path d="M10 20.5h4" />
                    </svg>
                    <span className="n">3</span>
                  </span>
                  <span className="ap-perfil">
                    <span className="ap-av">MS</span>
                    <span className="ap-nome">Marina Souza</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8C8D8B" strokeWidth="2" strokeLinecap="round">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </span>
                </div>
                <div className="ap-cont">
                  <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', minWidth: '0' }}>
                    <div
                      className="ap-azul"
                      style={{ padding: '22px 20px 0', flex: '1', display: 'flex', flexDirection: 'column', minHeight: '440px' }}
                    >
                      <span className="ap-seta">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round">
                          <path d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </span>
                      <div style={{ fontSize: '26px', lineHeight: '1.1', letterSpacing: '-.02em' }}>
                        Controle de
                        <br />
                        <span style={{ color: 'rgba(255,255,255,.6)' }}>Produção</span>
                      </div>
                      <div style={{ fontSize: '13px', marginTop: '10px', maxWidth: '260px', lineHeight: '1.35' }}>
                        Produção de hoje e onde está cada unidade.
                      </div>
                      <div style={{ display: 'flex', gap: '28px', marginTop: '30px', flexWrap: 'wrap' }}>
                        <div>
                          <div style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span className="ap-pt" style={{ background: '#fff' }} />
                            Produzido hoje
                          </div>
                          <div style={{ fontSize: '19px', marginTop: '4px' }} data-conta="48">
                            0
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span className="ap-pt" style={{ background: 'rgba(255,255,255,.7)' }} />
                            Liberado
                          </div>
                          <div style={{ fontSize: '19px', marginTop: '4px' }}>32</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span className="ap-pt" style={{ background: 'rgba(255,255,255,.4)' }} />
                            Estoque interno
                          </div>
                          <div style={{ fontSize: '19px', marginTop: '4px' }}>8</div>
                        </div>
                      </div>
                      <div style={{ flex: '1' }} />
                      <div
                        style={{ position: 'relative', width: '100%', maxWidth: '340px', aspectRatio: '200/108', margin: '24px auto 20px' }}
                      >
                        <svg viewBox="0 0 200 108" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}>
                          <path d="M 8 104 A 92 92 0 0 1 192 104" fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="5" />
                          <path
                            className="ap-arco"
                            id="arco1"
                            d="M 8 104 A 92 92 0 0 1 192 104"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray="0 289"
                          />
                        </svg>
                        <div style={{ position: 'absolute', left: '0', right: '0', bottom: '6px', textAlign: 'center' }}>
                          <div style={{ fontSize: '13px' }}>20% das unidades pedidas</div>
                          <div style={{ fontSize: '52px', letterSpacing: '-.04em', lineHeight: '1.1' }}>17</div>
                          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,.75)' }}>de 87 entregues</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ flex: '2.4 1 520px', display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0' }}>
                    <div className="ap-kpis">
                      <div className="ap-card">
                        <div style={{ fontSize: '13px' }}>Valor em matéria-prima</div>
                        <div className="ap-kv">
                          <span>R$ </span>
                          1.190
                          <span>,40</span>
                        </div>
                        <div style={{ fontSize: '11px', marginTop: '4px', color: 'var(--ink3)' }}>6 itens em estoque</div>
                      </div>
                      <div className="ap-card">
                        <div style={{ fontSize: '13px' }}>Itens para comprar</div>
                        <div className="ap-kv">
                          1<span> / 6</span>
                        </div>
                        <div style={{ fontSize: '11px', marginTop: '4px', color: '#B42318' }}>Cacau 50%</div>
                      </div>
                      <div className="ap-card">
                        <div style={{ fontSize: '13px' }}>Unidades na fila</div>
                        <div className="ap-kv">
                          70
                          <span> un</span>
                        </div>
                        <div style={{ fontSize: '11px', marginTop: '4px', color: 'var(--ink3)' }}>8 pedidos aguardando</div>
                      </div>
                    </div>
                    <div className="ap-card" style={{ flex: '1', display: 'flex', flexDirection: 'column', minHeight: '300px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '13px' }}>Produção diária</div>
                        <div style={{ fontSize: '12px', color: 'var(--ink3)' }}>Últimos 12 dias</div>
                      </div>
                      <div style={{ marginTop: '22px', fontSize: '11px', color: 'var(--ink3)' }}>Total produzido</div>
                      <div style={{ fontSize: '30px', letterSpacing: '-.03em' }}>
                        642
                        <span style={{ color: 'var(--ink3)' }}> un</span>
                      </div>
                      <div className="ap-barras">
                        <div>
                          <i style={{ height: '65%', transitionDelay: '0ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '47.5%', transitionDelay: '40ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '76.25%', transitionDelay: '80ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '56.25%', transitionDelay: '120ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '87.5%', transitionDelay: '160ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '41.25%', transitionDelay: '200ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '72.5%', transitionDelay: '240ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '100%', transitionDelay: '280ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '61.25000000000001%', transitionDelay: '320ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '82.5%', transitionDelay: '360ms' }} />
                        </div>
                        <div>
                          <i style={{ height: '52.5%', transitionDelay: '400ms' }} />
                        </div>
                        <div>
                          <span className="tip">48 un</span>
                          <i className="hoje" style={{ height: '60%', transitionDelay: '440ms' }} />
                        </div>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '11px',
                          color: 'var(--ink3)',
                          marginTop: '10px',
                        }}
                      >
                        <span>26 nov</span>
                        <span>Hoje</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ flex: '1 1 100%', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    <div className="ap-azul" style={{ flex: '1 1 300px', padding: '20px 20px 0', minWidth: '0' }}>
                      <div style={{ fontSize: '20px', letterSpacing: '-.02em' }}>
                        Movimentações <span style={{ color: 'rgba(255,255,255,.6)' }}>ao vivo</span>
                      </div>
                      <FeedAoVivo />
                    </div>
                    <div className="ap-card" style={{ flex: '1.6 1 380px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '13px' }}>Matéria-prima</div>
                        <span className="ap-seta2">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#121212"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          >
                            <path d="M7 17L17 7M9 7h8v8" />
                          </svg>
                        </span>
                      </div>
                      <div
                        style={{ display: 'flex', gap: '22px', fontSize: '11px', color: 'var(--ink2)', marginTop: '4px', flexWrap: 'wrap' }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="ap-pt" style={{ background: '#1E2F5E' }} />
                          Acima do mínimo
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="ap-pt" style={{ background: '#E5484D' }} />
                          Comprar
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ width: '12px', borderTop: '2px solid #121212' }} />
                          Mínimo
                        </span>
                      </div>
                      <div className="ap-mats">
                        <div className="ap-mat">
                          <div className="q">
                            42
                            <span> kg</span>
                          </div>
                          <div className="tr">
                            <u style={{ bottom: '40%' }} />
                            <i className="" style={{ height: '84%', transitionDelay: '150ms' }} />
                          </div>
                          <div className="nm">Farinha de trigo</div>
                        </div>
                        <div className="ap-mat">
                          <div className="q">
                            18
                            <span> kg</span>
                          </div>
                          <div className="tr">
                            <u style={{ bottom: '33%' }} />
                            <i className="" style={{ height: '60%', transitionDelay: '200ms' }} />
                          </div>
                          <div className="nm">Açúcar</div>
                        </div>
                        <div className="ap-mat">
                          <div className="q">
                            3,2
                            <span> kg</span>
                          </div>
                          <div className="tr">
                            <u style={{ bottom: '25%' }} />
                            <i className="v" style={{ height: '16%', transitionDelay: '250ms' }} />
                          </div>
                          <div className="nm">Cacau 50%</div>
                        </div>
                        <div className="ap-mat">
                          <div className="q">
                            9<span> kg</span>
                          </div>
                          <div className="tr">
                            <u style={{ bottom: '25%' }} />
                            <i className="" style={{ height: '45%', transitionDelay: '300ms' }} />
                          </div>
                          <div className="nm">Manteiga</div>
                        </div>
                        <div className="ap-mat">
                          <div className="q">
                            120
                            <span> un</span>
                          </div>
                          <div className="tr">
                            <u style={{ bottom: '30%' }} />
                            <i className="" style={{ height: '80%', transitionDelay: '350ms' }} />
                          </div>
                          <div className="nm">Ovos</div>
                        </div>
                        <div className="ap-mat">
                          <div className="q">
                            240
                            <span> un</span>
                          </div>
                          <div className="tr">
                            <u style={{ bottom: '35%' }} />
                            <i className="" style={{ height: '70%', transitionDelay: '400ms' }} />
                          </div>
                          <div className="nm">Embalagens</div>
                        </div>
                      </div>
                    </div>
                    <div className="ap-card" style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '13px' }}>Status dos pedidos</div>
                        <span className="ap-seta2" style={{ background: '#fff' }}>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#121212"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          >
                            <path d="M7 17L17 7M9 7h8v8" />
                          </svg>
                        </span>
                      </div>
                      <div style={{ flex: '1' }} />
                      <div
                        style={{ position: 'relative', width: '100%', maxWidth: '280px', aspectRatio: '200/108', margin: '16px auto 0' }}
                      >
                        <svg viewBox="0 0 200 108" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}>
                          <path d="M 12 100 A 88 88 0 0 1 188 100" fill="none" stroke="#E3E4E2" strokeWidth="9" strokeLinecap="round" />
                          <path
                            className="ap-arco"
                            id="arco2"
                            d="M 12 100 A 88 88 0 0 1 188 100"
                            fill="none"
                            stroke="#1E2F5E"
                            strokeWidth="9"
                            strokeLinecap="round"
                            strokeDasharray="0 277"
                          />
                        </svg>
                        <div style={{ position: 'absolute', left: '0', right: '0', bottom: '4px', textAlign: 'center' }}>
                          <div style={{ fontSize: '28px', fontWeight: '500', letterSpacing: '-.02em' }}>64%</div>
                          <div style={{ fontSize: '11px', color: 'var(--ink3)' }}>dos pedidos concluídos</div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '14px', fontSize: '11px' }}>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span className="ap-pt" style={{ width: '6px', height: '6px', background: '#1E2F5E' }} />
                            Concluídos
                          </div>
                          <div style={{ fontSize: '15px', marginTop: '2px' }}>16</div>
                        </div>
                        <div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                            <span className="ap-pt" style={{ width: '6px', height: '6px', background: '#C9CAC8' }} />
                            Na fila
                          </div>
                          <div style={{ fontSize: '15px', marginTop: '2px' }}>9</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="ap-pilula" aria-hidden="true">
              <span className="on">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <rect x="4" y="4" width="7" height="7" rx="2" />
                  <rect x="13" y="4" width="7" height="7" rx="2" />
                  <rect x="4" y="13" width="7" height="7" rx="2" />
                  <rect x="13" y="13" width="7" height="7" rx="2" />
                </svg>
              </span>
              <span>
                <svg className="i" width="21" height="21" viewBox="0 0 24 24">
                  <path d="M3 20V10l5 3V10l5 3V6h4l1 14z" />
                  <path d="M3 20h18" />
                </svg>
                <b>70</b>
              </span>
              <span>
                <svg className="i" width="21" height="21" viewBox="0 0 24 24">
                  <rect x="5" y="4" width="14" height="17" rx="2" />
                  <path d="M9 9h6M9 13h6M9 17h3" />
                </svg>
              </span>
              <span>
                <svg className="i" width="21" height="21" viewBox="0 0 24 24">
                  <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
                  <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
                </svg>
                <b className="v">1</b>
              </span>
              <span>
                <svg className="i" width="21" height="21" viewBox="0 0 24 24">
                  <path d="M3 12V4h8l10 10-8 8z" />
                  <circle cx="7.5" cy="8.5" r="1.5" />
                </svg>
              </span>
              <span>
                <svg className="i" width="21" height="21" viewBox="0 0 24 24">
                  <path d="M9 7H7a4 4 0 000 8h2M15 7h2a4 4 0 010 8h-2M8.5 11h7" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
