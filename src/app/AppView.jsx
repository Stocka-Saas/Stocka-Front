// Tela do sistema. Gerada a partir do template original (frontend/index.html) e mantida à mão a partir daqui.
import { Fragment } from 'react';
import { css } from '../lib/css.js';
import AceiteTermos from '../conta/AceiteTermos.jsx';
import PendingSkuOrders from './PendingSkuOrders.jsx';

export default function AppView({ v }) {
  return (
    <>
      <div style={{ minHeight: '100vh', display: 'flex' }}>
        <div style={{ flex: '1', display: 'flex', background: 'var(--bg1)', overflow: 'clip', minWidth: '0' }}>
          <aside
            className={`side ${v.sideCls ?? ''}`}
            style={{
              width: v.sideW,
              flexShrink: '0',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              padding: '14px 10px',
              borderRight: '1px solid var(--line0)',
              position: 'sticky',
              top: '0',
              height: '100vh',
              alignSelf: 'flex-start',
              transition: 'width .2s ease',
              background: 'var(--bg1)',
            }}
          >
            <div className="side-hide" style={{ display: 'flex', alignItems: 'center', gap: '10px', minHeight: '36px', padding: '0 4px' }}>
              <img
                className="only-open"
                src="/logo.svg"
                alt=""
                style={{ width: '28px', height: '28px', flexShrink: '0', objectFit: 'contain' }}
              />
              <div className="only-open" style={{ flex: '1', minWidth: '0' }}>
                <div style={{ fontSize: '13px', fontWeight: '600', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Stocka
                </div>
                <div style={{ fontSize: '11px', color: 'var(--ink3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {v.settings?.empresa}
                </div>
              </div>
              <button className="side-btn only-open" onClick={v.toggleSide} title="Recolher menu" aria-label="Recolher menu">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                >
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
              <button
                className="side-btn only-mini"
                onClick={v.toggleSide}
                title="Expandir menu"
                aria-label="Expandir menu"
                style={{ margin: '0 auto' }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </div>
            <div className="side-nav" style={{ display: 'flex', flexDirection: 'column', gap: '3px', overflowY: 'auto', minHeight: '0' }}>
              {(v.sideItems || []).map((s, $index) => (
                <Fragment key={$index}>
                  {s?.grupoIni && (
                    <>
                      <div className="side-grp">{s?.grupo}</div>
                    </>
                  )}
                  {s?.sep && (
                    <>
                      <div
                        className="only-mini"
                        style={{ height: '1px', flexShrink: '0', background: 'var(--line)', margin: '6px 10px' }}
                      />
                    </>
                  )}
                  <button
                    className={`side-item ${s?.cls ?? ''}`}
                    onClick={s?.onClick}
                    title={s?.label}
                    aria-label={s?.label}
                    data-tour={`side-${s?.id ?? ''}`}
                  >
                    {s?.isPainel && (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" style={{ flexShrink: '0', fill: 'currentColor' }}>
                          <rect className="s-quad" x="4" y="4" width="7" height="7" rx="2" />
                          <rect className="s-quad" x="13" y="4" width="7" height="7" rx="2" />
                          <rect className="s-quad" x="4" y="13" width="7" height="7" rx="2" />
                          <rect className="s-quad" x="13" y="13" width="7" height="7" rx="2" />
                        </svg>
                      </>
                    )}
                    {s?.isProducao && (
                      <>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          style={{ flexShrink: '0', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinejoin: 'round' }}
                        >
                          <path className="s-corpo" d="M3 20V10l5 3V10l5 3V6h4l1 14z" />
                          <path d="M3 20h18" />
                        </svg>
                      </>
                    )}
                    {s?.isPedidos && (
                      <>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          style={{ flexShrink: '0', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round' }}
                        >
                          <rect className="s-corpo" x="5" y="4" width="14" height="17" rx="2" />
                          <path className="s-det" d="M9 9h6M9 13h6M9 17h3" />
                        </svg>
                      </>
                    )}
                    {s?.isMateria && (
                      <>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          style={{ flexShrink: '0', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinejoin: 'round' }}
                        >
                          <path className="s-corpo" d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
                          <path className="s-det" d="M4 7.5l8 4.5 8-4.5M12 12v9" />
                        </svg>
                      </>
                    )}
                    {s?.isIntegracoes && (
                      <>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          style={{ flexShrink: '0', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round' }}
                        >
                          <path className="s-traco" d="M9 7H7a4 4 0 000 8h2M15 7h2a4 4 0 010 8h-2M8.5 11h7" />
                        </svg>
                      </>
                    )}
                    {s?.isProdutos && (
                      <>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          style={{ flexShrink: '0', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinejoin: 'round' }}
                        >
                          <path className="s-corpo" d="M3 12V4h8l10 10-8 8z" />
                          <circle className="s-furo" cx="7.5" cy="8.5" r="1.5" />
                        </svg>
                      </>
                    )}
                    <span className="side-long">{s?.label}</span>
                    <span className="side-curto">{s?.curto}</span>
                    {s?.badge && (
                      <>
                        <span className={`side-badge ${s?.badgeCls ?? ''}`}>{s?.badge}</span>
                      </>
                    )}
                  </button>
                </Fragment>
              ))}
            </div>
            <div className="side-hide" style={{ flex: '1' }} />
            <div className="side-hide only-open">
              <button className="plano" onClick={v.planCard?.onClick} title={v.planCard?.nome}>
                <span className="plano-top">
                  <span className={`plano-ico ${v.planCard?.icoCls ?? ''}`}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                    >
                      <path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 10H5.6z" />
                    </svg>
                  </span>
                  <span style={{ flex: '1', minWidth: '0' }}>
                    <span className="plano-nome">{v.planCard?.nome}</span>
                    <span className="plano-info">{v.planCard?.info}</span>
                  </span>
                </span>
                {(v.planCard?.usos || []).map((u, $index) => (
                  <Fragment key={$index}>
                    <span className="plano-med">
                      <span className="plano-med-l">
                        <span>{u?.label}</span>
                        <span>{u?.v}</span>
                      </span>
                      <span className="plano-bar">
                        <span className={u?.cls} style={{ width: u?.pct }} />
                      </span>
                    </span>
                  </Fragment>
                ))}
                <span className="plano-cta">
                  <span>{v.planCard?.cta}</span>
                  <span aria-hidden="true">→</span>
                </span>
              </button>
            </div>
            <button
              className="side-hide only-mini"
              onClick={v.planCard?.onClick}
              title={`${v.planCard?.nome ?? ''} · ${v.planCard?.info ?? ''}`}
              aria-label={v.planCard?.nome}
              style={{
                alignSelf: 'center',
                width: '40px',
                height: '40px',
                border: '0',
                padding: '0',
                background: 'transparent',
                cursor: 'pointer',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span className={`plano-ico ${v.planCard?.icoCls ?? ''}`} style={{ width: '40px', height: '40px' }}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                >
                  <path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 10H5.6z" />
                </svg>
              </span>
            </button>
          </aside>
          <div style={{ flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column' }}>
            <header
              className="top"
              style={{
                position: 'sticky',
                top: '0',
                zIndex: '41',
                background: 'var(--bg1)',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '12px 20px',
                borderBottom: '1px solid var(--line0)',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ flex: '1', minWidth: '120px', fontSize: '14px', fontWeight: '500' }}>{v.settings?.empresa}</div>
              <div
                style={{
                  flex: '1',
                  minWidth: '120px',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '8px',
                  alignItems: 'center',
                  position: 'relative',
                  zIndex: '41',
                }}
              >
                {v.isTrial && (
                  <>
                    <button
                      className="only-sm"
                      onClick={v.openPlans}
                      style={{
                        border: '0',
                        borderRadius: '8px',
                        height: '36px',
                        padding: '0 10px',
                        fontSize: '12px',
                        cursor: 'pointer',
                        alignItems: 'center',
                        gap: '6px',
                        background: v.trialPill?.bg,
                        color: v.trialPill?.color,
                      }}
                    >
                      <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: v.trialPill?.dot }} />
                      {v.clock?.label}
                    </button>
                  </>
                )}
                {v.isAdmin && (
                  <>
                    <button
                      onClick={v.openEquipe}
                      title="Equipe e convites"
                      style={{
                        width: '36px',
                        height: '36px',
                        border: '0',
                        cursor: 'pointer',
                        borderRadius: '8px',
                        background: 'var(--surf)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                      >
                        <circle cx="9" cy="8" r="3.2" />
                        <path d="M3 19c.5-3.2 3-5 6-5s5.5 1.8 6 5" />
                        <path d="M16 5.2a3 3 0 010 5.6M18 14.3c1.6.6 2.7 2.3 3 4.7" />
                      </svg>
                    </button>
                  </>
                )}
                <button
                  data-tour="top-sino"
                  onClick={v.toggleNotif}
                  title="Notificações"
                  style={{
                    position: 'relative',
                    width: '36px',
                    height: '36px',
                    border: '0',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    background: v.notifBtnBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: '1.7', strokeLinecap: 'round' }}
                  >
                    <path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z" />
                    <path d="M10 20.5h4" />
                  </svg>
                  {v.unreadCount && (
                    <>
                      <span
                        style={{
                          position: 'absolute',
                          top: '3px',
                          right: '3px',
                          minWidth: '16px',
                          height: '16px',
                          padding: '0 4px',
                          borderRadius: '8px',
                          background: '#E5484D',
                          color: '#fff',
                          fontSize: '10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {v.unreadCount}
                      </span>
                    </>
                  )}
                </button>
                <button
                  data-tour="top-perfil"
                  onClick={v.toggleProfile}
                  style={{
                    flexShrink: '0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: v.profileBtnBg,
                    border: '0',
                    cursor: 'pointer',
                    borderRadius: '8px',
                    padding: '4px 10px 4px 4px',
                    color: 'var(--ink)',
                  }}
                >
                  {v.fotoUrl && (
                    <>
                      <div
                        role="img"
                        aria-label=""
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: 'var(--soft)',
                          backgroundImage: `url('${v.fotoUrl ?? ''}')`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat',
                          backgroundOrigin: 'content-box',
                        }}
                      />
                    </>
                  )}
                  {v.semFoto && (
                    <>
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: '#1E2F5E',
                          color: '#fff',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {v.initials}
                      </div>
                    </>
                  )}
                  <span className="hide-sm" style={{ fontSize: '13px', whiteSpace: 'nowrap' }}>
                    {v.profile?.nome}
                  </span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    style={{ fill: 'none', stroke: 'var(--ink3)', strokeWidth: '2', strokeLinecap: 'round' }}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                {v.notifOpen && (
                  <>
                    <div
                      className="notif-pop"
                      style={{
                        position: 'absolute',
                        top: 'calc(100% + 8px)',
                        right: '0',
                        width: '380px',
                        maxWidth: 'calc(100vw - 40px)',
                        background: 'var(--card)',
                        border: '1px solid var(--line)',
                        borderRadius: '10px',
                        boxShadow: '0 16px 40px rgba(18,18,18,.16)',
                        animation: 'min .15s ease-out',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          padding: '14px 16px',
                          borderBottom: '1px solid var(--line)',
                        }}
                      >
                        <div style={{ fontSize: '14px' }}>
                          Notificações <span style={{ color: 'var(--ink3)', fontSize: '12px' }}>· {v.unreadLabel}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <button
                            onClick={v.markAllRead}
                            style={{
                              border: '0',
                              background: 'transparent',
                              cursor: 'pointer',
                              fontSize: '12px',
                              color: 'var(--acct)',
                              padding: '0',
                            }}
                          >
                            Marcar todas como lidas
                          </button>
                          {v.isAdmin && (
                            <>
                              <button
                                onClick={v.openCfgAlertas}
                                title="Escolher avisos"
                                style={{
                                  width: '36px',
                                  height: '36px',
                                  flexShrink: '0',
                                  border: '0',
                                  borderRadius: '6px',
                                  background: 'var(--soft)',
                                  color: 'var(--ink)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round' }}
                                >
                                  <circle cx="12" cy="12" r="3" />
                                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                                </svg>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                      {v.pedirPermissao && (
                        <>
                          <button
                            onClick={v.ativarNotif}
                            style={{
                              display: 'flex',
                              width: '100%',
                              gap: '10px',
                              alignItems: 'center',
                              border: '0',
                              borderBottom: '1px solid var(--line)',
                              background: 'var(--brBg)',
                              color: 'var(--brFg)',
                              padding: '10px 16px',
                              fontSize: '12px',
                              cursor: 'pointer',
                              textAlign: 'left',
                            }}
                          >
                            <span style={{ fontSize: '15px' }}>🔔</span>
                            <span>
                              Receber avisos no computador ou celular, mesmo com o sistema em segundo plano. <u>Ativar</u>
                            </span>
                          </button>
                        </>
                      )}
                      <div style={{ maxHeight: '420px', overflowY: 'auto', padding: '6px' }}>
                        {(v.notifItems || []).map((n, $index) => (
                          <Fragment key={$index}>
                            <button
                              onClick={n?.onClick}
                              style={{
                                width: '100%',
                                textAlign: 'left',
                                border: '0',
                                cursor: 'pointer',
                                display: 'flex',
                                gap: '12px',
                                alignItems: 'flex-start',
                                padding: '10px',
                                borderRadius: '6px',
                                background: n?.bg,
                                color: 'var(--ink)',
                              }}
                            >
                              <div
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  flexShrink: '0',
                                  borderRadius: '6px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '10px',
                                  fontWeight: '600',
                                  background: n?.iconBg,
                                  color: n?.iconColor,
                                }}
                              >
                                {n?.tag}
                              </div>
                              <div style={{ flex: '1', minWidth: '0' }}>
                                <div style={{ fontSize: '13px' }}>{n?.title}</div>
                                <div style={{ fontSize: '11px', color: 'var(--ink2)', marginTop: '2px', lineHeight: '1.4' }}>{n?.desc}</div>
                                {n?.hora && (
                                  <>
                                    <div style={{ fontSize: '10px', color: 'var(--ink3)', marginTop: '3px' }}>{n?.hora}</div>
                                  </>
                                )}
                              </div>
                              {n?.unread && (
                                <>
                                  <span
                                    style={{
                                      width: '7px',
                                      height: '7px',
                                      borderRadius: '50%',
                                      background: '#1E2F5E',
                                      marginTop: '6px',
                                      flexShrink: '0',
                                    }}
                                  />
                                </>
                              )}
                            </button>
                          </Fragment>
                        ))}
                        {v.noNotifs && (
                          <>
                            <div style={{ fontSize: '13px', color: 'var(--ink3)', padding: '24px', textAlign: 'center' }}>
                              Nenhuma notificação no momento.
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </>
                )}
                {v.profileOpen && (
                  <>
                    <div className="perfil-pop">
                      <button className="pm-head" onClick={v.openPerfil} title="Editar perfil">
                        {v.fotoUrl && (
                          <>
                            <span className="pm-av" role="img" aria-label="" style={{ backgroundImage: `url('${v.fotoUrl ?? ''}')` }} />
                          </>
                        )}
                        {v.semFoto && (
                          <>
                            <span className="pm-av">{v.initials}</span>
                          </>
                        )}
                        <span style={{ flex: '1', minWidth: '0' }}>
                          <span
                            style={{
                              display: 'block',
                              fontSize: '15px',
                              fontWeight: '600',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {v.profile?.nome}
                          </span>
                          <span
                            style={{
                              display: 'block',
                              fontSize: '12px',
                              color: 'var(--ink3)',
                              marginTop: '2px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {v.profile?.email}
                          </span>
                          <span className="pm-papel">{v.papelNome}</span>
                        </span>
                        <span aria-hidden="true" style={{ color: 'var(--ink3)', fontSize: '18px' }}>
                          ›
                        </span>
                      </button>
                      <button className="plano" onClick={v.planCard?.onClick} title={v.planCard?.nome}>
                        <span className="plano-top">
                          <span className={`plano-ico ${v.planCard?.icoCls ?? ''}`}>
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              style={{
                                fill: 'none',
                                stroke: 'currentColor',
                                strokeWidth: '1.8',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                              }}
                            >
                              <path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 10H5.6z" />
                            </svg>
                          </span>
                          <span style={{ flex: '1', minWidth: '0' }}>
                            <span className="plano-nome">{v.planCard?.nome}</span>
                            <span className="plano-info">{v.planCard?.info}</span>
                          </span>
                          <span className={`plano-chip ${v.planCard?.chipCls ?? ''}`}>{v.planCard?.chip}</span>
                        </span>
                        {(v.planCard?.usos || []).map((u, $index) => (
                          <Fragment key={$index}>
                            <span className="plano-med">
                              <span className="plano-med-l">
                                <span>{u?.label}</span>
                                <span>{u?.v}</span>
                              </span>
                              <span className="plano-bar">
                                <span className={u?.cls} style={{ width: u?.pct }} />
                              </span>
                            </span>
                          </Fragment>
                        ))}
                        <span className="plano-cta">
                          <span>{v.planCard?.cta}</span>
                          <span aria-hidden="true">→</span>
                        </span>
                      </button>
                      <div>
                        <button className="pm-item" onClick={v.openAjustes}>
                          <svg viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8" />
                          </svg>
                          <span className="pm-txt">Configurações</span>
                        </button>
                        {v.isAdmin && (
                          <>
                            <button className="pm-item" onClick={v.openEquipe}>
                              <svg viewBox="0 0 24 24">
                                <circle cx="9" cy="8" r="3.2" />
                                <path d="M3 19c.5-3.2 3-5 6-5s5.5 1.8 6 5" />
                                <path d="M16 5.2a3 3 0 010 5.6M18 14.3c1.6.6 2.7 2.3 3 4.7" />
                              </svg>
                              <span className="pm-txt">Equipe e convites</span>
                            </button>
                          </>
                        )}
                        {v.isAdmin && (
                          <>
                            <button className="pm-item" onClick={v.openConfig}>
                              <svg viewBox="0 0 24 24">
                                <path d="M4 20V6l8-2v16M12 9h8v11M3 20h18M7.5 9h1M7.5 13h1M15.5 13h1M15.5 16.5h1" />
                              </svg>
                              <span className="pm-txt">Dados da empresa</span>
                            </button>
                          </>
                        )}
                      </div>
                      <div className="pm-grp">
                        <button className="pm-item" onClick={v.toggleTheme}>
                          <svg viewBox="0 0 24 24">
                            <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
                          </svg>
                          <span className="pm-txt">Modo escuro</span>
                          <span
                            style={{
                              width: '36px',
                              height: '21px',
                              borderRadius: '11px',
                              display: 'flex',
                              alignItems: 'center',
                              padding: '2px',
                              flexShrink: '0',
                              background: v.themeTrack,
                              justifyContent: v.themeJustify,
                            }}
                          >
                            <span style={{ width: '17px', height: '17px', borderRadius: '50%', background: '#fff' }} />
                          </span>
                        </button>
                        <button className="pm-item" onClick={v.startTour}>
                          <svg viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="8.5" />
                            <path d="M9.7 9.5a2.4 2.4 0 014.6.8c0 1.6-2.3 2-2.3 3.4M12 16.8v.1" />
                          </svg>
                          <span className="pm-txt">Ver tutorial</span>
                        </button>
                      </div>
                      <div className="pm-grp">
                        <button className="pm-item sair" onClick={v.logout}>
                          <svg viewBox="0 0 24 24">
                            <path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" />
                          </svg>
                          <span className="pm-txt">Sair</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </header>
            {v.showTrialBanner && (
              <>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    flexWrap: 'wrap',
                    background: v.banner?.bg,
                    color: v.banner?.color,
                    padding: '10px 20px',
                    borderBottom: '1px solid var(--line0)',
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    style={{
                      flexShrink: '0',
                      fill: 'none',
                      stroke: 'currentColor',
                      strokeWidth: '1.8',
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round',
                    }}
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7.5V12l3 2" />
                  </svg>
                  <div style={{ flex: '1', minWidth: '200px', fontSize: '13px', lineHeight: '1.4' }}>{v.banner?.text}</div>
                  <button
                    onClick={v.openPlans}
                    style={{
                      border: '0',
                      borderRadius: '6px',
                      padding: '8px 14px',
                      fontSize: '13px',
                      cursor: 'pointer',
                      background: v.banner?.btnBg,
                      color: '#fff',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Escolher plano
                  </button>
                  <button
                    onClick={v.hideBanner}
                    title="Dispensar"
                    style={{
                      border: '0',
                      background: 'transparent',
                      cursor: 'pointer',
                      fontSize: '18px',
                      color: 'inherit',
                      padding: '0 4px',
                      lineHeight: '1',
                    }}
                  >
                    ×
                  </button>
                </div>
              </>
            )}
            <main className="main" style={{ flex: '1', padding: '16px', overflow: 'auto' }}>
              {v.isPainel && (
                <>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'stretch' }}>
                    <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', minWidth: '0' }}>
                      <div
                        data-tour="painel-prod"
                        style={{
                          background: '#1E2F5E',
                          color: '#fff',
                          borderRadius: '8px',
                          padding: '22px 20px 0',
                          position: 'relative',
                          overflow: 'hidden',
                          flex: '1',
                          display: 'flex',
                          flexDirection: 'column',
                          minHeight: '440px',
                        }}
                      >
                        <button
                          onClick={v.goProducao}
                          title="Ir para produção"
                          style={{
                            position: 'absolute',
                            top: '10px',
                            right: '10px',
                            width: '44px',
                            height: '44px',
                            border: '0',
                            borderRadius: '6px',
                            background: 'rgba(255,255,255,.16)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            style={{ fill: 'none', stroke: '#fff', strokeWidth: '1.8', strokeLinecap: 'round' }}
                          >
                            <path d="M7 17L17 7M9 7h8v8" />
                          </svg>
                        </button>
                        <div style={{ fontSize: '26px', lineHeight: '1.1', letterSpacing: '-0.02em' }}>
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
                              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#fff' }} />
                              Produzido hoje
                            </div>
                            <div style={{ fontSize: '19px', marginTop: '4px' }}>{v.stats?.produced}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'rgba(255,255,255,.7)' }} />
                              Liberado
                            </div>
                            <div style={{ fontSize: '19px', marginTop: '4px' }}>{v.stats?.released}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'rgba(255,255,255,.4)' }} />
                              Estoque interno
                            </div>
                            <div style={{ fontSize: '19px', marginTop: '4px' }}>{v.internoTotal}</div>
                          </div>
                        </div>
                        <div style={{ flex: '1' }} />
                        <div
                          style={{
                            position: 'relative',
                            width: '100%',
                            maxWidth: '340px',
                            aspectRatio: '200/108',
                            margin: '24px auto 20px',
                          }}
                        >
                          <svg viewBox="0 0 200 108" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}>
                            <path
                              d="M 8 104 A 92 92 0 0 1 192 104"
                              style={{ fill: 'none', stroke: 'rgba(255,255,255,.28)', strokeWidth: '5' }}
                            />
                            <path
                              d="M 8 104 A 92 92 0 0 1 192 104"
                              style={{
                                fill: 'none',
                                stroke: '#fff',
                                strokeWidth: '5',
                                strokeLinecap: 'round',
                                strokeDasharray: v.g1dash,
                                transition: 'stroke-dasharray .6s',
                              }}
                            />
                          </svg>
                          <div style={{ position: 'absolute', left: '0', right: '0', bottom: '6px', textAlign: 'center' }}>
                            <div style={{ fontSize: '13px' }}>{v.g1pct}% das unidades pedidas</div>
                            <div style={{ fontSize: '52px', letterSpacing: '-0.04em', lineHeight: '1.1' }}>{v.atendTxt}</div>
                            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,.75)' }}>de {v.pedidoTxt} entregues</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div style={{ flex: '2.4 1 520px', display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0' }}>
                      <div
                        data-tour="painel-kpis"
                        style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}
                      >
                        {(v.kpis || []).map((k, $index) => (
                          <Fragment key={$index}>
                            <button
                              onClick={k?.onClick}
                              style={{
                                flex: '1 1 190px',
                                minWidth: '0',
                                textAlign: 'left',
                                cursor: 'pointer',
                                background: 'var(--card)',
                                border: '1px solid var(--line)',
                                borderRadius: '8px',
                                padding: '16px',
                                color: 'var(--ink)',
                              }}
                            >
                              <div style={{ fontSize: '13px' }}>{k?.label}</div>
                              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', marginTop: '22px' }}>
                                <div style={{ fontSize: '30px', letterSpacing: '-0.03em' }}>
                                  <span style={{ color: 'var(--ink3)' }}>{k?.pre}</span>
                                  {k?.main}
                                  <span style={{ color: 'var(--ink3)' }}>{k?.sub}</span>
                                </div>
                              </div>
                              <div style={{ fontSize: '11px', marginTop: '4px', color: k?.noteColor }}>{k?.note}</div>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                      <div
                        style={{
                          background: 'var(--card)',
                          border: '1px solid var(--line)',
                          borderRadius: '8px',
                          padding: '16px',
                          flex: '1',
                          display: 'flex',
                          flexDirection: 'column',
                          minHeight: '300px',
                        }}
                      >
                        <div
                          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}
                        >
                          <div style={{ fontSize: '13px' }}>Produção diária</div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                            {(v.chartPills || []).map((p, $index) => (
                              <Fragment key={$index}>
                                <button
                                  onClick={p?.onClick}
                                  style={{
                                    fontSize: '12px',
                                    padding: '2px 9px',
                                    borderRadius: '6px',
                                    border: '1px solid var(--line)',
                                    background: p?.bg,
                                    color: 'var(--ink)',
                                    opacity: p?.opacity,
                                    cursor: 'pointer',
                                  }}
                                >
                                  {p?.label}
                                </button>
                              </Fragment>
                            ))}
                            <button
                              onClick={v.chartPrev}
                              style={{
                                opacity: v.chartPrevOp,
                                cursor: 'pointer',
                                background: 'none',
                                border: '1px solid var(--line)',
                                borderRadius: '6px',
                                padding: '0 8px',
                                fontSize: '14px',
                                color: 'var(--ink)',
                              }}
                            >
                              ‹
                            </button>
                            <button
                              onClick={v.chartNext}
                              style={{
                                opacity: v.chartNextOp,
                                cursor: 'pointer',
                                background: 'none',
                                border: '1px solid var(--line)',
                                borderRadius: '6px',
                                padding: '0 8px',
                                fontSize: '14px',
                                color: 'var(--ink)',
                              }}
                            >
                              ›
                            </button>
                          </div>
                        </div>
                        <div style={{ marginTop: '22px', fontSize: '11px', color: 'var(--ink3)' }}>Total produzido</div>
                        <div style={{ fontSize: '30px', letterSpacing: '-0.03em' }}>
                          {v.chartTotal?.main}
                          <span style={{ color: 'var(--ink3)' }}>{v.chartTotal?.sub}</span>
                        </div>
                        <div
                          style={{
                            flex: '1',
                            display: 'flex',
                            alignItems: 'flex-end',
                            gap: v.barGap,
                            minHeight: '180px',
                            marginTop: '8px',
                            paddingTop: '30px',
                            position: 'relative',
                          }}
                        >
                          {v.chartVazio && (
                            <>
                              <div
                                style={{
                                  position: 'absolute',
                                  inset: '0',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '12px',
                                  color: 'var(--ink3)',
                                  pointerEvents: 'none',
                                }}
                              >
                                Sem produção neste período
                              </div>
                            </>
                          )}
                          {(v.bars || []).map((b, $index) => (
                            <Fragment key={$index}>
                              <div className="barra-col" aria-label={b?.title}>
                                <div className="barra" style={{ height: b?.h, background: b?.bg }}>
                                  {b?.tem && (
                                    <>
                                      <div className="barra-valor">{b?.v} un</div>
                                    </>
                                  )}
                                </div>
                              </div>
                            </Fragment>
                          ))}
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
                          <span>{v.firstDay}</span>
                          <span>{v.endLabel}</span>
                        </div>
                      </div>
                    </div>
                    <div style={{ flex: '1 1 100%', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      <div
                        style={{
                          flex: '1 1 300px',
                          background: '#1E2F5E',
                          color: '#fff',
                          borderRadius: '8px',
                          padding: '20px 20px 0',
                          minWidth: '0',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        <div style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>
                          Movimentações <span style={{ color: 'rgba(255,255,255,.6)' }}>ao vivo</span>
                        </div>
                        <div
                          style={{
                            flex: '1 1 0',
                            minHeight: '220px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                            margin: '16px -6px 0 0',
                            padding: '0 6px 20px 0',
                            overflowY: 'auto',
                            scrollbarWidth: 'thin',
                            scrollbarColor: 'rgba(255,255,255,.35) transparent',
                            maskImage: 'linear-gradient(to bottom,#000 calc(100% - 28px),transparent)',
                          }}
                        >
                          {(v.feed || []).map((m, $index) => (
                            <Fragment key={$index}>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '12px',
                                  background: 'rgba(255,255,255,.12)',
                                  borderRadius: '6px',
                                  padding: '10px',
                                  flexShrink: '0',
                                }}
                              >
                                <div
                                  style={{
                                    width: '38px',
                                    height: '38px',
                                    flexShrink: '0',
                                    background: '#fff',
                                    borderRadius: '6px',
                                    color: '#1E2F5E',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '11px',
                                    fontWeight: '600',
                                  }}
                                >
                                  {m?.tag}
                                </div>
                                <div style={{ minWidth: '0', flex: '1' }}>
                                  <div style={{ fontSize: '13px' }}>{m?.titulo}</div>
                                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.8)', marginTop: '2px' }}>{m?.desc}</div>
                                </div>
                                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.8)' }}>{m?.hora}</div>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      <div
                        style={{
                          flex: '1.6 1 380px',
                          background: 'var(--card)',
                          border: '1px solid var(--line)',
                          borderRadius: '8px',
                          padding: '16px',
                          minWidth: '0',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ fontSize: '13px' }}>Matéria-prima</div>
                          <button
                            onClick={v.goMateria}
                            style={{
                              border: '0',
                              background: 'var(--soft)',
                              borderRadius: '6px',
                              width: '40px',
                              height: '40px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: '1.8', strokeLinecap: 'round' }}
                            >
                              <path d="M7 17L17 7M9 7h8v8" />
                            </svg>
                          </button>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            gap: '22px',
                            fontSize: '11px',
                            color: 'var(--ink2)',
                            marginTop: '4px',
                            flexWrap: 'wrap',
                          }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#1E2F5E' }} />
                            Acima do mínimo
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#E5484D' }} />
                            Comprar
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <span style={{ width: '12px', borderTop: '2px solid var(--ink)' }} />
                            Mínimo
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(70px,1fr))',
                            gap: '14px',
                            marginTop: '16px',
                            alignItems: 'start',
                          }}
                        >
                          {(v.matBars || []).map((mb, $index) => (
                            <Fragment key={$index}>
                              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                <div style={{ fontSize: '15px', whiteSpace: 'nowrap' }}>
                                  {mb?.qtd}
                                  <span style={{ color: 'var(--ink3)', fontSize: '11px' }}> {mb?.un}</span>
                                </div>
                                <div
                                  style={{
                                    width: '100%',
                                    height: '80px',
                                    background: 'var(--track)',
                                    display: 'flex',
                                    alignItems: 'flex-end',
                                    position: 'relative',
                                  }}
                                >
                                  <div
                                    title="Mínimo"
                                    style={{
                                      position: 'absolute',
                                      left: '0',
                                      right: '0',
                                      bottom: mb?.minPos,
                                      borderTop: '2px solid var(--ink)',
                                      zIndex: '1',
                                    }}
                                  />
                                  <div style={{ width: '100%', height: mb?.h, background: mb?.bg, transition: 'height .5s' }} />
                                </div>
                                <div
                                  style={{
                                    fontSize: '11px',
                                    color: 'var(--ink2)',
                                    textAlign: 'center',
                                    lineHeight: '1.3',
                                    minHeight: '2.6em',
                                    overflowWrap: 'anywhere',
                                  }}
                                >
                                  {mb?.nome}
                                </div>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      <div
                        style={{
                          flex: '1 1 260px',
                          background: 'var(--card)',
                          border: '1px solid var(--line)',
                          borderRadius: '8px',
                          padding: '16px',
                          minWidth: '0',
                          display: 'flex',
                          flexDirection: 'column',
                          overflow: 'hidden',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ fontSize: '13px' }}>Status dos pedidos</div>
                          <button
                            onClick={v.goPedidos}
                            style={{
                              border: '0',
                              background: 'var(--surf)',
                              borderRadius: '6px',
                              width: '40px',
                              height: '40px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              style={{ fill: 'none', stroke: 'var(--ink)', strokeWidth: '1.8', strokeLinecap: 'round' }}
                            >
                              <path d="M7 17L17 7M9 7h8v8" />
                            </svg>
                          </button>
                        </div>
                        <div style={{ flex: '1' }} />
                        <div
                          style={{ position: 'relative', width: '100%', maxWidth: '280px', aspectRatio: '200/108', margin: '16px auto 0' }}
                        >
                          <svg viewBox="0 0 200 108" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }}>
                            <path
                              d="M 12 100 A 88 88 0 0 1 188 100"
                              style={{ fill: 'none', stroke: 'var(--line)', strokeWidth: '9', strokeLinecap: 'round' }}
                            />
                            <path
                              d="M 12 100 A 88 88 0 0 1 188 100"
                              style={{
                                fill: 'none',
                                stroke: '#1E2F5E',
                                strokeWidth: '9',
                                strokeLinecap: 'round',
                                strokeDasharray: v.g2dash,
                                transition: 'stroke-dasharray .6s',
                              }}
                            />
                          </svg>
                          <div style={{ position: 'absolute', left: '0', right: '0', bottom: '4px', textAlign: 'center' }}>
                            <div style={{ fontSize: '28px', fontWeight: '500', letterSpacing: '-0.02em' }}>{v.g2pct}%</div>
                            <div style={{ fontSize: '11px', color: 'var(--ink3)' }}>dos pedidos concluídos</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '14px', fontSize: '11px' }}>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#1E2F5E' }} />
                              Concluídos
                            </div>
                            <div style={{ fontSize: '15px', marginTop: '2px' }}>{v.doneCount}</div>
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--line3)' }} />
                              Na fila
                            </div>
                            <div style={{ fontSize: '15px', marginTop: '2px' }}>{v.pendCount}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
              {v.isProducao && (
                <>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'stretch' }}>
                    <div
                      style={{
                        flex: '1 1 300px',
                        background: '#1E2F5E',
                        color: '#fff',
                        borderRadius: '8px',
                        padding: '22px 20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '20px',
                        minWidth: '0',
                      }}
                    >
                      <div style={{ fontSize: '26px', lineHeight: '1.1', letterSpacing: '-0.02em' }}>
                        Fila de
                        <br />
                        <span style={{ color: 'rgba(255,255,255,.6)' }}>Produção</span>
                      </div>
                      <div>
                        <div style={{ fontSize: '13px' }}>Unidades aguardando entrega</div>
                        <div
                          className="big-num"
                          style={{ fontSize: '64px', letterSpacing: '-0.04em', lineHeight: '1.1', marginTop: '6px' }}
                        >
                          {v.filaTotal}
                        </div>
                        <div style={{ fontSize: '13px', color: 'rgba(255,255,255,.8)', marginTop: '6px' }}>
                          em {v.filaPedidos} pedidos · {v.atrasados} atrasados
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        {(v.filaMini || []).map((f, $index) => (
                          <Fragment key={$index}>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                background: 'rgba(255,255,255,.12)',
                                borderRadius: '6px',
                                padding: '10px 12px',
                                fontSize: '13px',
                              }}
                            >
                              <span>{f?.nome}</span>
                              <span>
                                <span style={{ fontSize: '15px' }}>{f?.fila}</span>
                                <span style={{ color: 'rgba(255,255,255,.75)', fontSize: '11px' }}> un na fila</span>
                              </span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      <div style={{ flex: '1' }} />
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={v.openCfgDestino}
                          title="Destino após produzir"
                          style={{
                            width: '36px',
                            height: '36px',
                            flexShrink: '0',
                            border: '0',
                            borderRadius: '6px',
                            background: 'var(--soft)',
                            color: 'var(--ink)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            height: 'auto',
                            width: '52px',
                            background: 'rgba(255,255,255,.16)',
                            color: '#fff',
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round' }}
                          >
                            <circle cx="12" cy="12" r="3" />
                            <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                          </svg>
                        </button>
                        <button
                          data-tour="prod-registrar"
                          onClick={v.openProd}
                          style={{
                            flex: '1',
                            border: '0',
                            borderRadius: '6px',
                            padding: '16px',
                            fontSize: '15px',
                            cursor: 'pointer',
                            background: '#fff',
                            color: '#1E2F5E',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round' }}
                          >
                            <path d="M12 5v14M5 12h14" />
                          </svg>
                          Registrar produção
                        </button>
                      </div>
                    </div>
                    <div style={{ flex: '2.4 1 520px', display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '10px' }}>
                        <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '8px', padding: '16px' }}>
                          <div style={{ fontSize: '13px' }}>Pedidos na fila</div>
                          <div style={{ fontSize: '30px', letterSpacing: '-0.03em', marginTop: '22px' }}>{v.filaPedidos}</div>
                        </div>
                        <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '8px', padding: '16px' }}>
                          <div style={{ fontSize: '13px' }}>Próximo envio</div>
                          <div style={{ fontSize: '30px', letterSpacing: '-0.03em', marginTop: '22px' }}>{v.proximo?.data}</div>
                          <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '4px' }}>{v.proximo?.cliente}</div>
                        </div>
                        <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '8px', padding: '16px' }}>
                          <div style={{ fontSize: '13px' }}>Falta produzir</div>
                          <div style={{ fontSize: '30px', letterSpacing: '-0.03em', marginTop: '22px' }}>
                            {v.faltaTotal}
                            <span style={{ color: 'var(--ink3)' }}> un</span>
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '4px' }}>Fila menos estoque interno</div>
                        </div>
                      </div>
                      <div
                        style={{
                          background: 'var(--card)',
                          border: '1px solid var(--line)',
                          borderRadius: '8px',
                          padding: '16px',
                          flex: '1',
                        }}
                      >
                        <div
                          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}
                        >
                          <div style={{ fontSize: '13px' }}>Fila por produto</div>
                          <div style={{ display: 'flex', gap: '16px', fontSize: '11px', color: 'var(--ink2)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#1E2F5E' }} />
                              Coberto pelo estoque interno
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--line)' }} />
                              Falta produzir
                            </span>
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '18px' }}>
                          {(v.filaRows || []).map((r, $index) => (
                            <Fragment key={$index}>
                              <div
                                className="row-sm"
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(120px,1fr) minmax(0,2fr) minmax(170px,auto)',
                                  gap: '14px',
                                  alignItems: 'center',
                                }}
                              >
                                <div style={{ fontSize: '13px' }}>{r?.nome}</div>
                                <div style={{ height: '10px', background: 'var(--line)', borderRadius: '5px', overflow: 'hidden' }}>
                                  <div style={{ height: '100%', width: r?.w, background: '#1E2F5E', transition: 'width .5s' }} />
                                </div>
                                <div style={{ fontSize: '12px', color: 'var(--ink2)', textAlign: 'right' }}>
                                  Fila <span style={{ color: 'var(--ink)' }}>{r?.fila}</span> · Interno{' '}
                                  <span style={{ color: 'var(--ink)' }}>{r?.interno}</span> · Falta{' '}
                                  <span style={{ color: 'var(--ink)' }}>{r?.falta}</span>
                                </div>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div style={{ flex: '1 1 100%', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      <div
                        data-tour="prod-fila"
                        style={{
                          flex: '1.6 1 460px',
                          background: 'var(--card)',
                          border: '1px solid var(--line)',
                          borderRadius: '8px',
                          padding: '16px',
                          minWidth: '0',
                        }}
                      >
                        <div
                          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}
                        >
                          <div>
                            <div style={{ fontSize: '13px' }}>Destinatários na fila</div>
                            <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>
                              Ordenado pelo prazo máximo de envio
                            </div>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              gap: '4px',
                              background: 'var(--soft)',
                              borderRadius: '7px',
                              padding: '3px',
                              flexWrap: 'wrap',
                            }}
                          >
                            {(v.filaFilters || []).map((f, $index) => (
                              <Fragment key={$index}>
                                <button
                                  onClick={f?.onClick}
                                  style={{
                                    border: '0',
                                    borderRadius: '5px',
                                    padding: '6px 10px',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                    background: f?.bg,
                                    color: 'var(--ink)',
                                  }}
                                >
                                  {f?.label}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '14px' }}>
                          {(v.destRows || []).map((d, $index) => (
                            <Fragment key={$index}>
                              <div
                                className="dest-sm"
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr) auto auto',
                                  gap: '14px',
                                  alignItems: 'center',
                                  background: 'var(--surf)',
                                  borderRadius: '6px',
                                  padding: '10px 12px',
                                }}
                              >
                                <div style={{ minWidth: '0' }}>
                                  <div style={{ fontSize: '13px' }}>{d?.cliente}</div>
                                  <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>
                                    #{d?.id} · {d?.produto}
                                  </div>
                                </div>
                                <div style={{ fontSize: '12px', color: 'var(--ink2)' }}>
                                  Faltam <span style={{ fontSize: '15px', color: 'var(--ink)' }}>{d?.falta}</span> de {d?.qtd}
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                  <div style={{ fontSize: '11px', color: 'var(--ink3)' }}>Envio até</div>
                                  <div style={{ fontSize: '13px' }}>{d?.prazo}</div>
                                </div>
                                <span
                                  style={{
                                    fontSize: '11px',
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    whiteSpace: 'nowrap',
                                    background: d?.chipBg,
                                    color: d?.chipColor,
                                  }}
                                >
                                  {d?.chip}
                                </span>
                              </div>
                            </Fragment>
                          ))}
                          {v.noDest && (
                            <>
                              <div style={{ fontSize: '13px', color: 'var(--ink3)', padding: '12px 0' }}>
                                Ninguém na fila para este produto.
                              </div>
                            </>
                          )}
                        </div>
                        {v.pgFila?.show && (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '10px',
                                flexWrap: 'wrap',
                                marginTop: '12px',
                                paddingTop: '12px',
                                borderTop: '1px solid var(--soft)',
                              }}
                            >
                              <span style={{ fontSize: '12px', color: 'var(--ink3)' }}>{v.pgFila?.label}</span>
                              <div style={{ display: 'flex', gap: '4px' }}>
                                <button
                                  onClick={v.pgFila?.prev}
                                  disabled={v.pgFila?.prevOff}
                                  title="Anterior"
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    border: '1px solid var(--line)',
                                    borderRadius: '6px',
                                    background: 'var(--surf)',
                                    cursor: 'pointer',
                                    fontSize: '15px',
                                    color: 'var(--ink)',
                                    opacity: v.pgFila?.prevOp,
                                  }}
                                >
                                  ‹
                                </button>
                                {(v.pgFila?.pages || []).map((pgb, $index) => (
                                  <Fragment key={$index}>
                                    <button
                                      onClick={pgb?.onClick}
                                      style={{
                                        minWidth: '32px',
                                        height: '32px',
                                        border: '1px solid var(--line)',
                                        borderRadius: '6px',
                                        background: pgb?.bg,
                                        color: pgb?.color,
                                        cursor: 'pointer',
                                        fontSize: '13px',
                                        padding: '0 6px',
                                      }}
                                    >
                                      {pgb?.n}
                                    </button>
                                  </Fragment>
                                ))}
                                <button
                                  onClick={v.pgFila?.next}
                                  disabled={v.pgFila?.nextOff}
                                  title="Próxima"
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    border: '1px solid var(--line)',
                                    borderRadius: '6px',
                                    background: 'var(--surf)',
                                    cursor: 'pointer',
                                    fontSize: '15px',
                                    color: 'var(--ink)',
                                    opacity: v.pgFila?.nextOp,
                                  }}
                                >
                                  ›
                                </button>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                      <div
                        style={{
                          flex: '1 1 300px',
                          background: 'var(--card)',
                          border: '1px solid var(--line)',
                          borderRadius: '8px',
                          padding: '16px',
                          minWidth: '0',
                        }}
                      >
                        <div style={{ fontSize: '13px', display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                          Histórico de produção
                          <span style={{ color: 'var(--ink3)', fontSize: '12px' }}>{v.histJanela}</span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', marginTop: '10px' }}>
                          {(v.logRows || []).map((l, $index) => (
                            <Fragment key={$index}>
                              <div
                                style={{
                                  display: 'flex',
                                  gap: '12px',
                                  alignItems: 'flex-start',
                                  padding: '10px 0',
                                  borderBottom: '1px solid var(--soft)',
                                }}
                              >
                                <div style={{ fontSize: '11px', color: 'var(--ink3)', width: '56px', flexShrink: '0', paddingTop: '2px' }}>
                                  {l?.lote}
                                </div>
                                <div style={{ flex: '1', minWidth: '0' }}>
                                  <div style={{ fontSize: '13px' }}>
                                    {l?.qtd} un · {l?.produto}
                                  </div>
                                  <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>
                                    {l?.data} · {l?.resp}
                                  </div>
                                  <div style={{ fontSize: '11px', color: 'var(--acct)', marginTop: '2px' }}>{l?.destino}</div>
                                </div>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        {v.pgLog?.show && (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '10px',
                                flexWrap: 'wrap',
                                marginTop: '12px',
                                paddingTop: '12px',
                                borderTop: '1px solid var(--soft)',
                              }}
                            >
                              <span style={{ fontSize: '12px', color: 'var(--ink3)' }}>{v.pgLog?.label}</span>
                              <div style={{ display: 'flex', gap: '4px' }}>
                                <button
                                  onClick={v.pgLog?.prev}
                                  disabled={v.pgLog?.prevOff}
                                  title="Anterior"
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    border: '1px solid var(--line)',
                                    borderRadius: '6px',
                                    background: 'var(--surf)',
                                    cursor: 'pointer',
                                    fontSize: '15px',
                                    color: 'var(--ink)',
                                    opacity: v.pgLog?.prevOp,
                                  }}
                                >
                                  ‹
                                </button>
                                {(v.pgLog?.pages || []).map((pgb, $index) => (
                                  <Fragment key={$index}>
                                    <button
                                      onClick={pgb?.onClick}
                                      style={{
                                        minWidth: '32px',
                                        height: '32px',
                                        border: '1px solid var(--line)',
                                        borderRadius: '6px',
                                        background: pgb?.bg,
                                        color: pgb?.color,
                                        cursor: 'pointer',
                                        fontSize: '13px',
                                        padding: '0 6px',
                                      }}
                                    >
                                      {pgb?.n}
                                    </button>
                                  </Fragment>
                                ))}
                                <button
                                  onClick={v.pgLog?.next}
                                  disabled={v.pgLog?.nextOff}
                                  title="Próxima"
                                  style={{
                                    width: '32px',
                                    height: '32px',
                                    border: '1px solid var(--line)',
                                    borderRadius: '6px',
                                    background: 'var(--surf)',
                                    cursor: 'pointer',
                                    fontSize: '15px',
                                    color: 'var(--ink)',
                                    opacity: v.pgLog?.nextOp,
                                  }}
                                >
                                  ›
                                </button>
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
              {v.isPedidos && (
                <>
                  <div
                    style={{
                      background: 'var(--card)',
                      border: '1px solid var(--line)',
                      borderRadius: '8px',
                      padding: '16px',
                      minWidth: '0',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        <div style={{ fontSize: '13px' }}>Pedidos</div>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                        {v.pedLista && (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                gap: '4px',
                                background: 'var(--soft)',
                                borderRadius: '7px',
                                padding: '3px',
                                flexWrap: 'wrap',
                              }}
                            >
                              {(v.filters || []).map((f, $index) => (
                                <Fragment key={$index}>
                                  <button
                                    onClick={f?.onClick}
                                    style={{
                                      border: '0',
                                      borderRadius: '5px',
                                      padding: '6px 12px',
                                      fontSize: '12px',
                                      cursor: 'pointer',
                                      background: f?.bg,
                                      color: 'var(--ink)',
                                    }}
                                  >
                                    {f?.label}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        )}
                        <div style={{ display: 'flex', gap: '8px' }}>
                          {v.isAdmin && (
                            <>
                              <button
                                data-tour="gear-prazo"
                                onClick={v.openCfgPrazo}
                                title="Prazo padrão de envio"
                                style={{
                                  width: '36px',
                                  height: '36px',
                                  flexShrink: '0',
                                  border: '0',
                                  borderRadius: '6px',
                                  background: 'var(--soft)',
                                  color: 'var(--ink)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round' }}
                                >
                                  <circle cx="12" cy="12" r="3" />
                                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                                </svg>
                              </button>
                            </>
                          )}
                          {v.podePedido && (
                            <>
                              <button
                                data-tour="ped-novo"
                                onClick={v.openPedido}
                                style={{
                                  border: '0',
                                  borderRadius: '6px',
                                  padding: '9px 14px',
                                  fontSize: '13px',
                                  cursor: 'pointer',
                                  background: '#1E2F5E',
                                  color: '#fff',
                                }}
                              >
                                + Novo pedido
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    {v.pedQuadro && (
                      <>
                        <div
                          className="kanban"
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(4,minmax(230px,1fr))',
                            gap: '10px',
                            marginTop: '12px',
                            overflowX: 'auto',
                            paddingBottom: '4px',
                          }}
                        >
                          {(v.kanCols || []).map((k, $index) => (
                            <Fragment key={$index}>
                              <div
                                onDragOver={k?.onDragOver}
                                onDrop={k?.onDrop}
                                style={{
                                  background: k?.bg,
                                  border: `1px dashed ${k?.border ?? ''}`,
                                  borderRadius: '8px',
                                  padding: '10px',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '8px',
                                  minHeight: '280px',
                                  minWidth: '0',
                                  transition: 'background .15s,border-color .15s',
                                }}
                              >
                                <div
                                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2px 2px 0' }}
                                >
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: k?.dot }} />
                                    {k?.titulo}
                                  </div>
                                  <span
                                    style={{
                                      fontSize: '11px',
                                      color: 'var(--ink2)',
                                      background: 'var(--surf)',
                                      borderRadius: '10px',
                                      padding: '2px 8px',
                                    }}
                                  >
                                    {k?.count}
                                  </span>
                                </div>
                                <div style={{ fontSize: '11px', color: 'var(--ink3)', padding: '0 2px 2px' }}>{k?.sub}</div>
                                {(k?.cards || []).map((c, $index) => (
                                  <Fragment key={$index}>
                                    <div
                                      draggable={c?.drag}
                                      onDragStart={c?.onDragStart}
                                      onDragEnd={c?.onDragEnd}
                                      style={{
                                        background: 'var(--surf)',
                                        border: '1px solid var(--line)',
                                        borderLeft: `3px solid ${c?.borda ?? ''}`,
                                        borderRadius: '8px',
                                        padding: '10px 12px',
                                        cursor: c?.cursor,
                                        opacity: c?.op,
                                      }}
                                    >
                                      <div
                                        style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'flex-start' }}
                                      >
                                        <div style={{ minWidth: '0' }}>
                                          <div
                                            style={{ fontSize: '13px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                                          >
                                            {c?.cliente}
                                          </div>
                                          <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>
                                            #{c?.id}
                                            {c?.canalTxt}
                                          </div>
                                        </div>
                                        <span
                                          style={{
                                            fontSize: '10px',
                                            padding: '3px 6px',
                                            borderRadius: '4px',
                                            whiteSpace: 'nowrap',
                                            background: c?.chipBg,
                                            color: c?.chipColor,
                                          }}
                                        >
                                          {c?.chip}
                                        </span>
                                      </div>
                                      <div style={{ fontSize: '12px', marginTop: '8px' }}>
                                        {c?.qtd} × {c?.produto}
                                      </div>
                                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                                        <div
                                          style={{
                                            flex: '1',
                                            height: '5px',
                                            background: 'var(--line)',
                                            borderRadius: '3px',
                                            overflow: 'hidden',
                                          }}
                                        >
                                          <div style={{ height: '100%', width: c?.w, background: '#1E2F5E', transition: 'width .4s' }} />
                                        </div>
                                        <span style={{ fontSize: '11px', color: 'var(--ink3)', whiteSpace: 'nowrap' }}>
                                          {c?.atend}/{c?.qtd} un
                                        </span>
                                      </div>
                                      {c?.temAcao && (
                                        <>
                                          <div style={{ display: 'flex', gap: '6px', marginTop: '10px', alignItems: 'center' }}>
                                            {c?.canBack && (
                                              <>
                                                <button
                                                  onClick={c?.onBack}
                                                  title={c?.backTitle}
                                                  style={{
                                                    height: '30px',
                                                    border: '1px solid var(--line)',
                                                    borderRadius: '6px',
                                                    background: 'var(--surf)',
                                                    cursor: 'pointer',
                                                    color: 'var(--ink2)',
                                                    fontSize: '12px',
                                                    padding: '0 9px',
                                                    whiteSpace: 'nowrap',
                                                  }}
                                                >
                                                  ‹ {c?.backLabel}
                                                </button>
                                              </>
                                            )}
                                            <div style={{ flex: '1' }} />
                                            {c?.canEdit && (
                                              <>
                                                <button
                                                  onClick={c?.onEdit}
                                                  title="Editar pedido"
                                                  style={{
                                                    width: '30px',
                                                    height: '30px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    border: '1px solid var(--line)',
                                                    borderRadius: '6px',
                                                    cursor: 'pointer',
                                                    background: 'var(--surf)',
                                                    color: 'var(--ink2)',
                                                    padding: '0',
                                                  }}
                                                >
                                                  <svg
                                                    width="12"
                                                    height="12"
                                                    viewBox="0 0 24 24"
                                                    style={{
                                                      fill: 'none',
                                                      stroke: 'currentColor',
                                                      strokeWidth: '2',
                                                      strokeLinecap: 'round',
                                                      strokeLinejoin: 'round',
                                                    }}
                                                  >
                                                    <path d="M4 20h4L19 9l-4-4L4 16z" />
                                                  </svg>
                                                </button>
                                              </>
                                            )}
                                            {c?.canNext && (
                                              <>
                                                <button
                                                  onClick={c?.onNext}
                                                  style={{
                                                    border: '0',
                                                    borderRadius: '6px',
                                                    height: '30px',
                                                    padding: '0 10px',
                                                    fontSize: '12px',
                                                    cursor: 'pointer',
                                                    background: '#1E2F5E',
                                                    color: '#fff',
                                                    whiteSpace: 'nowrap',
                                                  }}
                                                >
                                                  {c?.nextLabel} ›
                                                </button>
                                              </>
                                            )}
                                          </div>
                                        </>
                                      )}
                                    </div>
                                  </Fragment>
                                ))}
                                {k?.vazio && (
                                  <>
                                    <div
                                      style={{
                                        fontSize: '12px',
                                        color: 'var(--ink3)',
                                        textAlign: 'center',
                                        padding: '22px 6px',
                                        lineHeight: '1.4',
                                      }}
                                    >
                                      {k?.vazioTxt}
                                    </div>
                                  </>
                                )}
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '10px', lineHeight: '1.5' }}>{v.kanDica}</div>
                      </>
                    )}
                    {v.pedLista && (
                      <>
                        <div style={{ overflowX: 'auto', marginTop: '12px' }}>
                          <div style={{ minWidth: '860px' }}>
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: '56px minmax(0,1.4fr) minmax(0,1fr) minmax(0,1.3fr) 96px 104px 90px',
                                gap: '20px',
                                fontSize: '11px',
                                color: 'var(--ink3)',
                                padding: '8px 4px',
                                borderBottom: '1px solid var(--line)',
                              }}
                            >
                              <span>Nº</span>
                              <span>Cliente</span>
                              <span>Produto</span>
                              <span>Entregue</span>
                              <span>Envio até</span>
                              <span>Status</span>
                              <span />
                            </div>
                            {(v.orderRows || []).map((o, $index) => (
                              <Fragment key={$index}>
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: '56px minmax(0,1.4fr) minmax(0,1fr) minmax(0,1.3fr) 96px 104px 90px',
                                    gap: '20px',
                                    alignItems: 'center',
                                    fontSize: '13px',
                                    padding: '12px 4px',
                                    borderBottom: '1px solid var(--soft)',
                                  }}
                                >
                                  <span style={{ color: 'var(--ink3)' }}>#{o?.id}</span>
                                  <div style={{ minWidth: '0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    {o?.canEditar && (
                                      <>
                                        <button
                                          className="dc-hover-1"
                                          onClick={o?.onEdit}
                                          title="Editar"
                                          style={{
                                            width: '28px',
                                            height: '28px',
                                            flexShrink: '0',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            border: '1px solid var(--line)',
                                            borderRadius: '6px',
                                            cursor: 'pointer',
                                            background: 'var(--surf)',
                                            color: 'var(--ink2)',
                                            padding: '0',
                                          }}
                                        >
                                          <svg
                                            width="13"
                                            height="13"
                                            viewBox="0 0 24 24"
                                            style={{
                                              fill: 'none',
                                              stroke: 'currentColor',
                                              strokeWidth: '2',
                                              strokeLinecap: 'round',
                                              strokeLinejoin: 'round',
                                            }}
                                          >
                                            <path d="M4 20h4L19 9l-4-4L4 16z" />
                                            <path d="M13.5 6.5l4 4" />
                                          </svg>
                                        </button>
                                      </>
                                    )}
                                    <div style={{ minWidth: '0' }}>
                                      <div>{o?.cliente}</div>
                                      <div
                                        style={{
                                          fontSize: '11px',
                                          color: 'var(--ink3)',
                                          display: 'flex',
                                          gap: '6px',
                                          alignItems: 'center',
                                        }}
                                      >
                                        <span>Pedido em {o?.criadoTxt}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <span>{o?.produto}</span>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <div
                                      style={{
                                        flex: '1',
                                        height: '6px',
                                        background: 'var(--line)',
                                        borderRadius: '3px',
                                        overflow: 'hidden',
                                      }}
                                    >
                                      <div style={{ height: '100%', width: o?.w, background: '#1E2F5E', transition: 'width .5s' }} />
                                    </div>
                                    <span style={{ fontSize: '12px', whiteSpace: 'nowrap' }}>
                                      {o?.atend} de {o?.qtd} un
                                    </span>
                                  </div>
                                  <div>
                                    <div style={{ color: o?.prazoColor }}>{o?.prazoTxt}</div>
                                    <div style={{ fontSize: '11px', color: o?.prazoRelColor, marginTop: '2px' }}>{o?.prazoRel}</div>
                                  </div>
                                  <span
                                    style={{
                                      fontSize: '11px',
                                      padding: '4px 8px',
                                      borderRadius: '4px',
                                      textAlign: 'center',
                                      background: o?.chipBg,
                                      color: o?.chipColor,
                                    }}
                                  >
                                    {o?.status}
                                  </span>
                                  <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                                    {o?.canShip && (
                                      <>
                                        <button
                                          onClick={o?.onShip}
                                          style={{
                                            border: '0',
                                            borderRadius: '6px',
                                            height: '32px',
                                            padding: '0 10px',
                                            fontSize: '12px',
                                            cursor: 'pointer',
                                            background: '#1E2F5E',
                                            color: '#fff',
                                          }}
                                        >
                                          Enviar
                                        </button>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                    {v.pedidosAntigos && (
                      <>
                        <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '10px' }}>{v.pedidosAntigos}</div>
                      </>
                    )}
                    {v.pgPedidos?.show && (
                      <>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '10px',
                            flexWrap: 'wrap',
                            marginTop: '12px',
                            paddingTop: '12px',
                            borderTop: '1px solid var(--soft)',
                          }}
                        >
                          <span style={{ fontSize: '12px', color: 'var(--ink3)' }}>{v.pgPedidos?.label}</span>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button
                              onClick={v.pgPedidos?.prev}
                              disabled={v.pgPedidos?.prevOff}
                              title="Anterior"
                              style={{
                                width: '32px',
                                height: '32px',
                                border: '1px solid var(--line)',
                                borderRadius: '6px',
                                background: 'var(--surf)',
                                cursor: 'pointer',
                                fontSize: '15px',
                                color: 'var(--ink)',
                                opacity: v.pgPedidos?.prevOp,
                              }}
                            >
                              ‹
                            </button>
                            {(v.pgPedidos?.pages || []).map((pgb, $index) => (
                              <Fragment key={$index}>
                                <button
                                  onClick={pgb?.onClick}
                                  style={{
                                    minWidth: '32px',
                                    height: '32px',
                                    border: '1px solid var(--line)',
                                    borderRadius: '6px',
                                    background: pgb?.bg,
                                    color: pgb?.color,
                                    cursor: 'pointer',
                                    fontSize: '13px',
                                    padding: '0 6px',
                                  }}
                                >
                                  {pgb?.n}
                                </button>
                              </Fragment>
                            ))}
                            <button
                              onClick={v.pgPedidos?.next}
                              disabled={v.pgPedidos?.nextOff}
                              title="Próxima"
                              style={{
                                width: '32px',
                                height: '32px',
                                border: '1px solid var(--line)',
                                borderRadius: '6px',
                                background: 'var(--surf)',
                                cursor: 'pointer',
                                fontSize: '15px',
                                color: 'var(--ink)',
                                opacity: v.pgPedidos?.nextOp,
                              }}
                            >
                              ›
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}
              {v.isMateria && (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '10px' }}>
                      <div style={{ background: '#1E2F5E', color: '#fff', borderRadius: '8px', padding: '16px' }}>
                        <div style={{ fontSize: '13px' }}>Valor em matéria-prima</div>
                        <div style={{ fontSize: '34px', letterSpacing: '-0.03em', marginTop: '22px' }}>
                          <span style={{ color: 'rgba(255,255,255,.65)' }}>R$ </span>
                          {v.matValor?.main}
                          <span style={{ color: 'rgba(255,255,255,.65)' }}>{v.matValor?.sub}</span>
                        </div>
                      </div>
                      <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '8px', padding: '16px' }}>
                        <div style={{ fontSize: '13px' }}>Itens cadastrados</div>
                        <div style={{ fontSize: '34px', letterSpacing: '-0.03em', marginTop: '22px' }}>{v.matCount}</div>
                      </div>
                      <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '8px', padding: '16px' }}>
                        <div style={{ fontSize: '13px' }}>Precisa comprar</div>
                        <div style={{ fontSize: '34px', letterSpacing: '-0.03em', marginTop: '22px', color: v.comprarColor }}>
                          {v.comprarCount}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--ink2)', marginTop: '4px' }}>{v.comprarNomes}</div>
                      </div>
                    </div>
                    <div
                      style={{
                        background: 'var(--card)',
                        border: '1px solid var(--line)',
                        borderRadius: '8px',
                        padding: '16px',
                        minWidth: '0',
                      }}
                    >
                      <div
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}
                      >
                        <div>
                          <div style={{ fontSize: '13px' }}>Estoque de matéria-prima</div>
                          <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>
                            O mínimo é definido por você. No mínimo ou abaixo dele, o item entra em “Comprar”.
                          </div>
                        </div>
                        <button
                          data-tour="mat-novo"
                          onClick={v.openMaterial}
                          style={{
                            border: '0',
                            borderRadius: '6px',
                            padding: '9px 14px',
                            fontSize: '13px',
                            cursor: 'pointer',
                            background: '#1E2F5E',
                            color: '#fff',
                          }}
                        >
                          + Novo item
                        </button>
                      </div>
                      <div style={{ overflowX: 'auto', marginTop: '12px' }}>
                        <div data-tour="mat-tabela" style={{ minWidth: '880px' }}>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'minmax(0,1.3fr) 110px 96px 96px 110px 84px 190px',
                              gap: '12px',
                              fontSize: '11px',
                              color: 'var(--ink3)',
                              padding: '8px 4px',
                              borderBottom: '1px solid var(--line)',
                            }}
                          >
                            <span>Item</span>
                            <span>Em estoque</span>
                            <span>Mínimo</span>
                            <span>Custo / un.</span>
                            <span>Valor total</span>
                            <span>Status</span>
                            <span>Entrada</span>
                          </div>
                          {(v.matRows || []).map((m, $index) => (
                            <Fragment key={$index}>
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(0,1.3fr) 110px 96px 96px 110px 84px 190px',
                                  gap: '12px',
                                  alignItems: 'center',
                                  fontSize: '13px',
                                  padding: '10px 4px',
                                  borderBottom: '1px solid var(--soft)',
                                }}
                              >
                                <div style={{ minWidth: '0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                  <button
                                    className="dc-hover-1"
                                    onClick={m?.onEdit}
                                    title="Editar"
                                    style={{
                                      width: '28px',
                                      height: '28px',
                                      flexShrink: '0',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      border: '1px solid var(--line)',
                                      borderRadius: '6px',
                                      cursor: 'pointer',
                                      background: 'var(--surf)',
                                      color: 'var(--ink2)',
                                      padding: '0',
                                    }}
                                  >
                                    <svg
                                      width="13"
                                      height="13"
                                      viewBox="0 0 24 24"
                                      style={{
                                        fill: 'none',
                                        stroke: 'currentColor',
                                        strokeWidth: '2',
                                        strokeLinecap: 'round',
                                        strokeLinejoin: 'round',
                                      }}
                                    >
                                      <path d="M4 20h4L19 9l-4-4L4 16z" />
                                      <path d="M13.5 6.5l4 4" />
                                    </svg>
                                  </button>
                                  <div style={{ minWidth: '0' }}>
                                    <div>{m?.nome}</div>
                                    <div style={{ fontSize: '11px', color: 'var(--ink3)' }}>{m?.tipo}</div>
                                  </div>
                                </div>
                                <span style={{ fontSize: '16px' }}>
                                  {m?.qtd}
                                  <span style={{ fontSize: '11px', color: 'var(--ink3)' }}> {m?.un}</span>
                                </span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                  <input
                                    className="dc-focus-2"
                                    type="number"
                                    min="0"
                                    value={m?.min ?? ''}
                                    onChange={m?.onMin}
                                    style={{
                                      width: '58px',
                                      height: '32px',
                                      border: '1px solid var(--line)',
                                      borderRadius: '6px',
                                      textAlign: 'center',
                                      fontSize: '13px',
                                      outline: 'none',
                                      background: 'var(--surf)',
                                    }}
                                  />
                                  <span style={{ fontSize: '11px', color: 'var(--ink3)' }}>{m?.un}</span>
                                </div>
                                <span>{m?.custo}</span>
                                <span>{m?.valor}</span>
                                <span
                                  style={{
                                    fontSize: '11px',
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    textAlign: 'center',
                                    background: m?.chipBg,
                                    color: m?.chipColor,
                                  }}
                                >
                                  {m?.status}
                                </span>
                                <div style={{ display: 'flex', gap: '6px' }}>
                                  <input
                                    className="dc-focus-2"
                                    type="number"
                                    min="0"
                                    value={m?.entQtd ?? ''}
                                    onChange={m?.onQtd}
                                    style={{
                                      width: '64px',
                                      height: '32px',
                                      border: '1px solid var(--line)',
                                      borderRadius: '6px',
                                      textAlign: 'center',
                                      fontSize: '13px',
                                      outline: 'none',
                                      background: 'var(--surf)',
                                    }}
                                  />
                                  <button
                                    onClick={m?.onEntrada}
                                    style={{
                                      border: '0',
                                      borderRadius: '6px',
                                      height: '32px',
                                      padding: '0 12px',
                                      fontSize: '12px',
                                      cursor: 'pointer',
                                      background: 'var(--soft)',
                                      color: 'var(--ink)',
                                      whiteSpace: 'nowrap',
                                    }}
                                  >
                                    + Entrada
                                  </button>
                                </div>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      {v.pgMat?.show && (
                        <>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '10px',
                              flexWrap: 'wrap',
                              marginTop: '12px',
                              paddingTop: '12px',
                              borderTop: '1px solid var(--soft)',
                            }}
                          >
                            <span style={{ fontSize: '12px', color: 'var(--ink3)' }}>{v.pgMat?.label}</span>
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <button
                                onClick={v.pgMat?.prev}
                                disabled={v.pgMat?.prevOff}
                                title="Anterior"
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  border: '1px solid var(--line)',
                                  borderRadius: '6px',
                                  background: 'var(--surf)',
                                  cursor: 'pointer',
                                  fontSize: '15px',
                                  color: 'var(--ink)',
                                  opacity: v.pgMat?.prevOp,
                                }}
                              >
                                ‹
                              </button>
                              {(v.pgMat?.pages || []).map((pgb, $index) => (
                                <Fragment key={$index}>
                                  <button
                                    onClick={pgb?.onClick}
                                    style={{
                                      minWidth: '32px',
                                      height: '32px',
                                      border: '1px solid var(--line)',
                                      borderRadius: '6px',
                                      background: pgb?.bg,
                                      color: pgb?.color,
                                      cursor: 'pointer',
                                      fontSize: '13px',
                                      padding: '0 6px',
                                    }}
                                  >
                                    {pgb?.n}
                                  </button>
                                </Fragment>
                              ))}
                              <button
                                onClick={v.pgMat?.next}
                                disabled={v.pgMat?.nextOff}
                                title="Próxima"
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  border: '1px solid var(--line)',
                                  borderRadius: '6px',
                                  background: 'var(--surf)',
                                  cursor: 'pointer',
                                  fontSize: '15px',
                                  color: 'var(--ink)',
                                  opacity: v.pgMat?.nextOp,
                                }}
                              >
                                ›
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </>
              )}
              {v.isIntegracoes && (
                <>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'stretch' }}>
                    <div
                      style={{
                        flex: '1 1 300px',
                        background: '#1E2F5E',
                        color: '#fff',
                        borderRadius: '8px',
                        padding: '22px 20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '18px',
                        minWidth: '0',
                      }}
                    >
                      <div style={{ fontSize: '26px', lineHeight: '1.1', letterSpacing: '-0.02em' }}>
                        Vendas
                        <br />
                        <span style={{ color: 'rgba(255,255,255,.6)' }}>Conectadas</span>
                      </div>
                      <div style={{ fontSize: '13px', lineHeight: '1.4', maxWidth: '300px' }}>
                        Conecte sua loja ou sistema de vendas. Os pedidos entram na fila de produção e o estoque liberado é publicado no
                        site.
                      </div>
                      <div>
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,.8)' }}>Canais ativos</div>
                        <div className="big-num" style={{ fontSize: '64px', letterSpacing: '-0.04em', lineHeight: '1.1' }}>
                          {v.integCount}
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            background: 'rgba(255,255,255,.12)',
                            borderRadius: '6px',
                            padding: '10px 12px',
                            fontSize: '13px',
                          }}
                        >
                          <span>Publicado para venda</span>
                          <span>{v.integPublicado} un</span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            background: 'rgba(255,255,255,.12)',
                            borderRadius: '6px',
                            padding: '10px 12px',
                            fontSize: '13px',
                          }}
                        >
                          <span>Pedidos recebidos</span>
                          <span>{v.integPedidos}</span>
                        </div>
                      </div>
                      <div style={{ flex: '1' }} />
                      <button
                        onClick={v.simulateOrder}
                        style={{
                          border: '0',
                          borderRadius: '6px',
                          padding: '14px',
                          fontSize: '14px',
                          cursor: 'pointer',
                          background: '#fff',
                          color: '#1E2F5E',
                        }}
                      >
                        Simular pedido recebido
                      </button>
                      <button
                        onClick={v.syncNow}
                        style={{
                          border: '0',
                          borderRadius: '6px',
                          padding: '12px',
                          fontSize: '13px',
                          cursor: 'pointer',
                          background: 'rgba(255,255,255,.16)',
                          color: '#fff',
                        }}
                      >
                        Sincronizar estoque agora
                      </button>
                    </div>
                    <div style={{ flex: '2.4 1 520px', display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0' }}>
                      <PendingSkuOrders stores={v.pendingStores} products={v.skuProducts} onLink={v.linkPendingSku} onRetry={v.syncNow} />
                      <div
                        data-tour="int-canais"
                        style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '8px', padding: '16px' }}
                      >
                        <div style={{ fontSize: '13px' }}>Canais de venda</div>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))',
                            gap: '8px',
                            marginTop: '14px',
                          }}
                        >
                          {(v.plats || []).map((p, $index) => (
                            <Fragment key={$index}>
                              <div
                                style={{
                                  background: 'var(--surf)',
                                  borderRadius: '8px',
                                  padding: '12px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '12px',
                                }}
                              >
                                <div
                                  style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '8px',
                                    flexShrink: '0',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '13px',
                                    fontWeight: '600',
                                    background: p?.tileBg,
                                    color: p?.tileColor,
                                  }}
                                >
                                  {p?.ini}
                                </div>
                                <div style={{ flex: '1', minWidth: '0' }}>
                                  <div style={{ fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {p?.nome}
                                  </div>
                                  <div
                                    style={{
                                      fontSize: '11px',
                                      color: p?.subColor,
                                      marginTop: '2px',
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                  >
                                    {p?.sub}
                                  </div>
                                </div>
                                <button
                                  onClick={p?.onClick}
                                  style={{
                                    border: '0',
                                    borderRadius: '6px',
                                    height: '32px',
                                    padding: '0 12px',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                    background: p?.btnBg,
                                    color: p?.btnColor,
                                    whiteSpace: 'nowrap',
                                    flexShrink: '0',
                                  }}
                                >
                                  {p?.btn}
                                </button>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      <div
                        style={{
                          background: 'var(--card)',
                          border: '1px solid var(--line)',
                          borderRadius: '8px',
                          padding: '16px',
                          minWidth: '0',
                        }}
                      >
                        <div style={{ fontSize: '13px' }}>Produtos no site</div>
                        <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>
                          O código (SKU) liga cada produto do site ao produto daqui. O site recebe só o estoque liberado para venda.
                        </div>
                        <div style={{ overflowX: 'auto', marginTop: '12px' }}>
                          <div style={{ minWidth: '520px' }}>
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'minmax(0,1.3fr) 160px 100px 110px',
                                gap: '14px',
                                fontSize: '11px',
                                color: 'var(--ink3)',
                                padding: '8px 4px',
                                borderBottom: '1px solid var(--line)',
                              }}
                            >
                              <span>Produto</span>
                              <span>SKU no site</span>
                              <span>Publicado</span>
                              <span>Situação</span>
                            </div>
                            {(v.skuRows || []).map((r, $index) => (
                              <Fragment key={$index}>
                                <div
                                  style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'minmax(0,1.3fr) 160px 100px 110px',
                                    gap: '14px',
                                    alignItems: 'center',
                                    fontSize: '13px',
                                    padding: '10px 4px',
                                    borderBottom: '1px solid var(--soft)',
                                  }}
                                >
                                  <span>{r?.nome}</span>
                                  <input
                                    className="dc-focus-2"
                                    value={r?.sku ?? ''}
                                    onChange={r?.onSku}
                                    placeholder="Ex.: BOLO-001"
                                    style={{
                                      width: '100%',
                                      height: '34px',
                                      border: '1px solid var(--line)',
                                      borderRadius: '6px',
                                      padding: '0 10px',
                                      fontSize: '13px',
                                      outline: 'none',
                                      background: 'var(--surf)',
                                    }}
                                  />
                                  <span>{r?.pub}</span>
                                  <span
                                    style={{
                                      fontSize: '11px',
                                      padding: '4px 8px',
                                      borderRadius: '4px',
                                      textAlign: 'center',
                                      background: r?.chipBg,
                                      color: r?.chipColor,
                                    }}
                                  >
                                    {r?.status}
                                  </span>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        <div
                          data-tour="int-api"
                          style={{
                            flex: '1 1 300px',
                            background: 'var(--card)',
                            border: '1px solid var(--line)',
                            borderRadius: '8px',
                            padding: '16px',
                            minWidth: '0',
                          }}
                        >
                          <div style={{ fontSize: '13px' }}>API e webhook</div>
                          <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>
                            Para sistemas próprios ou integrações sob medida.
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '14px 0 6px' }}>Chave de acesso</div>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <div
                              style={{
                                flex: '1',
                                minWidth: '0',
                                height: '38px',
                                display: 'flex',
                                alignItems: 'center',
                                background: 'var(--surf)',
                                borderRadius: '6px',
                                padding: '0 12px',
                                fontSize: '12px',
                                fontFamily: 'ui-monospace,monospace',
                                overflow: 'hidden',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {v.apiKeyMasked}
                            </div>
                            <button
                              onClick={v.copyKey}
                              style={{
                                border: '0',
                                borderRadius: '6px',
                                padding: '0 12px',
                                fontSize: '12px',
                                cursor: 'pointer',
                                background: 'var(--soft)',
                                color: 'var(--ink)',
                              }}
                            >
                              Copiar
                            </button>
                            <button
                              onClick={v.newKey}
                              style={{
                                border: '0',
                                borderRadius: '6px',
                                padding: '0 12px',
                                fontSize: '12px',
                                cursor: 'pointer',
                                background: 'var(--soft)',
                                color: 'var(--ink)',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              Gerar nova
                            </button>
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '14px 0 6px' }}>URL para receber pedidos</div>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <div
                              style={{
                                flex: '1',
                                minWidth: '0',
                                height: '38px',
                                display: 'flex',
                                alignItems: 'center',
                                background: 'var(--surf)',
                                borderRadius: '6px',
                                padding: '0 12px',
                                fontSize: '12px',
                                fontFamily: 'ui-monospace,monospace',
                                overflow: 'hidden',
                                whiteSpace: 'nowrap',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {v.webhookUrl}
                            </div>
                            <button
                              onClick={v.copyHook}
                              style={{
                                border: '0',
                                borderRadius: '6px',
                                padding: '0 12px',
                                fontSize: '12px',
                                cursor: 'pointer',
                                background: 'var(--soft)',
                                color: 'var(--ink)',
                              }}
                            >
                              Copiar
                            </button>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '4px',
                              marginTop: '14px',
                              fontSize: '11px',
                              fontFamily: 'ui-monospace,monospace',
                              color: 'var(--ink2)',
                            }}
                          >
                            <span>POST /pedidos · cria pedido na fila</span>
                            <span>GET /estoque · estoque liberado por SKU</span>
                            <span>PATCH /pedidos/:id · cancela ou altera</span>
                          </div>
                        </div>
                        <div
                          style={{
                            flex: '1 1 300px',
                            background: 'var(--card)',
                            border: '1px solid var(--line)',
                            borderRadius: '8px',
                            padding: '16px',
                            minWidth: '0',
                          }}
                        >
                          <div style={{ fontSize: '13px' }}>Atividade de sincronização</div>
                          <div
                            style={{ display: 'flex', flexDirection: 'column', marginTop: '10px', maxHeight: '260px', overflow: 'auto' }}
                          >
                            {(v.integLogs || []).map((l, $index) => (
                              <Fragment key={$index}>
                                <div
                                  style={{
                                    display: 'flex',
                                    gap: '10px',
                                    alignItems: 'flex-start',
                                    padding: '9px 0',
                                    borderBottom: '1px solid var(--soft)',
                                  }}
                                >
                                  <span
                                    style={{ fontSize: '11px', color: 'var(--ink3)', width: '38px', flexShrink: '0', paddingTop: '1px' }}
                                  >
                                    {l?.hora}
                                  </span>
                                  <div style={{ flex: '1', minWidth: '0' }}>
                                    <div style={{ fontSize: '13px' }}>{l?.titulo}</div>
                                    <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>{l?.desc}</div>
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                            {v.noLogs && (
                              <>
                                <div style={{ fontSize: '13px', color: 'var(--ink3)', padding: '16px 0' }}>
                                  Nenhuma atividade ainda. Conecte um canal para começar.
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
              {v.isProdutos && (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '10px' }}>
                      <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '8px', padding: '16px' }}>
                        <div style={{ fontSize: '13px' }}>Estoque interno</div>
                        <div style={{ fontSize: '30px', letterSpacing: '-0.03em', marginTop: '22px' }}>
                          {v.internoTotal}
                          <span style={{ color: 'var(--ink3)' }}> un</span>
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '4px' }}>Produzido, ainda não liberado</div>
                      </div>
                      <div style={{ background: '#1E2F5E', color: '#fff', borderRadius: '8px', padding: '16px' }}>
                        <div style={{ fontSize: '13px' }}>Liberado para venda</div>
                        <div style={{ fontSize: '30px', letterSpacing: '-0.03em', marginTop: '22px' }}>
                          {v.liberadoTotal}
                          <span style={{ color: 'rgba(255,255,255,.65)' }}> un</span>
                        </div>
                        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,.8)', marginTop: '4px' }}>
                          Disponível para venda direta
                        </div>
                      </div>
                      <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '8px', padding: '16px' }}>
                        <div style={{ fontSize: '13px' }}>Na fila de entrega</div>
                        <div style={{ fontSize: '30px', letterSpacing: '-0.03em', marginTop: '22px' }}>
                          {v.filaTotal}
                          <span style={{ color: 'var(--ink3)' }}> un</span>
                        </div>
                      </div>
                      <div style={{ background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '8px', padding: '16px' }}>
                        <div style={{ fontSize: '13px' }}>Vendas de hoje</div>
                        <div style={{ fontSize: '30px', letterSpacing: '-0.03em', marginTop: '22px' }}>{v.vendasTxt}</div>
                      </div>
                    </div>
                    <div
                      style={{
                        background: 'var(--card)',
                        border: '1px solid var(--line)',
                        borderRadius: '8px',
                        padding: '16px',
                        minWidth: '0',
                      }}
                    >
                      <div
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}
                      >
                        <div>
                          <div style={{ fontSize: '13px' }}>Produtos acabados</div>
                          <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>
                            O custo vem da ficha técnica × custo da matéria-prima.
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          {v.isAdmin && (
                            <>
                              <button
                                onClick={v.openCfgMargem}
                                title="Margem mínima de lucro"
                                style={{
                                  width: '36px',
                                  height: '36px',
                                  flexShrink: '0',
                                  border: '0',
                                  borderRadius: '6px',
                                  background: 'var(--soft)',
                                  color: 'var(--ink)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  cursor: 'pointer',
                                }}
                              >
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 24 24"
                                  style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round' }}
                                >
                                  <circle cx="12" cy="12" r="3" />
                                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
                                </svg>
                              </button>
                            </>
                          )}
                          {v.podeProduzir && (
                            <>
                              <button
                                data-tour="prod-novo"
                                onClick={v.openNovoProduto}
                                style={{
                                  border: '0',
                                  borderRadius: '6px',
                                  padding: '9px 14px',
                                  fontSize: '13px',
                                  cursor: 'pointer',
                                  background: '#1E2F5E',
                                  color: '#fff',
                                }}
                              >
                                + Novo produto
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                      <div style={{ overflowX: 'auto', marginTop: '12px' }}>
                        <div style={{ minWidth: '820px' }}>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateColumns: 'minmax(220px,2fr) 70px 110px 70px 120px 170px',
                              gap: '12px',
                              fontSize: '11px',
                              color: 'var(--ink3)',
                              padding: '8px 4px',
                              borderBottom: '1px solid var(--line)',
                            }}
                          >
                            <span>Produto</span>
                            <span>Interno</span>
                            <span>Liberado p/ venda</span>
                            <span>Na fila</span>
                            <span />
                            <span>Venda direta</span>
                          </div>
                          {(v.prodRows || []).map((p, $index) => (
                            <Fragment key={$index}>
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: 'minmax(220px,2fr) 70px 110px 70px 120px 170px',
                                  gap: '12px',
                                  alignItems: 'center',
                                  fontSize: '13px',
                                  padding: '12px 4px',
                                  borderBottom: '1px solid var(--soft)',
                                }}
                              >
                                <div style={{ minWidth: '0', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                                  {p?.canEdit && (
                                    <>
                                      <button
                                        className="dc-hover-1"
                                        data-tour="prod-edit"
                                        onClick={p?.onEdit}
                                        title="Editar"
                                        style={{
                                          width: '28px',
                                          height: '28px',
                                          flexShrink: '0',
                                          display: 'flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          border: '1px solid var(--line)',
                                          borderRadius: '6px',
                                          cursor: 'pointer',
                                          background: 'var(--surf)',
                                          color: 'var(--ink2)',
                                          padding: '0',
                                        }}
                                      >
                                        <svg
                                          width="13"
                                          height="13"
                                          viewBox="0 0 24 24"
                                          style={{
                                            fill: 'none',
                                            stroke: 'currentColor',
                                            strokeWidth: '2',
                                            strokeLinecap: 'round',
                                            strokeLinejoin: 'round',
                                          }}
                                        >
                                          <path d="M4 20h4L19 9l-4-4L4 16z" />
                                          <path d="M13.5 6.5l4 4" />
                                        </svg>
                                      </button>
                                    </>
                                  )}
                                  <div style={{ minWidth: '0' }}>
                                    <div>{p?.nome}</div>
                                    <div style={{ fontSize: '11px', color: 'var(--ink3)' }}>
                                      {p?.preco}
                                      {p?.showCusto && (
                                        <>
                                          {' '}
                                          · custo {p?.custo} · <span style={{ color: p?.margemColor }}>margem {p?.margem}</span>
                                        </>
                                      )}
                                    </div>
                                    <div style={{ fontSize: '11px', color: 'var(--redFg)' }}>{p?.margemAviso}</div>
                                  </div>
                                </div>
                                <span style={{ fontSize: '18px' }}>{p?.interno}</span>
                                <span style={{ fontSize: '18px', color: 'var(--acct)' }}>{p?.liberado}</span>
                                <span style={{ fontSize: '18px' }}>{p?.fila}</span>
                                {p?.canRelease && (
                                  <>
                                    <button
                                      onClick={p?.onRelease}
                                      style={{
                                        border: '1px solid var(--acct)',
                                        borderRadius: '6px',
                                        height: '34px',
                                        padding: '0 12px',
                                        fontSize: '12px',
                                        cursor: 'pointer',
                                        background: 'var(--surf)',
                                        color: 'var(--acct)',
                                      }}
                                    >
                                      Liberar interno
                                    </button>
                                  </>
                                )}
                                {p?.noRelease && (
                                  <>
                                    <span />
                                  </>
                                )}
                                {p?.noSell && (
                                  <>
                                    <span />
                                  </>
                                )}
                                {p?.canSell && (
                                  <>
                                    <div style={{ display: 'flex', gap: '6px' }}>
                                      <input
                                        className="dc-focus-2"
                                        type="number"
                                        min="1"
                                        value={p?.saleQtd ?? ''}
                                        onChange={p?.onQtd}
                                        style={{
                                          width: '56px',
                                          height: '34px',
                                          border: '1px solid var(--line)',
                                          borderRadius: '6px',
                                          textAlign: 'center',
                                          fontSize: '13px',
                                          outline: 'none',
                                          background: 'var(--surf)',
                                        }}
                                      />
                                      <button
                                        onClick={p?.onSell}
                                        style={{
                                          border: '0',
                                          borderRadius: '6px',
                                          height: '34px',
                                          padding: '0 14px',
                                          fontSize: '12px',
                                          cursor: 'pointer',
                                          background: p?.sellBg,
                                          color: p?.sellColor,
                                        }}
                                      >
                                        Vender
                                      </button>
                                    </div>
                                  </>
                                )}
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </div>
                      {v.pgProd?.show && (
                        <>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: '10px',
                              flexWrap: 'wrap',
                              marginTop: '12px',
                              paddingTop: '12px',
                              borderTop: '1px solid var(--soft)',
                            }}
                          >
                            <span style={{ fontSize: '12px', color: 'var(--ink3)' }}>{v.pgProd?.label}</span>
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <button
                                onClick={v.pgProd?.prev}
                                disabled={v.pgProd?.prevOff}
                                title="Anterior"
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  border: '1px solid var(--line)',
                                  borderRadius: '6px',
                                  background: 'var(--surf)',
                                  cursor: 'pointer',
                                  fontSize: '15px',
                                  color: 'var(--ink)',
                                  opacity: v.pgProd?.prevOp,
                                }}
                              >
                                ‹
                              </button>
                              {(v.pgProd?.pages || []).map((pgb, $index) => (
                                <Fragment key={$index}>
                                  <button
                                    onClick={pgb?.onClick}
                                    style={{
                                      minWidth: '32px',
                                      height: '32px',
                                      border: '1px solid var(--line)',
                                      borderRadius: '6px',
                                      background: pgb?.bg,
                                      color: pgb?.color,
                                      cursor: 'pointer',
                                      fontSize: '13px',
                                      padding: '0 6px',
                                    }}
                                  >
                                    {pgb?.n}
                                  </button>
                                </Fragment>
                              ))}
                              <button
                                onClick={v.pgProd?.next}
                                disabled={v.pgProd?.nextOff}
                                title="Próxima"
                                style={{
                                  width: '32px',
                                  height: '32px',
                                  border: '1px solid var(--line)',
                                  borderRadius: '6px',
                                  background: 'var(--surf)',
                                  cursor: 'pointer',
                                  fontSize: '15px',
                                  color: 'var(--ink)',
                                  opacity: v.pgProd?.nextOp,
                                }}
                              >
                                ›
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </>
              )}
            </main>
          </div>
        </div>
      </div>
      {v.mProd && (
        <>
          <div
            className="modal-wrap"
            onClick={v.closeModal}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '50',
            }}
          >
            <div
              onClick={v.stop}
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '600px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '24px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>Registrar produção</div>
                  <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '4px' }}>
                    A produção entra no estoque interno e a matéria-prima é baixada.
                  </div>
                </div>
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    background: 'var(--soft)',
                    borderRadius: '6px',
                    width: '34px',
                    height: '34px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    flexShrink: '0',
                  }}
                >
                  ×
                </button>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '18px 0 6px' }}>Produto</div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))',
                  gap: '4px',
                  background: 'var(--soft)',
                  borderRadius: '8px',
                  padding: '4px',
                }}
              >
                {(v.pfChips || []).map((c, $index) => (
                  <Fragment key={$index}>
                    <button
                      onClick={c?.onClick}
                      style={{
                        textAlign: 'left',
                        border: '0',
                        background: c?.bg,
                        color: 'var(--ink)',
                        boxShadow: c?.shadow,
                        borderRadius: '6px',
                        padding: '9px 10px',
                        fontSize: '13px',
                        cursor: 'pointer',
                      }}
                    >
                      {c?.nome}
                      <div style={{ fontSize: '11px', color: c?.subColor, marginTop: '2px' }}>{c?.sub}</div>
                    </button>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '12px', marginTop: '14px' }}>
                <div data-tour="pf-qtd">
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Quantidade produzida</div>
                  <input
                    className="dc-focus-2"
                    type="number"
                    min="1"
                    value={v.pf?.qtd ?? ''}
                    onChange={v.setPf?.qtd}
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '16px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Lote</div>
                  <input
                    className="dc-focus-2"
                    value={v.pf?.lote ?? ''}
                    onChange={v.setPf?.lote}
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '15px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Data de produção</div>
                  <input
                    className="dc-focus-2"
                    type="date"
                    value={v.pf?.data ?? ''}
                    onChange={v.setPf?.data}
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '15px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Validade</div>
                  <input
                    className="dc-focus-2"
                    type="date"
                    value={v.pf?.validade ?? ''}
                    onChange={v.setPf?.validade}
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '15px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Responsável</div>
                  <input
                    className="dc-focus-2"
                    value={v.pf?.resp ?? ''}
                    onChange={v.setPf?.resp}
                    placeholder="Quem produziu"
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '15px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Observações</div>
                  <textarea
                    className="dc-focus-2"
                    value={v.pf?.obs ?? ''}
                    onChange={v.setPf?.obs}
                    rows="2"
                    style={{
                      width: '100%',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '10px 12px',
                      fontSize: '14px',
                      outline: 'none',
                      background: 'var(--surf)',
                      resize: 'vertical',
                    }}
                  />
                </div>
              </div>
              <div data-tour="pf-consumo" style={{ background: 'var(--surf)', borderRadius: '8px', padding: '14px', marginTop: '14px' }}>
                <div style={{ fontSize: '12px', color: 'var(--ink2)' }}>Baixa de matéria-prima (ficha técnica × {v.pfQtd})</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                  {(v.pfConsumo || []).map((c, $index) => (
                    <Fragment key={$index}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', gap: '10px' }}>
                        <span>{c?.nome}</span>
                        <span style={{ color: c?.color }}>
                          −{c?.need} {c?.un} <span style={{ color: 'var(--ink3)' }}>· restam {c?.after}</span>
                        </span>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink2)', marginTop: '12px' }}>{v.pfFilaInfo}</div>
              {v.pfShort && (
                <>
                  <div style={{ fontSize: '12px', color: 'var(--redFg)', marginTop: '6px' }}>{v.pfShortMsg}</div>
                </>
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '8px',
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--line)',
                }}
              >
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: 'var(--soft)',
                    color: 'var(--ink)',
                  }}
                >
                  Cancelar
                </button>
                <button
                  onClick={v.registerProd}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: v.pfBtnBg,
                    color: '#fff',
                  }}
                >
                  Registrar produção
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {v.mDestino && (
        <>
          <div
            className="modal-wrap"
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '50',
            }}
          >
            <div
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '520px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '24px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'var(--brBg)',
                    color: 'var(--brFg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '15px',
                  }}
                >
                  ✓
                </div>
                <div style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>Destino da produção</div>
              </div>
              <div style={{ fontSize: '13px', color: 'var(--ink2)', marginTop: '6px', lineHeight: '1.4' }}>{v.dfIntro}</div>
              <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '16px 0 6px' }}>Quantidade a liberar</div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input
                  className="dc-focus-2"
                  type="number"
                  min="1"
                  value={v.df?.qtd ?? ''}
                  onChange={v.setDfQtd}
                  style={{
                    width: '120px',
                    height: '44px',
                    border: '1px solid var(--line)',
                    borderRadius: '6px',
                    padding: '0 12px',
                    fontSize: '16px',
                    outline: 'none',
                    background: 'var(--surf)',
                  }}
                />
                <span style={{ fontSize: '12px', color: 'var(--ink3)' }}>de {v.dfMax} un no estoque interno</span>
              </div>
              <div data-tour="df-box" style={{ background: 'var(--surf)', borderRadius: '8px', padding: '14px', marginTop: '14px' }}>
                <div style={{ fontSize: '12px', color: 'var(--ink2)' }}>Ao liberar</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                  {(v.dfAllocs || []).map((a, $index) => (
                    <Fragment key={$index}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
                        <span style={{ flex: '1', minWidth: '0' }}>
                          {a?.cliente}{' '}
                          <span style={{ color: 'var(--ink3)', fontSize: '11px' }}>
                            #{a?.id} · envio até {a?.prazo}
                          </span>
                        </span>
                        <span style={{ color: 'var(--acct)' }}>+{a?.take}</span>
                        <span style={{ fontSize: '11px', color: 'var(--ink3)', width: '76px', textAlign: 'right' }}>{a?.depois}</span>
                      </div>
                    </Fragment>
                  ))}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontSize: '13px',
                      borderTop: '1px solid var(--soft)',
                      paddingTop: '8px',
                    }}
                  >
                    <span style={{ flex: '1' }}>Estoque de vendas</span>
                    <span style={{ color: 'var(--acct)' }}>+{v.dfRest}</span>
                    <span style={{ width: '76px' }} />
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '8px',
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--line)',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  onClick={v.keepInterno}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: 'var(--soft)',
                    color: 'var(--ink)',
                  }}
                >
                  Manter no estoque interno
                </button>
                <button
                  data-tour="df-liberar"
                  onClick={v.releaseProd}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: '#1E2F5E',
                    color: '#fff',
                  }}
                >
                  Liberar para venda
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {v.mPedido && (
        <>
          <div
            className="modal-wrap"
            onClick={v.closeModal}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '50',
            }}
          >
            <div
              onClick={v.stop}
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '520px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '24px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>{v.ofTitle}</div>
                  <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '4px' }}>{v.ofSub}</div>
                </div>
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    background: 'var(--soft)',
                    borderRadius: '6px',
                    width: '34px',
                    height: '34px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    flexShrink: '0',
                  }}
                >
                  ×
                </button>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '16px 0 6px' }}>Cliente</div>
              <input
                className="dc-focus-2"
                value={v.of?.cliente ?? ''}
                onChange={v.setOf?.cliente}
                placeholder="Nome do cliente"
                style={{
                  width: '100%',
                  height: '44px',
                  border: '1px solid var(--line)',
                  borderRadius: '6px',
                  padding: '0 12px',
                  fontSize: '15px',
                  outline: 'none',
                  background: 'var(--surf)',
                }}
              />
              <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '14px 0 6px' }}>Produto</div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))',
                  gap: '4px',
                  background: 'var(--soft)',
                  borderRadius: '8px',
                  padding: '4px',
                }}
              >
                {(v.ofChips || []).map((c, $index) => (
                  <Fragment key={$index}>
                    <button
                      onClick={c?.onClick}
                      style={{
                        textAlign: 'left',
                        border: '0',
                        background: c?.bg,
                        color: 'var(--ink)',
                        boxShadow: c?.shadow,
                        borderRadius: '6px',
                        padding: '9px 10px',
                        fontSize: '13px',
                        cursor: 'pointer',
                      }}
                    >
                      {c?.nome}
                      <div style={{ fontSize: '11px', color: c?.subColor, marginTop: '2px' }}>{c?.sub}</div>
                    </button>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '12px', marginTop: '14px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Quantidade</div>
                  <input
                    className="dc-focus-2"
                    type="number"
                    min="1"
                    value={v.of?.qtd ?? ''}
                    onChange={v.setOf?.qtd}
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '16px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </div>
                <div data-tour="of-prazo">
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Data máxima de envio</div>
                  <input
                    className="dc-focus-2"
                    type="date"
                    value={v.of?.prazo ?? ''}
                    onChange={v.setOf?.prazo}
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '15px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </div>
              </div>
              <div data-tour="of-preview" style={{ fontSize: '12px', color: 'var(--ink2)', marginTop: '12px' }}>
                {v.ofPreview}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '8px',
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--line)',
                }}
              >
                {v.ofEdit && (
                  <>
                    <button
                      onClick={v.cancelOrder}
                      style={{
                        marginRight: 'auto',
                        border: '0',
                        borderRadius: '6px',
                        padding: '12px 14px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        background: 'transparent',
                        color: 'var(--redFg)',
                      }}
                    >
                      Cancelar pedido
                    </button>
                  </>
                )}
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: 'var(--soft)',
                    color: 'var(--ink)',
                  }}
                >
                  Cancelar
                </button>
                <button
                  onClick={v.createOrder}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: '#1E2F5E',
                    color: '#fff',
                  }}
                >
                  {v.ofBtn}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {v.mMaterial && (
        <>
          <div
            className="modal-wrap"
            onClick={v.closeModal}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '50',
            }}
          >
            <div
              onClick={v.stop}
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '540px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '24px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>{v.mfTitle}</div>
                  <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '4px' }}>{v.mfSub}</div>
                </div>
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    background: 'var(--soft)',
                    borderRadius: '6px',
                    width: '34px',
                    height: '34px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    flexShrink: '0',
                  }}
                >
                  ×
                </button>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '18px 0 6px' }}>Nome</div>
              <input
                className="dc-focus-2"
                autoFocus
                value={v.mf?.nome ?? ''}
                onChange={v.setMf?.nome}
                placeholder="Ex.: Leite condensado"
                style={{
                  width: '100%',
                  height: '44px',
                  border: '1px solid var(--line)',
                  borderRadius: '6px',
                  padding: '0 12px',
                  fontSize: '15px',
                  outline: 'none',
                  background: 'var(--surf)',
                }}
              />
              <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '16px 0 8px' }}>Controlar por</div>
              <div
                data-tour="mf-unidade"
                style={{ display: 'flex', gap: '4px', background: 'var(--soft)', borderRadius: '8px', padding: '4px' }}
              >
                {(v.unitGroups || []).map((g, $index) => (
                  <Fragment key={$index}>
                    <button
                      onClick={g?.onClick}
                      style={{
                        flex: '1',
                        border: '0',
                        borderRadius: '6px',
                        padding: '9px 6px',
                        fontSize: '13px',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        background: g?.bg,
                        color: 'var(--ink)',
                        boxShadow: g?.shadow,
                      }}
                    >
                      {g?.titulo}
                    </button>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', color: 'var(--ink2)', marginRight: '4px' }}>Unidade</span>
                {(v.unitItems || []).map((u, $index) => (
                  <Fragment key={$index}>
                    <button
                      onClick={u?.onClick}
                      style={{
                        border: `1px solid ${u?.border ?? ''}`,
                        background: u?.bg,
                        color: u?.color,
                        borderRadius: '14px',
                        padding: '5px 12px',
                        fontSize: '12px',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {u?.label}
                    </button>
                  </Fragment>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: '12px', marginTop: '16px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Custo por {v.mf?.un} (R$)</div>
                  <div style={{ position: 'relative' }}>
                    <input
                      className="dc-focus-2"
                      type="number"
                      min="0"
                      step="0.01"
                      value={v.mf?.custo ?? ''}
                      onChange={v.setMf?.custo}
                      placeholder="0,00"
                      style={{
                        width: '100%',
                        height: '44px',
                        border: '1px solid var(--line)',
                        borderRadius: '6px',
                        padding: '0 44px 0 12px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'var(--surf)',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '0',
                        bottom: '0',
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: '12px',
                        color: 'var(--ink3)',
                      }}
                    >
                      R$
                    </span>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Estoque atual</div>
                  <div style={{ position: 'relative' }}>
                    <input
                      className="dc-focus-2"
                      type="number"
                      min="0"
                      value={v.mf?.qtd ?? ''}
                      onChange={v.setMf?.qtd}
                      placeholder="0"
                      style={{
                        width: '100%',
                        height: '44px',
                        border: '1px solid var(--line)',
                        borderRadius: '6px',
                        padding: '0 44px 0 12px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'var(--surf)',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '0',
                        bottom: '0',
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: '12px',
                        color: 'var(--ink3)',
                      }}
                    >
                      {v.mf?.un}
                    </span>
                  </div>
                </div>
                <div data-tour="mf-minimo">
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Estoque mínimo</div>
                  <div style={{ position: 'relative' }}>
                    <input
                      className="dc-focus-2"
                      type="number"
                      min="0"
                      value={v.mf?.min ?? ''}
                      onChange={v.setMf?.min}
                      placeholder="0"
                      style={{
                        width: '100%',
                        height: '44px',
                        border: '1px solid var(--line)',
                        borderRadius: '6px',
                        padding: '0 44px 0 12px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'var(--surf)',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        right: '12px',
                        top: '0',
                        bottom: '0',
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: '12px',
                        color: 'var(--ink3)',
                      }}
                    >
                      {v.mf?.un}
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '6px' }}>
                No mínimo ou abaixo, o item aparece como “Comprar” e gera aviso.
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                  background: 'var(--surf)',
                  borderRadius: '8px',
                  padding: '12px 14px',
                  marginTop: '14px',
                }}
              >
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--ink3)' }}>Valor em estoque</div>
                  <div style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>{v.mfValor}</div>
                </div>
                <span style={{ fontSize: '11px', padding: '4px 8px', borderRadius: '4px', background: v.mfChipBg, color: v.mfChipColor }}>
                  {v.mfStatus}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '8px',
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--line)',
                }}
              >
                {v.mfEdit && (
                  <>
                    <button
                      onClick={v.deleteMaterial}
                      style={{
                        marginRight: 'auto',
                        border: '0',
                        borderRadius: '6px',
                        padding: '12px 14px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        background: 'transparent',
                        color: 'var(--redFg)',
                      }}
                    >
                      Excluir item
                    </button>
                  </>
                )}
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: 'var(--soft)',
                    color: 'var(--ink)',
                  }}
                >
                  Cancelar
                </button>
                <button
                  onClick={v.addMaterial}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: '#1E2F5E',
                    color: '#fff',
                  }}
                >
                  {v.mfBtn}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {v.anyMenu && (
        <>
          <div onClick={v.closeMenus} style={{ position: 'fixed', inset: '0', zIndex: '40' }} />
        </>
      )}
      {v.mConta && (
        <>
          <div
            className="modal-wrap conta-wrap"
            onClick={v.closeModal}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '50',
            }}
          >
            <div
              className={`conta-box ${v.ct?.telaCls ?? ''}`}
              onClick={v.stop}
              style={{
                background: 'var(--card)',
                borderRadius: '20px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '920px',
                height: 'min(700px,calc(100vh - 40px))',
                display: 'flex',
                overflow: 'hidden',
                animation: 'min .2s ease-out',
              }}
            >
              <nav
                className="conta-nav"
                style={{
                  width: '224px',
                  flexShrink: '0',
                  borderRight: '1px solid var(--line)',
                  padding: '18px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  background: 'var(--bg1)',
                  overflow: 'auto',
                }}
              >
                <div
                  className="conta-navtit"
                  style={{ fontSize: '22px', fontWeight: '600', letterSpacing: '-0.02em', padding: '2px 10px 14px' }}
                >
                  Configurações
                </div>
                {(v.ctNav || []).map((n, $index) => (
                  <Fragment key={$index}>
                    <button
                      onClick={n?.onClick}
                      style={{
                        display: 'flex',
                        gap: '10px',
                        alignItems: 'center',
                        textAlign: 'left',
                        border: '0',
                        borderRadius: '10px',
                        padding: '10px 10px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        background: n?.bg,
                        color: n?.color,
                      }}
                    >
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        style={{
                          flexShrink: '0',
                          fill: 'none',
                          stroke: 'currentColor',
                          strokeWidth: '1.8',
                          strokeLinecap: 'round',
                          strokeLinejoin: 'round',
                        }}
                      >
                        <path d={n?.ico} />
                      </svg>
                      {n?.label}
                    </button>
                  </Fragment>
                ))}
              </nav>
              <div className="conta-menu">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    padding: 'calc(14px + env(safe-area-inset-top)) 4px 14px',
                  }}
                >
                  <div style={{ fontSize: '28px', fontWeight: '600', letterSpacing: '-0.02em' }}>Configurações</div>
                  <button className="conta-x" onClick={v.closeModal} aria-label="Fechar">
                    ×
                  </button>
                </div>
                <div className="grp">
                  <button className="row" onClick={v.ctIrPerfil}>
                    {v.fotoUrl && (
                      <>
                        <span className="pm-av" role="img" aria-label="" style={{ backgroundImage: `url('${v.fotoUrl ?? ''}')` }} />
                      </>
                    )}
                    {v.semFoto && (
                      <>
                        <span className="pm-av">{v.initials}</span>
                      </>
                    )}
                    <span className="rt">
                      <span style={{ display: 'block', fontSize: '17px', fontWeight: '600' }}>{v.profile?.nome}</span>
                      <div className="rs" style={{ overflowWrap: 'anywhere' }}>
                        {v.profile?.email}
                      </div>
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      style={{
                        fill: 'none',
                        stroke: 'var(--ink3)',
                        strokeWidth: '2',
                        strokeLinecap: 'round',
                        strokeLinejoin: 'round',
                        flexShrink: '0',
                      }}
                    >
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
                <div className="grp" style={{ marginTop: '16px' }}>
                  {(v.ctMenu || []).map((n, $index) => (
                    <Fragment key={$index}>
                      <button className="row" onClick={n?.onClick}>
                        <span className="ri">
                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            style={{
                              fill: 'none',
                              stroke: 'currentColor',
                              strokeWidth: '1.8',
                              strokeLinecap: 'round',
                              strokeLinejoin: 'round',
                            }}
                          >
                            <path d={n?.ico} />
                          </svg>
                        </span>
                        <span className="rt">
                          {n?.label}
                          <div className="rs">{n?.desc}</div>
                        </span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          style={{
                            fill: 'none',
                            stroke: 'var(--ink3)',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            flexShrink: '0',
                          }}
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </Fragment>
                  ))}
                </div>
                <button className="conta-sair" onClick={v.logout}>
                  Sair da conta
                </button>
              </div>
              <div className="conta-body" style={{ flex: '1', minWidth: '0', overflow: 'auto', padding: '24px 28px 30px' }}>
                <div className="conta-top">
                  <button className="conta-voltar" onClick={v.ctVoltar}>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                    >
                      <path d="M15 6l-6 6 6 6" />
                    </svg>
                    Voltar
                  </button>
                  <div style={{ fontSize: '16px', fontWeight: '600', whiteSpace: 'nowrap' }}>{v.ct?.titulo}</div>
                  <button className="conta-x" onClick={v.closeModal} aria-label="Fechar">
                    ×
                  </button>
                </div>
                <div className="conta-sub-m">{v.ct?.sub}</div>
                <div
                  className="conta-cab"
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}
                >
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: '600', letterSpacing: '-0.02em' }}>{v.ct?.titulo}</div>
                    <div style={{ fontSize: '14px', color: 'var(--ink3)', marginTop: '4px' }}>{v.ct?.sub}</div>
                  </div>
                  <button
                    onClick={v.closeModal}
                    title="Fechar"
                    style={{
                      border: '0',
                      background: 'var(--soft)',
                      borderRadius: '50%',
                      width: '34px',
                      height: '34px',
                      cursor: 'pointer',
                      fontSize: '17px',
                      flexShrink: '0',
                      color: 'var(--ink)',
                    }}
                  >
                    ×
                  </button>
                </div>
                {v.ctPerfil && (
                  <>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginTop: '22px' }}>
                      {v.fotoUrl && (
                        <>
                          <div
                            role="img"
                            aria-label="Sua foto"
                            style={{
                              width: '96px',
                              height: '96px',
                              borderRadius: '50%',
                              background: 'var(--soft)',
                              backgroundImage: `url('${v.fotoUrl ?? ''}')`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                              backgroundRepeat: 'no-repeat',
                            }}
                          />
                        </>
                      )}
                      {v.semFoto && (
                        <>
                          <div
                            style={{
                              width: '96px',
                              height: '96px',
                              borderRadius: '50%',
                              background: '#1E2F5E',
                              color: '#fff',
                              fontSize: '32px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {v.initials}
                          </div>
                        </>
                      )}
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <label className="pill pill-2" style={{ padding: '9px 16px', fontSize: '13px' }}>
                          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={v.pickFoto} style={{ display: 'none' }} />
                          {v.ct?.fotoBtn}
                        </label>
                        {v.fotoUrl && (
                          <>
                            <button
                              onClick={v.removerFoto}
                              style={{
                                border: '0',
                                background: 'transparent',
                                padding: '9px 10px',
                                fontSize: '13px',
                                cursor: 'pointer',
                                color: 'var(--redFg)',
                              }}
                            >
                              Remover
                            </button>
                          </>
                        )}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--ink3)', textAlign: 'center' }}>
                        JPG, PNG ou WebP. A foto é cortada em quadrado e reduzida antes do envio.
                      </div>
                    </div>
                    <div className="g-tit">Seus dados</div>
                    <div
                      className="grp"
                      style={{ padding: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '14px' }}
                    >
                      <div style={{ gridColumn: '1/-1' }}>
                        <div className="fl-lbl">Nome</div>
                        <input className="fl" value={v.ctF?.nome ?? ''} onChange={v.setCt?.nome} />
                      </div>
                      <div>
                        <div className="fl-lbl" style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <span>E-mail de acesso</span>
                          <span style={{ fontSize: '12px', color: v.ct?.verifCor }}>{v.ct?.verifTxt}</span>
                        </div>
                        <input className="fl" type="email" value={v.ctF?.email ?? ''} onChange={v.setCt?.email} />
                      </div>
                      <div>
                        <div className="fl-lbl">Telefone</div>
                        <input
                          className="fl"
                          type="tel"
                          value={v.ctF?.telefone ?? ''}
                          onChange={v.setCt?.telefone}
                          placeholder="(11) 99999-9999"
                        />
                      </div>
                      <div style={{ gridColumn: '1/-1' }}>
                        <div className="fl-lbl">Cargo</div>
                        <input className="fl" value={v.ctF?.cargo ?? ''} onChange={v.setCt?.cargo} />
                      </div>
                      {v.ct?.emailMudou && (
                        <>
                          <div style={{ gridColumn: '1/-1', background: 'var(--brBg)', borderRadius: '12px', padding: '12px' }}>
                            <div style={{ fontSize: '13px', color: 'var(--brFg)', marginBottom: '8px', lineHeight: '1.45' }}>
                              Para trocar o e-mail de acesso, confirme com sua senha atual. Avisaremos o e-mail antigo.
                            </div>
                            <input
                              className="fl"
                              type="password"
                              autoComplete="current-password"
                              value={v.ctF?.senhaEmail ?? ''}
                              onChange={v.setCt?.senhaEmail}
                              placeholder="Senha atual"
                              style={{ background: 'var(--surf)' }}
                            />
                          </div>
                        </>
                      )}
                    </div>
                    <div className="conta-acao fixa" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '18px' }}>
                      <button className="pill" onClick={v.salvarPerfilCt}>
                        Salvar perfil
                      </button>
                    </div>
                  </>
                )}
                {v.ctSeguranca && (
                  <>
                    <div className="g-tit">Acesso</div>
                    <div className="grp">
                      {(v.ctInfos || []).map((i, $index) => (
                        <Fragment key={$index}>
                          <div className="row">
                            <span className="ri">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                style={{
                                  fill: 'none',
                                  stroke: 'currentColor',
                                  strokeWidth: '1.8',
                                  strokeLinecap: 'round',
                                  strokeLinejoin: 'round',
                                }}
                              >
                                <path d={i?.ico} />
                              </svg>
                            </span>
                            <span className="rt">{i?.k}</span>
                            <span className="rv">{i?.v}</span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <div className="g-tit">Trocar senha</div>
                    <div
                      className="grp"
                      style={{ padding: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '14px' }}
                    >
                      <div style={{ gridColumn: '1/-1' }}>
                        <div className="fl-lbl">Senha atual</div>
                        <input
                          className="fl"
                          type="password"
                          autoComplete="current-password"
                          value={v.ctF?.atual ?? ''}
                          onChange={v.setCt?.atual}
                        />
                      </div>
                      <div>
                        <div className="fl-lbl">Nova senha</div>
                        <input
                          className="fl"
                          type="password"
                          autoComplete="new-password"
                          value={v.ctF?.nova ?? ''}
                          onChange={v.setCt?.nova}
                          placeholder="8+ caracteres, letras e números"
                        />
                        {v.ct?.forca && (
                          <>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
                              <div style={{ flex: '1', height: '4px', background: 'var(--soft)', borderRadius: '2px', overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: v.ct?.forca?.pct, background: v.ct?.forca?.cor }} />
                              </div>
                              <span style={{ fontSize: '11px', color: 'var(--ink2)', whiteSpace: 'nowrap' }}>{v.ct?.forca?.txt}</span>
                            </div>
                          </>
                        )}
                      </div>
                      <div>
                        <div className="fl-lbl">Repita a nova senha</div>
                        <input
                          className="fl"
                          type="password"
                          autoComplete="new-password"
                          value={v.ctF?.conf ?? ''}
                          onChange={v.setCt?.conf}
                        />
                      </div>
                    </div>
                    <div className="conta-acao" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
                      <button className="pill" onClick={v.trocarSenhaCt}>
                        Trocar senha
                      </button>
                    </div>
                    <div className="g-tit">Sessões</div>
                    <div className="grp">
                      <button className="row" onClick={v.encerrarSessoes}>
                        <span className="ri">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            style={{
                              fill: 'none',
                              stroke: 'currentColor',
                              strokeWidth: '1.8',
                              strokeLinecap: 'round',
                              strokeLinejoin: 'round',
                            }}
                          >
                            <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" />
                          </svg>
                        </span>
                        <span className="rt">
                          Sair dos outros dispositivos
                          <div className="rs">Use se perdeu um aparelho ou entrou em um computador emprestado.</div>
                        </span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          style={{
                            fill: 'none',
                            stroke: 'var(--ink3)',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            flexShrink: '0',
                          }}
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </div>
                  </>
                )}
                {v.ctNotif && (
                  <>
                    <div className="g-tit">Por e-mail · {v.profile?.email}</div>
                    {v.ct?.emailTrava && (
                      <>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '12px',
                            flexWrap: 'wrap',
                            background: 'var(--brBg)',
                            color: 'var(--brFg)',
                            borderRadius: '14px',
                            padding: '12px 14px',
                            marginBottom: '10px',
                            fontSize: '13px',
                            lineHeight: '1.45',
                          }}
                        >
                          <span>{v.ct?.emailTravaTxt}</span>
                          <button className="pill" onClick={v.ctVerPlanos} style={{ padding: '8px 14px', fontSize: '13px' }}>
                            Ver planos
                          </button>
                        </div>
                      </>
                    )}
                    <div className="grp">
                      {(v.ctPrefs || []).map((a, $index) => (
                        <Fragment key={$index}>
                          <button className="row" onClick={a?.onClick} style={{ opacity: a?.op }}>
                            <span className="rt">
                              {a?.label}
                              <div className="rs">{a?.sub}</div>
                            </span>
                            <span className="tg" style={{ background: a?.track, justifyContent: a?.justify }}>
                              <span />
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <div className="g-tit">Neste aparelho</div>
                    <div className="grp">
                      <div className="row">
                        <span className="rt">
                          Avisos no computador ou celular
                          <div className="rs">{v.ct?.navTxt}</div>
                        </span>
                        {v.pedirPermissao && (
                          <>
                            <button className="pill" onClick={v.ativarNotif} style={{ padding: '8px 16px', fontSize: '13px' }}>
                              Ativar
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    {v.isAdmin && (
                      <>
                        <div className="g-tit">No sino, para toda a equipe</div>
                        {v.ct?.sinoTrava && (
                          <>
                            <div
                              style={{
                                background: 'var(--brBg)',
                                color: 'var(--brFg)',
                                borderRadius: '14px',
                                padding: '12px 14px',
                                marginBottom: '10px',
                                fontSize: '13px',
                                lineHeight: '1.45',
                              }}
                            >
                              {v.ct?.sinoTravaTxt}
                            </div>
                          </>
                        )}
                        <div className="grp">
                          {(v.ctAlertas || []).map((a, $index) => (
                            <Fragment key={$index}>
                              <button className="row" onClick={a?.onClick} style={{ opacity: a?.op }}>
                                <span className="rt">{a?.label}</span>
                                {a?.lock && (
                                  <>
                                    <span className="lock">{a?.lock}</span>
                                  </>
                                )}
                                <span className="tg" style={{ background: a?.track, justifyContent: a?.justify }}>
                                  <span />
                                </span>
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}
                {v.ctAparencia && (
                  <>
                    <div className="g-tit">Tema neste aparelho</div>
                    <div className="grp" style={{ padding: '18px 18px 16px' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: '16px', maxWidth: '460px' }}>
                        {(v.ctTemas || []).map((t, $index) => (
                          <Fragment key={$index}>
                            <button className="th-card" onClick={t?.onClick}>
                              <span className="th-prev" style={{ background: t?.bg, boxShadow: t?.ring }}>
                                <i style={{ width: '34%', height: '8px', margin: '0 auto 4px', background: t?.c1 }} />
                                <i style={{ height: '14px', width: '70%', margin: '0 auto', background: t?.c2 }} />
                                <i style={{ height: '6px', width: '54%', margin: '0 auto', background: t?.c2 }} />
                                <i style={{ flex: '1', marginTop: '4px', background: t?.c2 }} />
                                {t?.on && (
                                  <>
                                    <i className="th-ok">✓</i>
                                  </>
                                )}
                              </span>
                              <span style={{ fontWeight: t?.peso }}>{t?.nome}</span>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="g-tit">Ajuda</div>
                    <div className="grp">
                      <button className="row" onClick={v.ctTutorial}>
                        <span className="ri">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            style={{
                              fill: 'none',
                              stroke: 'currentColor',
                              strokeWidth: '1.8',
                              strokeLinecap: 'round',
                              strokeLinejoin: 'round',
                            }}
                          >
                            <path d="M12 22a10 10 0 100-20 10 10 0 000 20zM9.1 9a3 3 0 015.8 1c0 2-3 3-3 3M12 17h.01" />
                          </svg>
                        </span>
                        <span className="rt">
                          Ver tutorial
                          <div className="rs">Reveja o passo a passo pelas páginas do sistema.</div>
                        </span>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          style={{
                            fill: 'none',
                            stroke: 'var(--ink3)',
                            strokeWidth: '2',
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                            flexShrink: '0',
                          }}
                        >
                          <path d="M9 6l6 6-6 6" />
                        </svg>
                      </button>
                    </div>
                  </>
                )}
                {v.ctEmpresa && (
                  <>
                    <div className="g-tit">Dados da empresa</div>
                    <div
                      className="grp"
                      style={{ padding: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '14px' }}
                    >
                      <div style={{ gridColumn: '1/-1' }}>
                        <div className="fl-lbl">Nome da empresa</div>
                        <input className="fl" value={v.ctF?.empresa ?? ''} onChange={v.setCt?.empresa} />
                      </div>
                      <div>
                        <div className="fl-lbl">CNPJ ou CPF</div>
                        <input className="fl" value={v.ctF?.documento ?? ''} onChange={v.setCt?.documento} placeholder="Só números" />
                      </div>
                      <div>
                        <div className="fl-lbl">Telefone da empresa</div>
                        <input
                          className="fl"
                          type="tel"
                          value={v.ctF?.emTelefone ?? ''}
                          onChange={v.setCt?.emTelefone}
                          placeholder="(11) 3333-4444"
                        />
                      </div>
                    </div>
                    <div className="g-tit">Segmento</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: '8px' }}>
                      {(v.ctSegs || []).map((g, $index) => (
                        <Fragment key={$index}>
                          <button
                            onClick={g?.onClick}
                            style={{
                              textAlign: 'left',
                              border: `1.5px solid ${g?.border ?? ''}`,
                              background: g?.bg,
                              color: g?.color,
                              borderRadius: '12px',
                              padding: '11px 12px',
                              fontSize: '13px',
                              cursor: 'pointer',
                            }}
                          >
                            {g?.nome}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <div className="g-tit">Regras</div>
                    <div className="grp">
                      <div className="row">
                        <span className="rt">
                          Prazo padrão de envio
                          <div className="rs">Dias depois do pedido</div>
                        </span>
                        <input
                          className="fl"
                          type="number"
                          min="0"
                          value={v.ctF?.prazoPadrao ?? ''}
                          onChange={v.setCt?.prazoPadrao}
                          style={{ width: '90px', textAlign: 'center' }}
                        />
                      </div>
                      <div className="row">
                        <span className="rt">
                          Margem mínima de lucro
                          <div className="rs">% do preço · usada no aviso de margem e no preço sugerido</div>
                        </span>
                        {v.ct?.margemTrava && (
                          <>
                            <button
                              className="lock"
                              onClick={v.ctVerPlanos}
                              style={{ border: '0', cursor: 'pointer', fontSize: '12px', padding: '6px 10px' }}
                            >
                              Plano Profissional
                            </button>
                          </>
                        )}
                        {v.ct?.margemLivre && (
                          <>
                            <input
                              className="fl"
                              type="number"
                              min="0"
                              max="99"
                              value={v.ctF?.margemMin ?? ''}
                              onChange={v.setCt?.margemMin}
                              style={{ width: '90px', textAlign: 'center' }}
                            />
                          </>
                        )}
                      </div>
                    </div>
                    <div className="g-tit">Depois de registrar uma produção</div>
                    <div className="grp">
                      {(v.ctDestinos || []).map((c, $index) => (
                        <Fragment key={$index}>
                          <button className="row" onClick={c?.onClick}>
                            <span className="rt">
                              {c?.label}
                              <div className="rs">{c?.sub}</div>
                            </span>
                            <span
                              style={{
                                width: '22px',
                                height: '22px',
                                borderRadius: '50%',
                                border: `2px solid ${c?.radio ?? ''}`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: '0',
                              }}
                            >
                              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: c?.dot }} />
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <div className="conta-acao fixa" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '18px' }}>
                      <button className="pill" onClick={v.salvarEmpresaCt}>
                        Salvar empresa
                      </button>
                    </div>
                  </>
                )}
                {v.ctPlano && (
                  <>
                    {v.ct?.pvMain && (
                      <>
                        <div
                          className="grp plano-hero"
                          style={{
                            padding: '24px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: '16px',
                            alignItems: 'center',
                            marginTop: '22px',
                          }}
                        >
                          <div style={{ minWidth: '0' }}>
                            <div style={{ fontSize: '12px', letterSpacing: '.09em', color: 'var(--ink3)' }}>{v.ct?.planoRotulo}</div>
                            <div
                              className="plano-hero-nome"
                              style={{ fontSize: '32px', fontWeight: '600', letterSpacing: '-0.02em', marginTop: '8px' }}
                            >
                              {v.ct?.planoNome}
                            </div>
                            <div style={{ fontSize: '16px', color: 'var(--ink2)', marginTop: '6px' }}>{v.ct?.planoPreco}</div>
                            <div style={{ fontSize: '14px', color: v.ct?.planoSubCor, marginTop: '6px' }}>{v.ct?.planoSub}</div>
                          </div>
                          <div
                            className="plano-hero-ico"
                            style={{
                              width: '68px',
                              height: '68px',
                              borderRadius: '18px',
                              background: 'var(--soft)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: '0',
                            }}
                          >
                            <svg width="30" height="30" viewBox="0 0 24 24" style={{ fill: 'var(--ink)' }}>
                              <path d="M12 2c.6 4.6 2.4 7.4 10 10-7.6 2.6-9.4 5.4-10 10-.6-4.6-2.4-7.4-10-10 7.6-2.6 9.4-5.4 10-10z" />
                            </svg>
                          </div>
                        </div>
                        <div className="grp" style={{ marginTop: '14px' }}>
                          <button className="row" onClick={v.ctVerPlanos}>
                            <span className="ri">
                              <svg
                                width="17"
                                height="17"
                                viewBox="0 0 24 24"
                                style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round' }}
                              >
                                <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
                                <path d="M3 10h18" />
                              </svg>
                            </span>
                            <span className="rt">
                              {v.ct?.planoBtn}
                              <div className="rs">{v.ct?.planoBtnSub}</div>
                            </span>
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              style={{
                                fill: 'none',
                                stroke: 'var(--ink3)',
                                strokeWidth: '2',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                flexShrink: '0',
                              }}
                            >
                              <path d="M9 6l6 6-6 6" />
                            </svg>
                          </button>
                          <button className="row" onClick={v.ctHistorico}>
                            <span className="ri">
                              <svg
                                width="17"
                                height="17"
                                viewBox="0 0 24 24"
                                style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round' }}
                              >
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 7v5l3 2" />
                              </svg>
                            </span>
                            <span className="rt">
                              Histórico de pagamentos
                              <div className="rs">Pagamentos feitos e recibos</div>
                            </span>
                            <span className="rv">{v.ct?.qtdPag}</span>
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              style={{
                                fill: 'none',
                                stroke: 'var(--ink3)',
                                strokeWidth: '2',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                flexShrink: '0',
                              }}
                            >
                              <path d="M9 6l6 6-6 6" />
                            </svg>
                          </button>
                          <button className="row" onClick={v.ctDetalhes}>
                            <span className="ri">
                              <svg
                                width="17"
                                height="17"
                                viewBox="0 0 24 24"
                                style={{
                                  fill: 'none',
                                  stroke: 'currentColor',
                                  strokeWidth: '1.8',
                                  strokeLinecap: 'round',
                                  strokeLinejoin: 'round',
                                }}
                              >
                                <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                                <path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" />
                              </svg>
                            </span>
                            <span className="rt">
                              Detalhes do plano
                              <div className="rs">Recursos liberados e limites em uso</div>
                            </span>
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              style={{
                                fill: 'none',
                                stroke: 'var(--ink3)',
                                strokeWidth: '2',
                                strokeLinecap: 'round',
                                strokeLinejoin: 'round',
                                flexShrink: '0',
                              }}
                            >
                              <path d="M9 6l6 6-6 6" />
                            </svg>
                          </button>
                        </div>
                        {v.ct?.podeCancelar && (
                          <>
                            <button
                              className="pill pill-red"
                              onClick={v.ctCancelar}
                              style={{
                                width: '100%',
                                marginTop: '14px',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '14px',
                                padding: '17px 18px',
                                fontSize: '15px',
                              }}
                            >
                              <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '2.2', strokeLinecap: 'round' }}
                              >
                                <path d="M9 5v14M15 5v14" />
                              </svg>
                              Cancelar assinatura
                            </button>
                          </>
                        )}
                        <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '16px', lineHeight: '1.55' }}>
                          Os pagamentos são processados pela AbacatePay, com Pix ou cartão. Não há renovação automática: você paga cada
                          período quando quiser continuar.
                        </div>
                      </>
                    )}
                    {v.ct?.pvSub && (
                      <>
                        <button
                          className="conta-voltar-pv"
                          onClick={v.ctVoltarPlano}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            border: '0',
                            background: 'transparent',
                            cursor: 'pointer',
                            color: 'var(--acct)',
                            fontSize: '14px',
                            padding: '6px 0',
                            marginTop: '14px',
                          }}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            style={{
                              fill: 'none',
                              stroke: 'currentColor',
                              strokeWidth: '2',
                              strokeLinecap: 'round',
                              strokeLinejoin: 'round',
                            }}
                          >
                            <path d="M15 6l-6 6 6 6" />
                          </svg>
                          Assinatura
                        </button>
                      </>
                    )}
                    {v.ct?.pvHistorico && (
                      <>
                        <div className="g-tit">Histórico de pagamentos</div>
                        {v.ct?.semCobrancas && (
                          <>
                            <div className="grp">
                              <div className="row" style={{ color: 'var(--ink3)' }}>
                                Nenhum pagamento ainda.
                              </div>
                            </div>
                          </>
                        )}
                        <div className="grp">
                          {(v.ctCobrancas || []).map((c, $index) => (
                            <Fragment key={$index}>
                              <div className="row">
                                <span className="rt">
                                  {c?.titulo}
                                  <div className="rs">{c?.sub}</div>
                                </span>
                                <span style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                                  <div style={{ fontSize: '15px' }}>{c?.valor}</div>
                                  <span
                                    style={{
                                      fontSize: '11px',
                                      padding: '2px 8px',
                                      borderRadius: '8px',
                                      background: c?.chipBg,
                                      color: c?.chipColor,
                                    }}
                                  >
                                    {c?.status}
                                  </span>
                                </span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </>
                    )}
                    {v.ct?.pvDetalhes && (
                      <>
                        <div className="g-tit">{v.ct?.detTitulo}</div>
                        <div className="grp">
                          {(v.ctRecursos || []).map((r, $index) => (
                            <Fragment key={$index}>
                              <div className="row">
                                <span className="rt">
                                  {r?.label}
                                  {r?.barra && (
                                    <>
                                      <div
                                        style={{
                                          height: '5px',
                                          background: 'var(--soft)',
                                          borderRadius: '3px',
                                          marginTop: '8px',
                                          overflow: 'hidden',
                                          maxWidth: '260px',
                                        }}
                                      >
                                        <div style={{ height: '100%', width: r?.barra, background: r?.barraCor, borderRadius: '3px' }} />
                                      </div>
                                    </>
                                  )}
                                </span>
                                {r?.lock && (
                                  <>
                                    <span className="lock">{r?.lock}</span>
                                  </>
                                )}
                                <span className="rv" style={{ color: r?.cor }}>
                                  {r?.v}
                                </span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        <button className="pill" onClick={v.ctVerPlanos} style={{ width: '100%', marginTop: '16px' }}>
                          {v.ct?.planoBtn}
                        </button>
                      </>
                    )}
                    {v.ct?.pvCancelar && (
                      <>
                        <div style={{ textAlign: 'center', marginTop: '10px' }}>
                          <div
                            style={{
                              width: '60px',
                              height: '60px',
                              borderRadius: '50%',
                              background: 'var(--redBg)',
                              color: 'var(--redFg)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              margin: '0 auto',
                            }}
                          >
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '2.2', strokeLinecap: 'round' }}
                            >
                              <path d="M9 5v14M15 5v14" />
                            </svg>
                          </div>
                          <div style={{ fontSize: '22px', fontWeight: '600', letterSpacing: '-0.02em', marginTop: '14px' }}>
                            Cancelar o plano {v.ct?.planoCurto}?
                          </div>
                          <div
                            style={{
                              fontSize: '14px',
                              color: 'var(--ink2)',
                              marginTop: '8px',
                              lineHeight: '1.5',
                              maxWidth: '460px',
                              marginLeft: 'auto',
                              marginRight: 'auto',
                            }}
                          >
                            {v.ct?.cancelTxt}
                          </div>
                        </div>
                        <div className="g-tit">Você perde na hora</div>
                        <div className="grp">
                          {(v.ctPerdas || []).map((p, $index) => (
                            <Fragment key={$index}>
                              <div className="row">
                                <span className="ri" style={{ background: 'var(--redBg)', color: 'var(--redFg)' }}>
                                  <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '2.4', strokeLinecap: 'round' }}
                                  >
                                    <path d="M6 6l12 12M18 6L6 18" />
                                  </svg>
                                </span>
                                <span className="rt">{p?.t}</span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        <div className="g-tit">Confirme com sua senha</div>
                        <input
                          className="fl"
                          type="password"
                          autoComplete="current-password"
                          value={v.ctF?.cancSenha ?? ''}
                          onChange={v.setCt?.cancSenha}
                          placeholder="Sua senha"
                          style={{ background: 'var(--surf)' }}
                        />
                        <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '10px', lineHeight: '1.5' }}>
                          Pagamentos já feitos não são estornados automaticamente. Se quiser pedir reembolso, fale com o suporte.
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '18px' }}>
                          <button className="pill" onClick={v.ctVoltarPlano} style={{ width: '100%' }}>
                            Manter minha assinatura
                          </button>
                          <button className="pill pill-red" onClick={v.cancelarAssinatura} style={{ width: '100%' }}>
                            {v.ct?.cancelBtn}
                          </button>
                        </div>
                      </>
                    )}
                  </>
                )}
                {v.ctDados && (
                  <>
                    <div className="g-tit">Seus dados</div>
                    <div className="grp">
                      <button className="row" onClick={v.exportarDados}>
                        <span className="ri">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            style={{
                              fill: 'none',
                              stroke: 'currentColor',
                              strokeWidth: '1.8',
                              strokeLinecap: 'round',
                              strokeLinejoin: 'round',
                            }}
                          >
                            <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
                          </svg>
                        </span>
                        <span className="rt">
                          Exportar meus dados
                          <div className="rs">{v.ct?.exportTxt}</div>
                        </span>
                        <span className="rv">.json</span>
                      </button>
                    </div>
                    {v.isAdmin && (
                      <>
                        <div className="g-tit">Relatórios em planilha</div>
                        {v.ct?.relTrava && (
                          <>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '12px',
                                flexWrap: 'wrap',
                                background: 'var(--brBg)',
                                color: 'var(--brFg)',
                                borderRadius: '14px',
                                padding: '12px 14px',
                                marginBottom: '10px',
                                fontSize: '13px',
                              }}
                            >
                              <span>Relatórios em planilha fazem parte do plano Empresa.</span>
                              <button className="pill" onClick={v.ctVerPlanos} style={{ padding: '8px 14px', fontSize: '13px' }}>
                                Ver planos
                              </button>
                            </div>
                          </>
                        )}
                        <div className="grp">
                          {(v.ctRelatorios || []).map((r, $index) => (
                            <Fragment key={$index}>
                              <button className="row" onClick={r?.onClick} style={{ opacity: r?.op }}>
                                <span className="ri">
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    style={{
                                      fill: 'none',
                                      stroke: 'currentColor',
                                      strokeWidth: '1.8',
                                      strokeLinecap: 'round',
                                      strokeLinejoin: 'round',
                                    }}
                                  >
                                    <path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6M8 13h8M8 17h8" />
                                  </svg>
                                </span>
                                <span className="rt">
                                  {r?.label}
                                  <div className="rs">{r?.sub}</div>
                                </span>
                                <span className="rv">.csv</span>
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      </>
                    )}
                    <div className="g-tit" style={{ color: 'var(--redFg)' }}>
                      Zona de perigo
                    </div>
                    <div className="grp" style={{ padding: '16px', boxShadow: 'inset 0 0 0 1px var(--redBg)' }}>
                      <div style={{ fontSize: '15px', color: 'var(--redFg)' }}>{v.ct?.excTitulo}</div>
                      <div style={{ fontSize: '13px', color: 'var(--ink2)', marginTop: '6px', lineHeight: '1.5' }}>{v.ct?.excTxt}</div>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
                          gap: '12px',
                          marginTop: '12px',
                        }}
                      >
                        <div>
                          <div className="fl-lbl">Sua senha</div>
                          <input
                            className="fl"
                            type="password"
                            autoComplete="current-password"
                            value={v.ctF?.excSenha ?? ''}
                            onChange={v.setCt?.excSenha}
                          />
                        </div>
                        {v.ct?.titular && (
                          <>
                            <div>
                              <div className="fl-lbl">Digite “{v.settings?.empresa}”</div>
                              <input className="fl" value={v.ctF?.excConf ?? ''} onChange={v.setCt?.excConf} />
                            </div>
                          </>
                        )}
                      </div>
                      <div className="conta-acao" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
                        <button className="pill" onClick={v.excluirConta} style={{ background: '#B42318', color: '#fff' }}>
                          {v.ct?.excBtn}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      )}
      {v.mConfig && (
        <>
          <div
            className="modal-wrap"
            onClick={v.closeModal}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '50',
            }}
          >
            <div
              onClick={v.stop}
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '520px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '24px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>{v.cfgTitle}</div>
                  <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '4px' }}>{v.cfgSub}</div>
                </div>
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    background: 'var(--soft)',
                    borderRadius: '6px',
                    width: '34px',
                    height: '34px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    flexShrink: '0',
                  }}
                >
                  ×
                </button>
              </div>
              {v.cShowEmpresa && (
                <>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '18px 0 6px' }}>Nome da empresa</div>
                  <input
                    className="dc-focus-2"
                    value={v.cfg?.empresa ?? ''}
                    onChange={v.setCfg?.empresa}
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '15px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </>
              )}
              {v.cShowPrazo && (
                <>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '14px 0 6px' }}>
                    Prazo padrão de envio para novos pedidos
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input
                      className="dc-focus-2"
                      type="number"
                      min="0"
                      value={v.cfg?.prazoPadrao ?? ''}
                      onChange={v.setCfg?.prazoPadrao}
                      style={{
                        width: '90px',
                        height: '44px',
                        border: '1px solid var(--line)',
                        borderRadius: '6px',
                        padding: '0 12px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'var(--surf)',
                      }}
                    />
                    <span style={{ fontSize: '13px', color: 'var(--ink2)' }}>dias após o pedido</span>
                  </div>
                </>
              )}
              {v.cShowMargem && (
                <>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '14px 0 6px' }}>Margem mínima de lucro</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input
                      className="dc-focus-2"
                      type="number"
                      min="0"
                      max="99"
                      value={v.cfg?.margemMin ?? ''}
                      onChange={v.setCfg?.margemMin}
                      style={{
                        width: '90px',
                        height: '44px',
                        border: '1px solid var(--line)',
                        borderRadius: '6px',
                        padding: '0 12px',
                        fontSize: '15px',
                        outline: 'none',
                        background: 'var(--surf)',
                      }}
                    />
                    <span style={{ fontSize: '13px', color: 'var(--ink2)' }}>% sobre o preço de venda</span>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '6px' }}>
                    {v.cfgExemplo} Produtos abaixo disso ficam marcados e geram aviso.
                  </div>
                </>
              )}
              {v.cShowDestino && (
                <>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '14px 0 6px' }}>Depois de registrar uma produção</div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      background: 'var(--soft)',
                      borderRadius: '8px',
                      padding: '4px',
                    }}
                  >
                    {(v.destinoChips || []).map((c, $index) => (
                      <Fragment key={$index}>
                        <button
                          onClick={c?.onClick}
                          style={{
                            textAlign: 'left',
                            border: '0',
                            background: c?.bg,
                            color: 'var(--ink)',
                            boxShadow: c?.shadow,
                            borderRadius: '6px',
                            padding: '10px 12px',
                            fontSize: '13px',
                            cursor: 'pointer',
                          }}
                        >
                          {c?.label}
                          <div style={{ fontSize: '11px', color: c?.subColor, marginTop: '2px' }}>{c?.sub}</div>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              )}
              {v.cShowAlertas && (
                <>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', margin: '14px 0 6px' }}>Avisar quando</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {(v.alertToggles || []).map((a, $index) => (
                      <Fragment key={$index}>
                        <button
                          onClick={a?.onClick}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            border: '1px solid var(--line)',
                            background: 'var(--surf)',
                            borderRadius: '6px',
                            padding: '10px 12px',
                            fontSize: '13px',
                            cursor: 'pointer',
                            color: 'var(--ink)',
                          }}
                        >
                          {a?.label}
                          <span
                            style={{
                              width: '34px',
                              height: '20px',
                              borderRadius: '10px',
                              display: 'flex',
                              alignItems: 'center',
                              padding: '2px',
                              background: a?.track,
                              justifyContent: a?.justify,
                            }}
                          >
                            <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--surf)' }} />
                          </span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '8px',
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--line)',
                }}
              >
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: 'var(--soft)',
                    color: 'var(--ink)',
                  }}
                >
                  Cancelar
                </button>
                <button
                  onClick={v.saveConfig}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: '#1E2F5E',
                    color: '#fff',
                  }}
                >
                  Salvar
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {v.mProduto && (
        <>
          <div
            className="modal-wrap"
            onClick={v.closeModal}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '50',
            }}
          >
            <div
              onClick={v.stop}
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '560px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '24px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>{v.prfTitle}</div>
                  <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '4px' }}>
                    A ficha técnica define quanto de cada matéria-prima é baixado por unidade produzida.
                  </div>
                </div>
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    background: 'var(--soft)',
                    borderRadius: '6px',
                    width: '34px',
                    height: '34px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    flexShrink: '0',
                  }}
                >
                  ×
                </button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) minmax(0,1fr)', gap: '12px', marginTop: '16px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Nome do produto</div>
                  <input
                    className="dc-focus-2"
                    value={v.prf?.nome ?? ''}
                    onChange={v.setPrfNome}
                    placeholder="Ex.: Torta de limão"
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '15px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Preço de venda (R$)</div>
                  <input
                    className="dc-focus-2"
                    type="number"
                    min="0"
                    step="0.01"
                    value={v.prf?.preco ?? ''}
                    onChange={v.setPrfPreco}
                    style={{
                      width: '100%',
                      height: '44px',
                      border: '1px solid var(--line)',
                      borderRadius: '6px',
                      padding: '0 12px',
                      fontSize: '15px',
                      outline: 'none',
                      background: 'var(--surf)',
                    }}
                  />
                </div>
              </div>
              {v.prfEdit && (
                <>
                  <div data-tour="prf-estoque" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Estoque interno</div>
                      <div style={{ position: 'relative' }}>
                        <input
                          className="dc-focus-2"
                          type="number"
                          min="0"
                          value={v.prf?.interno ?? ''}
                          onChange={v.setPrfinterno}
                          style={{
                            width: '100%',
                            height: '44px',
                            border: '1px solid var(--line)',
                            borderRadius: '6px',
                            padding: '0 40px 0 12px',
                            fontSize: '15px',
                            outline: 'none',
                            background: 'var(--surf)',
                          }}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            right: '12px',
                            top: '0',
                            bottom: '0',
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '12px',
                            color: 'var(--ink3)',
                          }}
                        >
                          un
                        </span>
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Liberado para venda</div>
                      <div style={{ position: 'relative' }}>
                        <input
                          className="dc-focus-2"
                          type="number"
                          min="0"
                          value={v.prf?.liberado ?? ''}
                          onChange={v.setPrfliberado}
                          style={{
                            width: '100%',
                            height: '44px',
                            border: '1px solid var(--line)',
                            borderRadius: '6px',
                            padding: '0 40px 0 12px',
                            fontSize: '15px',
                            outline: 'none',
                            background: 'var(--surf)',
                          }}
                        />
                        <span
                          style={{
                            position: 'absolute',
                            right: '12px',
                            top: '0',
                            bottom: '0',
                            display: 'flex',
                            alignItems: 'center',
                            fontSize: '12px',
                            color: 'var(--ink3)',
                          }}
                        >
                          un
                        </span>
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '6px' }}>
                    Alterar o estoque registra um ajuste nas movimentações.
                  </div>
                </>
              )}
              <div data-tour="prf-ficha" style={{ background: 'var(--surf)', borderRadius: '8px', padding: '14px', marginTop: '14px' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0,1.5fr) 120px minmax(0,1fr)',
                    gap: '10px',
                    fontSize: '11px',
                    color: 'var(--ink3)',
                    paddingBottom: '6px',
                    borderBottom: '1px solid var(--soft)',
                  }}
                >
                  <span>Matéria-prima</span>
                  <span>Por unidade</span>
                  <span style={{ textAlign: 'right' }}>Custo</span>
                </div>
                {(v.prfRows || []).map((r, $index) => (
                  <Fragment key={$index}>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'minmax(0,1.5fr) 120px minmax(0,1fr)',
                        gap: '10px',
                        alignItems: 'center',
                        padding: '6px 0',
                        fontSize: '13px',
                      }}
                    >
                      <span>{r?.nome}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <input
                          className="dc-focus-2"
                          type="number"
                          min="0"
                          step="0.01"
                          value={r?.val ?? ''}
                          onChange={r?.onChange}
                          placeholder="0"
                          style={{
                            width: '72px',
                            height: '32px',
                            border: '1px solid var(--line)',
                            borderRadius: '6px',
                            textAlign: 'center',
                            fontSize: '13px',
                            outline: 'none',
                            background: 'var(--surf)',
                          }}
                        />
                        <span style={{ fontSize: '11px', color: 'var(--ink3)' }}>{r?.un}</span>
                      </div>
                      <span style={{ textAlign: 'right', color: 'var(--ink2)' }}>{r?.custo}</span>
                    </div>
                  </Fragment>
                ))}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '13px',
                    borderTop: '1px solid var(--soft)',
                    paddingTop: '10px',
                    marginTop: '4px',
                  }}
                >
                  <span>Custo por unidade</span>
                  <span>
                    {v.prfCusto} <span style={{ color: v.prfMargemColor }}>· margem {v.prfMargem}</span>
                  </span>
                </div>
              </div>
              {v.prfLow && (
                <>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      background: 'var(--redBg)',
                      borderRadius: '8px',
                      padding: '10px 12px',
                      marginTop: '10px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: '12px', color: 'var(--redFg)' }}>{v.prfAviso}</span>
                    <button
                      onClick={v.usarSugerido}
                      style={{
                        border: '0',
                        borderRadius: '6px',
                        padding: '7px 10px',
                        fontSize: '12px',
                        cursor: 'pointer',
                        background: 'var(--surf)',
                        color: 'var(--redFg)',
                      }}
                    >
                      Usar preço sugerido
                    </button>
                  </div>
                </>
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: '8px',
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--line)',
                }}
              >
                {v.prfEdit && (
                  <>
                    <button
                      onClick={v.deleteProduto}
                      style={{
                        marginRight: 'auto',
                        border: '0',
                        borderRadius: '6px',
                        padding: '12px 14px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        background: 'transparent',
                        color: 'var(--redFg)',
                      }}
                    >
                      Excluir produto
                    </button>
                  </>
                )}
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: 'var(--soft)',
                    color: 'var(--ink)',
                  }}
                >
                  Cancelar
                </button>
                <button
                  onClick={v.saveProduto}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 18px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: '#1E2F5E',
                    color: '#fff',
                  }}
                >
                  Salvar produto
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {v.loggedOut && (
        <>
          <div
            style={{
              position: 'fixed',
              inset: '0',
              background: 'var(--bg1)',
              display: 'flex',
              padding: '20px',
              zIndex: '70',
              overflow: 'auto',
            }}
          >
            <div
              onKeyDown={v.authKey}
              style={{
                width: '100%',
                maxWidth: '440px',
                background: 'var(--card)',
                border: '1px solid var(--line)',
                borderRadius: '22px',
                overflow: 'hidden',
                padding: '28px',
                margin: 'auto',
              }}
            >
              {v.au?.modoCodigo && (
                <>
                  <div
                    style={{
                      textAlign: 'center',
                      margin: '-28px -28px 0',
                      padding: '34px 28px 0',
                      borderRadius: '22px 22px 0 0',
                      background: 'radial-gradient(120% 70% at 50% 0%,rgba(61,99,221,.16),transparent 70%)',
                    }}
                  >
                    <div
                      style={{
                        width: '66px',
                        height: '66px',
                        borderRadius: '50%',
                        margin: '0 auto',
                        background: 'linear-gradient(150deg,#6F8DF5,#3D63DD)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 26px rgba(61,99,221,.35),inset 0 1px 0 rgba(255,255,255,.35)',
                      }}
                    >
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        style={{ fill: 'none', stroke: '#fff', strokeWidth: '1.9', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2.5" />
                        <path d="M3.5 6.5l8.5 6 8.5-6" />
                      </svg>
                    </div>
                    <div style={{ fontSize: '24px', fontWeight: '600', letterSpacing: '-0.02em', marginTop: '20px' }}>
                      {v.au?.codTitulo}
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--ink2)', marginTop: '8px', lineHeight: '1.5' }}>
                      {v.au?.codSub} <span style={{ color: 'var(--ink)', fontWeight: '500' }}>{v.au?.emailAlvo}</span>
                    </div>
                  </div>
                  <div className="otp" style={{ marginTop: '26px' }}>
                    {(v.au?.digitos || []).map((d, $index) => (
                      <Fragment key={$index}>
                        <div className={`otp-b ${d?.cls ?? ''}`} style={{ borderColor: d?.borda }}>
                          {d?.v}
                        </div>
                      </Fragment>
                    ))}
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength="6"
                      value={v.login?.codigo ?? ''}
                      onChange={v.setLogin?.codigo}
                      aria-label="Código de 6 números"
                    />
                  </div>
                  {v.au?.dev && (
                    <>
                      <div
                        style={{
                          background: 'var(--orBg)',
                          color: 'var(--orFg)',
                          borderRadius: '12px',
                          padding: '10px 12px',
                          fontSize: '12px',
                          lineHeight: '1.5',
                          marginTop: '14px',
                          textAlign: 'center',
                        }}
                      >
                        Ambiente de teste (sem envio de e-mail): o código é <b>{v.au?.dev}</b>.
                      </div>
                    </>
                  )}
                  <div style={{ fontSize: '14px', color: 'var(--ink2)', textAlign: 'center', marginTop: '18px' }}>
                    Não recebeu?{' '}
                    <button
                      onClick={v.au?.reenviar}
                      style={{
                        border: '0',
                        background: 'transparent',
                        cursor: 'pointer',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'var(--ink)',
                        padding: '0',
                      }}
                    >
                      Reenviar código.
                    </button>
                  </div>
                  <div style={{ height: '1px', background: 'var(--line)', margin: '22px -28px 0' }} />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '20px' }}>
                    <button
                      onClick={v.au?.cancelar}
                      style={{
                        border: '1.5px solid var(--line)',
                        background: 'var(--surf)',
                        borderRadius: '12px',
                        padding: '13px',
                        fontSize: '15px',
                        cursor: 'pointer',
                        color: 'var(--ink2)',
                      }}
                    >
                      Cancelar
                    </button>
                    <button
                      onClick={v.doAuth}
                      style={{
                        border: '1px solid #2F4FC4',
                        background: 'linear-gradient(180deg,#5277EE,#3D63DD)',
                        borderRadius: '12px',
                        padding: '13px',
                        fontSize: '15px',
                        cursor: 'pointer',
                        color: '#fff',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,.25)',
                        opacity: v.au?.verOp,
                      }}
                    >
                      {v.au?.btnCod}
                    </button>
                  </div>
                </>
              )}
              {v.au?.normal && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                    <img src="/logo.svg" alt="" style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                    {v.au?.passoTxt && (
                      <>
                        <div style={{ fontSize: '12px', color: 'var(--ink3)' }}>{v.au?.passoTxt}</div>
                      </>
                    )}
                  </div>
                  {v.au?.progresso && (
                    <>
                      <div style={{ height: '4px', background: 'var(--soft)', borderRadius: '2px', marginTop: '16px', overflow: 'hidden' }}>
                        <div
                          style={{
                            height: '100%',
                            width: v.au?.progresso,
                            background: '#1E2F5E',
                            borderRadius: '2px',
                            transition: 'width .3s',
                          }}
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '6px', marginTop: '8px' }}>
                        {(v.au?.passosCad || []).map((p, $index) => (
                          <Fragment key={$index}>
                            <div style={{ fontSize: '11px', color: p?.cor, fontWeight: p?.peso, textAlign: 'center' }}>{p?.t}</div>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  )}
                  <div style={{ fontSize: '26px', letterSpacing: '-0.02em', marginTop: '20px', lineHeight: '1.1' }}>
                    {v.au?.t1}
                    <br />
                    <span style={{ color: 'var(--ink3)' }}>{v.au?.t2}</span>
                  </div>
                  {v.au?.sub && (
                    <>
                      <div style={{ fontSize: '13px', color: 'var(--ink2)', marginTop: '10px', lineHeight: '1.5' }}>{v.au?.sub}</div>
                    </>
                  )}
                  {v.nuvemPendente && (
                    <>
                      <div
                        style={{
                          background: 'var(--surf)',
                          borderRadius: '8px',
                          padding: '12px 14px',
                          marginTop: '16px',
                          fontSize: '13px',
                          lineHeight: '1.5',
                          color: 'var(--ink2)',
                        }}
                      >
                        <span style={{ color: 'var(--ink)' }}>Sua loja Nuvemshop já autorizou o aplicativo.</span> Entre ou crie sua conta
                        para terminar a conexão.
                      </div>
                    </>
                  )}
                  {v.au?.mostraAbas && (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          gap: '4px',
                          background: 'var(--soft)',
                          borderRadius: '8px',
                          padding: '4px',
                          marginTop: '20px',
                        }}
                      >
                        {(v.authTabs || []).map((a, $index) => (
                          <Fragment key={$index}>
                            <button
                              onClick={a?.onClick}
                              style={{
                                flex: '1',
                                border: '0',
                                borderRadius: '6px',
                                padding: '9px',
                                fontSize: '13px',
                                cursor: 'pointer',
                                background: a?.bg,
                                color: 'var(--ink)',
                                boxShadow: a?.shadow,
                              }}
                            >
                              {a?.label}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '18px' }}>
                    {v.au?.campoNome && (
                      <>
                        <div>
                          <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Seu nome</div>
                          <input
                            className="dc-focus-2"
                            type="text"
                            autoComplete="name"
                            value={v.login?.nome ?? ''}
                            onChange={v.setLogin?.nome}
                            placeholder="Nome completo"
                            style={{
                              width: '100%',
                              height: '44px',
                              border: '1px solid var(--line)',
                              borderRadius: '6px',
                              padding: '0 12px',
                              fontSize: '15px',
                              outline: 'none',
                              background: 'var(--surf)',
                            }}
                          />
                        </div>
                      </>
                    )}
                    {v.au?.campoEmail && (
                      <>
                        <div>
                          <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>E-mail</div>
                          <input
                            className="dc-focus-2"
                            type="email"
                            autoComplete="email"
                            value={v.login?.email ?? ''}
                            onChange={v.setLogin?.email}
                            placeholder="voce@empresa.com"
                            style={{
                              width: '100%',
                              height: '44px',
                              border: '1px solid var(--line)',
                              borderRadius: '6px',
                              padding: '0 12px',
                              fontSize: '15px',
                              outline: 'none',
                              background: 'var(--surf)',
                            }}
                          />
                        </div>
                      </>
                    )}
                    {v.au?.campoCodigo && (
                      <>
                        <div>
                          <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Código de 6 números</div>
                          <input
                            className="dc-focus-2"
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            maxLength="6"
                            value={v.login?.codigo ?? ''}
                            onChange={v.setLogin?.codigo}
                            placeholder="000000"
                            style={{
                              width: '100%',
                              height: '56px',
                              border: '1px solid var(--line)',
                              borderRadius: '8px',
                              padding: '0 12px',
                              fontSize: '26px',
                              letterSpacing: '10px',
                              textAlign: 'center',
                              outline: 'none',
                              background: 'var(--surf)',
                            }}
                          />
                        </div>
                      </>
                    )}
                    {v.au?.dev && (
                      <>
                        <div
                          style={{
                            background: 'var(--orBg)',
                            color: 'var(--orFg)',
                            borderRadius: '8px',
                            padding: '10px 12px',
                            fontSize: '12px',
                            lineHeight: '1.5',
                          }}
                        >
                          Ambiente de teste (sem envio de e-mail): o código é <b>{v.au?.dev}</b>.
                        </div>
                      </>
                    )}
                    {v.au?.campoSenha && (
                      <>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                            <span style={{ fontSize: '12px', color: 'var(--ink2)' }}>{v.au?.senhaLabel}</span>
                            {v.au?.esqueciLink && (
                              <>
                                <button
                                  onClick={v.au?.esqueci}
                                  style={{
                                    border: '0',
                                    background: 'transparent',
                                    cursor: 'pointer',
                                    fontSize: '12px',
                                    color: 'var(--acct)',
                                    padding: '0',
                                  }}
                                >
                                  Esqueci minha senha
                                </button>
                              </>
                            )}
                          </div>
                          <div style={{ position: 'relative' }}>
                            <input
                              className="dc-focus-2"
                              type={v.au?.tipoSenha}
                              autoComplete={v.au?.autoSenha}
                              value={v.login?.senha ?? ''}
                              onChange={v.setLogin?.senha}
                              placeholder={v.senhaPh}
                              style={{
                                width: '100%',
                                height: '44px',
                                border: '1px solid var(--line)',
                                borderRadius: '6px',
                                padding: '0 70px 0 12px',
                                fontSize: '15px',
                                outline: 'none',
                                background: 'var(--surf)',
                              }}
                            />
                            <button
                              onClick={v.au?.verSenha}
                              style={{
                                position: 'absolute',
                                right: '6px',
                                top: '6px',
                                height: '32px',
                                border: '0',
                                background: 'transparent',
                                cursor: 'pointer',
                                fontSize: '12px',
                                color: 'var(--ink2)',
                                padding: '0 8px',
                              }}
                            >
                              {v.au?.verSenhaTxt}
                            </button>
                          </div>
                          {v.au?.forca && (
                            <>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
                                <div
                                  style={{ flex: '1', height: '4px', background: 'var(--soft)', borderRadius: '2px', overflow: 'hidden' }}
                                >
                                  <div
                                    style={{
                                      height: '100%',
                                      width: v.au?.forca?.pct,
                                      background: v.au?.forca?.cor,
                                      transition: 'width .2s',
                                    }}
                                  />
                                </div>
                                <span style={{ fontSize: '11px', color: 'var(--ink2)', whiteSpace: 'nowrap' }}>{v.au?.forca?.txt}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </>
                    )}
                    {v.au?.campoSenha2 && (
                      <>
                        <div>
                          <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Repita a nova senha</div>
                          <input
                            className="dc-focus-2"
                            type={v.au?.tipoSenha}
                            autoComplete="new-password"
                            value={v.login?.senha2 ?? ''}
                            onChange={v.setLogin?.senha2}
                            style={{
                              width: '100%',
                              height: '44px',
                              border: '1px solid var(--line)',
                              borderRadius: '6px',
                              padding: '0 12px',
                              fontSize: '15px',
                              outline: 'none',
                              background: 'var(--surf)',
                            }}
                          />
                        </div>
                      </>
                    )}
                    {v.au?.campoEmpresa && (
                      <>
                        <div>
                          <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Nome da empresa</div>
                          <input
                            className="dc-focus-2"
                            type="text"
                            autoComplete="organization"
                            value={v.login?.empresa ?? ''}
                            onChange={v.setLogin?.empresa}
                            placeholder="Ex.: Doceria Bom Gosto"
                            style={{
                              width: '100%',
                              height: '44px',
                              border: '1px solid var(--line)',
                              borderRadius: '6px',
                              padding: '0 12px',
                              fontSize: '15px',
                              outline: 'none',
                              background: 'var(--surf)',
                            }}
                          />
                        </div>
                        <div>
                          <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Segmento</div>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '6px' }}>
                            {(v.au?.segs || []).map((g, $index) => (
                              <Fragment key={$index}>
                                <button
                                  onClick={g?.onClick}
                                  style={{
                                    textAlign: 'left',
                                    border: `1px solid ${g?.border ?? ''}`,
                                    background: g?.bg,
                                    color: g?.color,
                                    borderRadius: '8px',
                                    padding: '9px 10px',
                                    fontSize: '12px',
                                    cursor: 'pointer',
                                    lineHeight: '1.3',
                                  }}
                                >
                                  {g?.nome}
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Celular ou telefone (opcional)</div>
                          <input
                            className="dc-focus-2"
                            type="tel"
                            autoComplete="tel"
                            value={v.login?.telefone ?? ''}
                            onChange={v.setLogin?.telefone}
                            placeholder="(11) 99999-9999"
                            style={{
                              width: '100%',
                              height: '44px',
                              border: '1px solid var(--line)',
                              borderRadius: '6px',
                              padding: '0 12px',
                              fontSize: '15px',
                              outline: 'none',
                              background: 'var(--surf)',
                            }}
                          />
                        </div>
                      </>
                    )}
                  </div>
                  {v.au?.campoTermos && (
                    <div style={{ marginTop: '18px' }}>
                      <AceiteTermos checked={v.au.aceitouTermos} onChange={v.au.marcarTermos} />
                    </div>
                  )}
                  <button
                    onClick={v.doAuth}
                    style={{
                      width: '100%',
                      border: '0',
                      borderRadius: '6px',
                      padding: '14px',
                      fontSize: '14px',
                      cursor: 'pointer',
                      background: v.au?.btnBg,
                      color: '#fff',
                      marginTop: '20px',
                    }}
                  >
                    {v.au?.btn}
                  </button>
                  {v.au?.temLinks && (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: '18px', flexWrap: 'wrap', marginTop: '14px' }}>
                        {(v.au?.links || []).map((k, $index) => (
                          <Fragment key={$index}>
                            <button
                              onClick={k?.onClick}
                              style={{
                                border: '0',
                                background: 'transparent',
                                cursor: 'pointer',
                                fontSize: '13px',
                                color: 'var(--acct)',
                                padding: '2px 0',
                              }}
                            >
                              {k?.label}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  )}
                  {v.au?.rodape && (
                    <>
                      <div style={{ fontSize: '12px', color: 'var(--ink2)', textAlign: 'center', marginTop: '14px', lineHeight: '1.45' }}>
                        {v.au?.rodape}
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </>
      )}
      {v.mInteg && (
        <>
          <div
            className="modal-wrap"
            onClick={v.closeModal}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '50',
            }}
          >
            <div
              onClick={v.stop}
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '500px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '24px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      background: '#1E2F5E',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '13px',
                      fontWeight: '600',
                    }}
                  >
                    {v.cf?.ini}
                  </div>
                  <div>
                    <div style={{ fontSize: '20px', letterSpacing: '-0.02em' }}>{v.cf?.titulo}</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '2px' }}>{v.cf?.sub}</div>
                  </div>
                </div>
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    background: 'var(--soft)',
                    borderRadius: '6px',
                    width: '34px',
                    height: '34px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    flexShrink: '0',
                  }}
                >
                  ×
                </button>
              </div>
              {v.cfNew && (
                <>
                  <div
                    data-tour="cf-tabs"
                    style={{
                      display: 'flex',
                      gap: '4px',
                      background: 'var(--soft)',
                      borderRadius: '8px',
                      padding: '4px',
                      marginTop: '18px',
                    }}
                  >
                    {(v.cfTabs || []).map((a, $index) => (
                      <Fragment key={$index}>
                        <button
                          onClick={a?.onClick}
                          style={{
                            flex: '1',
                            border: '0',
                            borderRadius: '6px',
                            padding: '9px',
                            fontSize: '13px',
                            cursor: 'pointer',
                            background: a?.bg,
                            color: 'var(--ink)',
                            boxShadow: a?.shadow,
                          }}
                        >
                          {a?.label}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  {v.cfGuide && (
                    <>
                      <div data-tour="cf-passos" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
                        {(v.guideSteps || []).map((g, $index) => (
                          <Fragment key={$index}>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                              <div
                                style={{
                                  width: '24px',
                                  height: '24px',
                                  borderRadius: '50%',
                                  background: '#1E2F5E',
                                  color: '#fff',
                                  fontSize: '12px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: '0',
                                }}
                              >
                                {g?.n}
                              </div>
                              <div style={{ fontSize: '13px', lineHeight: '1.5', paddingTop: '2px' }}>{g?.t}</div>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      <div
                        style={{
                          background: 'var(--surf)',
                          borderRadius: '8px',
                          padding: '12px 14px',
                          marginTop: '14px',
                          fontSize: '12px',
                          color: 'var(--ink2)',
                          lineHeight: '1.5',
                        }}
                      >
                        <span style={{ color: 'var(--ink)' }}>Permissões necessárias:</span> {v.guidePerm}
                        <br />
                        <span style={{ color: 'var(--ink)' }}>Cuidado:</span> a chave dá acesso à sua loja. Não compartilhe e gere uma nova
                        se suspeitar de vazamento. O nome dos menus pode mudar conforme a versão da plataforma.
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'flex-end',
                          gap: '8px',
                          marginTop: '20px',
                          paddingTop: '16px',
                          borderTop: '1px solid var(--line)',
                        }}
                      >
                        <button
                          onClick={v.closeModal}
                          style={{
                            border: '0',
                            borderRadius: '6px',
                            padding: '12px 18px',
                            fontSize: '14px',
                            cursor: 'pointer',
                            background: 'var(--soft)',
                            color: 'var(--ink)',
                          }}
                        >
                          Cancelar
                        </button>
                        <button
                          onClick={v.goForm}
                          style={{
                            border: '0',
                            borderRadius: '6px',
                            padding: '12px 18px',
                            fontSize: '14px',
                            cursor: 'pointer',
                            background: '#1E2F5E',
                            color: '#fff',
                          }}
                        >
                          Voltar para conectar
                        </button>
                      </div>
                    </>
                  )}
                  {v.cfForm && (
                    <>
                      {v.cfOAuth && (
                        <>
                          {v.cfOAuthCampo && (
                            <>
                              <div style={{ marginTop: '18px' }}>
                                <div>
                                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>{v.cf?.urlLabel}</div>
                                  <input
                                    className="dc-focus-2"
                                    type="text"
                                    value={v.cf?.url ?? ''}
                                    onChange={v.setCf?.url}
                                    placeholder={v.cf?.urlPh}
                                    style={{
                                      width: '100%',
                                      height: '44px',
                                      border: '1px solid var(--line)',
                                      borderRadius: '6px',
                                      padding: '0 12px',
                                      fontSize: '15px',
                                      outline: 'none',
                                      background: 'var(--surf)',
                                    }}
                                  />
                                </div>
                              </div>
                            </>
                          )}
                          <button
                            onClick={v.authorizeLoja}
                            style={{
                              width: '100%',
                              border: '0',
                              borderRadius: '6px',
                              padding: '14px',
                              fontSize: '14px',
                              cursor: 'pointer',
                              background: '#1E2F5E',
                              color: '#fff',
                              marginTop: '18px',
                            }}
                          >
                            {v.cf?.oauthBtn}
                          </button>
                          <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '8px', lineHeight: '1.5', textAlign: 'center' }}>
                            {v.cf?.oauthHint}
                          </div>
                        </>
                      )}
                      {v.cfIndisp && (
                        <>
                          <div
                            style={{
                              background: 'var(--orBg)',
                              color: 'var(--orFg)',
                              borderRadius: '8px',
                              padding: '12px 14px',
                              marginTop: '18px',
                              fontSize: '12px',
                              lineHeight: '1.5',
                            }}
                          >
                            {v.cf?.indisp}
                          </div>
                        </>
                      )}
                      {v.cfManual && (
                        <>
                          <div data-tour="cf-campos" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '18px' }}>
                            {v.cfUrlOn && (
                              <>
                                <div>
                                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>{v.cf?.urlLabel}</div>
                                  <input
                                    className="dc-focus-2"
                                    type="text"
                                    value={v.cf?.url ?? ''}
                                    onChange={v.setCf?.url}
                                    placeholder={v.cf?.urlPh}
                                    style={{
                                      width: '100%',
                                      height: '44px',
                                      border: '1px solid var(--line)',
                                      borderRadius: '6px',
                                      padding: '0 12px',
                                      fontSize: '15px',
                                      outline: 'none',
                                      background: 'var(--surf)',
                                    }}
                                  />
                                </div>
                              </>
                            )}
                            <div>
                              <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>{v.cf?.tokenLabel}</div>
                              <input
                                className="dc-focus-2"
                                type="password"
                                value={v.cf?.token ?? ''}
                                onChange={v.setCf?.token}
                                placeholder={v.cf?.tokenPh}
                                style={{
                                  width: '100%',
                                  height: '44px',
                                  border: '1px solid var(--line)',
                                  borderRadius: '6px',
                                  padding: '0 12px',
                                  fontSize: '15px',
                                  outline: 'none',
                                  background: 'var(--surf)',
                                }}
                              />
                            </div>
                            {v.cfSecretOn && (
                              <>
                                <div>
                                  <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>Consumer secret</div>
                                  <input
                                    className="dc-focus-2"
                                    type="password"
                                    value={v.cf?.secret ?? ''}
                                    onChange={v.setCf?.secret}
                                    placeholder="cs_…"
                                    style={{
                                      width: '100%',
                                      height: '44px',
                                      border: '1px solid var(--line)',
                                      borderRadius: '6px',
                                      padding: '0 12px',
                                      fontSize: '15px',
                                      outline: 'none',
                                      background: 'var(--surf)',
                                    }}
                                  />
                                </div>
                              </>
                            )}
                          </div>
                          <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '10px', lineHeight: '1.5' }}>{v.cf?.ajuda}</div>
                        </>
                      )}
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'flex-end',
                          gap: '8px',
                          marginTop: '20px',
                          paddingTop: '16px',
                          borderTop: '1px solid var(--line)',
                        }}
                      >
                        <button
                          onClick={v.closeModal}
                          style={{
                            border: '0',
                            borderRadius: '6px',
                            padding: '12px 18px',
                            fontSize: '14px',
                            cursor: 'pointer',
                            background: 'var(--soft)',
                            color: 'var(--ink)',
                          }}
                        >
                          Cancelar
                        </button>
                        {v.cfManual && (
                          <>
                            <button
                              onClick={v.connectInteg}
                              style={{
                                border: '0',
                                borderRadius: '6px',
                                padding: '12px 18px',
                                fontSize: '14px',
                                cursor: 'pointer',
                                background: '#1E2F5E',
                                color: '#fff',
                              }}
                            >
                              {v.cf?.btn}
                            </button>
                          </>
                        )}
                      </div>
                    </>
                  )}
                </>
              )}
              {v.cfManage && (
                <>
                  <div
                    style={{
                      background: 'var(--surf)',
                      borderRadius: '8px',
                      padding: '12px 14px',
                      marginTop: '18px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                      fontSize: '13px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ color: 'var(--ink2)' }}>{v.cf?.url}</span>
                    <span style={{ color: '#1E9E57' }}>Conectado desde {v.cf?.desde}</span>
                  </div>
                  {v.cf?.status && (
                    <>
                      <div style={{ fontSize: '12px', color: 'var(--ink2)', marginTop: '8px', lineHeight: '1.5' }}>{v.cf?.status}</div>
                    </>
                  )}
                  {v.cf?.erro && (
                    <>
                      <div
                        style={{
                          fontSize: '12px',
                          background: 'var(--redBg)',
                          color: 'var(--redFg)',
                          borderRadius: '6px',
                          padding: '8px 10px',
                          marginTop: '8px',
                          lineHeight: '1.5',
                        }}
                      >
                        Último problema: {v.cf?.erro}
                      </div>
                    </>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '14px' }}>
                    {(v.cfToggles || []).map((a, $index) => (
                      <Fragment key={$index}>
                        <button
                          onClick={a?.onClick}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '12px',
                            border: '1px solid var(--line)',
                            background: 'var(--surf)',
                            borderRadius: '6px',
                            padding: '10px 12px',
                            fontSize: '13px',
                            cursor: 'pointer',
                            color: 'var(--ink)',
                            textAlign: 'left',
                          }}
                        >
                          <span>
                            {a?.label}
                            <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '2px' }}>{a?.sub}</div>
                          </span>
                          <span
                            style={{
                              width: '34px',
                              height: '20px',
                              borderRadius: '10px',
                              display: 'flex',
                              alignItems: 'center',
                              padding: '2px',
                              flexShrink: '0',
                              background: a?.track,
                              justifyContent: a?.justify,
                            }}
                          >
                            <span style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--surf)' }} />
                          </span>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      gap: '8px',
                      marginTop: '20px',
                      paddingTop: '16px',
                      borderTop: '1px solid var(--line)',
                    }}
                  >
                    <button
                      onClick={v.disconnectInteg}
                      style={{
                        marginRight: 'auto',
                        border: '0',
                        borderRadius: '6px',
                        padding: '12px 14px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        background: 'transparent',
                        color: 'var(--redFg)',
                      }}
                    >
                      Desconectar
                    </button>
                    <button
                      onClick={v.closeModal}
                      style={{
                        border: '0',
                        borderRadius: '6px',
                        padding: '12px 18px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        background: '#1E2F5E',
                        color: '#fff',
                      }}
                    >
                      Concluir
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}
      {v.mEquipe && (
        <>
          <div
            className="modal-wrap"
            onClick={v.closeModal}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '50',
            }}
          >
            <div
              onClick={v.stop}
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '900px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '24px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '22px', letterSpacing: '-0.02em' }}>Equipe</div>
                  <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '4px' }}>
                    Convide pessoas para usar o sistema com a função certa para cada uma.
                  </div>
                </div>
                <button
                  onClick={v.closeModal}
                  style={{
                    border: '0',
                    background: 'var(--soft)',
                    borderRadius: '6px',
                    width: '34px',
                    height: '34px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    flexShrink: '0',
                  }}
                >
                  ×
                </button>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '18px', alignItems: 'stretch' }}>
                <div
                  style={{
                    flex: '1 1 280px',
                    minWidth: '0',
                    background: 'var(--surf)',
                    borderRadius: '10px',
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '16px' }}>Link de acesso</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '3px', lineHeight: '1.4' }}>
                      Quem já foi convidado entra por este endereço.
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <div
                      style={{
                        flex: '1',
                        minWidth: '0',
                        height: '44px',
                        display: 'flex',
                        alignItems: 'center',
                        border: '1px solid var(--line)',
                        borderRadius: '6px',
                        padding: '0 12px',
                        fontSize: '13px',
                        overflow: 'hidden',
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {v.teamLink}
                    </div>
                    <button
                      onClick={v.copyTeamLink}
                      style={{
                        border: '1px solid var(--line)',
                        background: 'var(--surf)',
                        borderRadius: '6px',
                        padding: '0 14px',
                        fontSize: '13px',
                        cursor: 'pointer',
                        color: 'var(--ink)',
                      }}
                    >
                      Copiar
                    </button>
                  </div>
                  <div
                    style={{
                      borderTop: '1px solid var(--soft)',
                      paddingTop: '14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    <div style={{ fontSize: '12px', color: 'var(--ink2)' }}>Funções</div>
                    {(v.roleInfo || []).map((r, $index) => (
                      <Fragment key={$index}>
                        <div>
                          <div style={{ fontSize: '13px' }}>{r?.nome}</div>
                          <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '2px', lineHeight: '1.4' }}>{r?.desc}</div>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    flex: '1.3 1 340px',
                    minWidth: '0',
                    background: 'var(--surf)',
                    borderRadius: '10px',
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '16px' }}>Convidar pessoas</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '3px', lineHeight: '1.4' }}>
                      Enviamos por e-mail as instruções e um link para criar a conta.
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: 'var(--ink2)', marginBottom: '6px' }}>E-mail</div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <input
                        className="dc-focus-2"
                        type="email"
                        value={v.inv?.email ?? ''}
                        onChange={v.setInvEmail}
                        placeholder="nome@empresa.com"
                        style={{
                          flex: '1 1 180px',
                          minWidth: '0',
                          height: '44px',
                          border: '1px solid var(--line)',
                          borderRadius: '6px',
                          padding: '0 12px',
                          fontSize: '15px',
                          outline: 'none',
                          background: 'var(--surf)',
                        }}
                      />
                      <button
                        onClick={v.sendInvite}
                        style={{
                          border: '0',
                          borderRadius: '6px',
                          padding: '0 18px',
                          height: '44px',
                          fontSize: '14px',
                          cursor: 'pointer',
                          background: '#1E2F5E',
                          color: '#fff',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Enviar convite
                      </button>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        gap: '4px',
                        background: 'var(--soft)',
                        borderRadius: '8px',
                        padding: '4px',
                        marginTop: '8px',
                      }}
                    >
                      {(v.roleTabs || []).map((r, $index) => (
                        <Fragment key={$index}>
                          <button
                            onClick={r?.onClick}
                            style={{
                              flex: '1',
                              border: '0',
                              borderRadius: '6px',
                              padding: '8px 4px',
                              fontSize: '12px',
                              cursor: 'pointer',
                              background: r?.bg,
                              color: 'var(--ink)',
                              boxShadow: r?.shadow,
                            }}
                          >
                            {r?.label}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', maxHeight: '250px', overflow: 'auto' }}>
                    {(v.members || []).map((m, $index) => (
                      <Fragment key={$index}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '10px 0',
                            borderBottom: '1px solid var(--line2)',
                          }}
                        >
                          {m?.foto && (
                            <>
                              <div
                                role="img"
                                aria-label=""
                                style={{
                                  width: '34px',
                                  height: '34px',
                                  borderRadius: '50%',
                                  flexShrink: '0',
                                  background: 'var(--soft)',
                                  backgroundImage: `url('${m?.foto ?? ''}')`,
                                  backgroundSize: 'cover',
                                  backgroundPosition: 'center',
                                  backgroundRepeat: 'no-repeat',
                                  backgroundOrigin: 'content-box',
                                }}
                              />
                            </>
                          )}
                          {m?.semFoto && (
                            <>
                              <div
                                style={{
                                  width: '34px',
                                  height: '34px',
                                  borderRadius: '50%',
                                  background: 'var(--soft)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  fontSize: '13px',
                                  flexShrink: '0',
                                  color: 'var(--ink2)',
                                }}
                              >
                                {m?.ini}
                              </div>
                            </>
                          )}
                          <div style={{ flex: '1', minWidth: '0' }}>
                            <div style={{ fontSize: '13px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {m?.titulo}
                            </div>
                            <div
                              style={{
                                fontSize: '11px',
                                color: 'var(--ink3)',
                                marginTop: '1px',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {m?.sub}
                            </div>
                          </div>
                          <span
                            style={{
                              fontSize: '10px',
                              padding: '3px 8px',
                              borderRadius: '4px',
                              whiteSpace: 'nowrap',
                              background: m?.chipBg,
                              color: m?.chipColor,
                            }}
                          >
                            {m?.chip}
                          </span>
                          {m?.canManage && (
                            <>
                              <div style={{ display: 'flex', gap: '2px', alignItems: 'center' }}>
                                <select
                                  onChange={m?.onRole}
                                  aria-label="Função"
                                  style={{
                                    height: '30px',
                                    border: '1px solid var(--line)',
                                    borderRadius: '6px',
                                    background: 'var(--surf)',
                                    color: 'var(--ink)',
                                    fontSize: '12px',
                                    padding: '0 6px',
                                    marginRight: '4px',
                                  }}
                                >
                                  {(m?.roleOpts || []).map((o, $index) => (
                                    <Fragment key={$index}>
                                      <option value={o?.v ?? ''} selected={o?.sel}>
                                        {o?.label}
                                      </option>
                                    </Fragment>
                                  ))}
                                </select>
                                {m?.pending && (
                                  <>
                                    <button
                                      onClick={m?.onAccept}
                                      title="Copiar o link do convite para enviar à pessoa"
                                      style={{
                                        border: '0',
                                        background: 'transparent',
                                        cursor: 'pointer',
                                        fontSize: '11px',
                                        color: 'var(--acct)',
                                        padding: '4px',
                                      }}
                                    >
                                      Copiar link
                                    </button>
                                  </>
                                )}
                                <button
                                  onClick={m?.onRemove}
                                  style={{
                                    border: '0',
                                    background: 'transparent',
                                    cursor: 'pointer',
                                    fontSize: '11px',
                                    color: 'var(--redFg)',
                                    padding: '4px',
                                  }}
                                >
                                  Remover
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div
                    style={{
                      background: 'var(--card)',
                      border: '1px solid var(--line)',
                      borderRadius: '8px',
                      padding: '12px 14px',
                      marginTop: 'auto',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                      <span>{v.seats?.label}</span>
                      <button
                        onClick={v.manageSeats}
                        style={{
                          border: '0',
                          background: 'transparent',
                          cursor: 'pointer',
                          fontSize: '12px',
                          color: 'var(--acct)',
                          padding: '0',
                        }}
                      >
                        Gerenciar
                      </button>
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '3px', lineHeight: '1.4' }}>{v.seats?.sub}</div>
                    <div style={{ height: '6px', background: 'var(--line)', borderRadius: '3px', marginTop: '10px', overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: v.seats?.pct,
                          background: v.seats?.bar,
                          borderRadius: '3px',
                          transition: 'width .4s',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
      {v.showOnb && (
        <>
          <div
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.5)',
              backdropFilter: 'blur(3px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '68',
              overflow: 'auto',
            }}
          >
            <div
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.25)',
                width: '100%',
                maxWidth: '640px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '26px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ fontSize: '12px', color: 'var(--ink3)' }}>{v.onb?.passo}</div>
              <div style={{ fontSize: '22px', letterSpacing: '-0.02em', marginTop: '6px', lineHeight: '1.15' }}>{v.onb?.title}</div>
              <div style={{ fontSize: '13px', color: 'var(--ink2)', marginTop: '6px', lineHeight: '1.5' }}>{v.onb?.sub}</div>
              {v.onbSeg && (
                <>
                  <div
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: '10px', marginTop: '18px' }}
                  >
                    {(v.obSegCards || []).map((c, $index) => (
                      <Fragment key={$index}>
                        <button
                          onClick={c?.onClick}
                          style={{
                            position: 'relative',
                            textAlign: 'left',
                            cursor: 'pointer',
                            background: 'var(--surf)',
                            border: `${c?.bw ?? ''}px solid ${c?.border ?? ''}`,
                            borderRadius: '10px',
                            padding: `${c?.pad ?? ''}px`,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                            color: 'var(--ink)',
                          }}
                        >
                          <span
                            style={{
                              position: 'absolute',
                              top: '10px',
                              right: '10px',
                              width: '20px',
                              height: '20px',
                              borderRadius: '50%',
                              background: '#1E2F5E',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              opacity: c?.checkOp,
                            }}
                          >
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              style={{ fill: 'none', stroke: '#fff', strokeWidth: '3.5', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                            >
                              <path d="M5 12.5l4.5 4.5L19 7" />
                            </svg>
                          </span>
                          <div
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px',
                              fontWeight: '600',
                              background: c?.tileBg,
                              color: c?.tileColor,
                            }}
                          >
                            {c?.ini}
                          </div>
                          <div>
                            <div style={{ fontSize: '14px', color: c?.color }}>{c?.nome}</div>
                            <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '3px', lineHeight: '1.35' }}>{c?.sub}</div>
                          </div>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              )}
              {v.onbConn && (
                <>
                  <div
                    style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: '10px', marginTop: '18px' }}
                  >
                    {(v.obConnCards || []).map((c, $index) => (
                      <Fragment key={$index}>
                        <button
                          onClick={c?.onClick}
                          style={{
                            position: 'relative',
                            textAlign: 'left',
                            cursor: 'pointer',
                            background: 'var(--surf)',
                            border: `${c?.bw ?? ''}px solid ${c?.border ?? ''}`,
                            borderRadius: '10px',
                            padding: `${c?.pad ?? ''}px`,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                            color: 'var(--ink)',
                          }}
                        >
                          <span
                            style={{
                              position: 'absolute',
                              top: '10px',
                              right: '10px',
                              width: '20px',
                              height: '20px',
                              borderRadius: '50%',
                              background: '#1E2F5E',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              opacity: c?.checkOp,
                            }}
                          >
                            <svg
                              width="11"
                              height="11"
                              viewBox="0 0 24 24"
                              style={{ fill: 'none', stroke: '#fff', strokeWidth: '3.5', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                            >
                              <path d="M5 12.5l4.5 4.5L19 7" />
                            </svg>
                          </span>
                          <div
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px',
                              fontWeight: '600',
                              background: c?.tileBg,
                              color: c?.tileColor,
                            }}
                          >
                            {c?.ini}
                          </div>
                          <div>
                            <div style={{ fontSize: '14px', color: c?.color }}>{c?.nome}</div>
                            <div style={{ fontSize: '11px', color: 'var(--ink3)', marginTop: '3px', lineHeight: '1.35' }}>{c?.sub}</div>
                          </div>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginTop: '22px' }}>
                <button
                  onClick={v.onbSkip}
                  style={{
                    marginRight: 'auto',
                    border: '0',
                    background: 'transparent',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: 'var(--ink3)',
                    padding: '8px 0',
                  }}
                >
                  {v.onb?.skip}
                </button>
                {v.onbConn && (
                  <>
                    <button
                      onClick={v.onbBack}
                      style={{
                        border: '1px solid var(--line)',
                        borderRadius: '6px',
                        padding: '12px 18px',
                        fontSize: '14px',
                        cursor: 'pointer',
                        background: 'var(--surf)',
                        color: 'var(--ink)',
                      }}
                    >
                      Voltar
                    </button>
                  </>
                )}
                <button
                  onClick={v.onbNext}
                  style={{
                    border: '0',
                    borderRadius: '6px',
                    padding: '12px 20px',
                    fontSize: '14px',
                    cursor: 'pointer',
                    background: '#1E2F5E',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    style={{ fill: 'none', stroke: '#fff', strokeWidth: '3', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                  >
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                  {v.onb?.next}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
      {v.tourRingOn && (
        <>
          <div
            style={{
              position: 'fixed',
              left: `${v.ring?.l ?? ''}px`,
              top: `${v.ring?.t ?? ''}px`,
              width: `${v.ring?.w ?? ''}px`,
              height: `${v.ring?.h ?? ''}px`,
              borderRadius: '10px',
              border: '2px solid #fff',
              boxShadow: '0 0 0 4px #1E2F5E,0 0 0 9999px rgba(18,18,18,.5)',
              pointerEvents: 'none',
              zIndex: '61',
              transition: 'all .25s',
            }}
          />
          <div
            style={{
              position: 'fixed',
              left: `${v.ring?.bl ?? ''}px`,
              top: `${v.ring?.bt ?? ''}px`,
              zIndex: '63',
              pointerEvents: 'none',
              background: '#fff',
              color: '#1E2F5E',
              fontSize: '12px',
              padding: '6px 10px',
              borderRadius: '6px',
              boxShadow: '0 6px 20px rgba(18,18,18,.25)',
              whiteSpace: 'nowrap',
              transition: 'all .25s',
            }}
          >
            {v.ring?.arrow} {v.ring?.hint}
          </div>
        </>
      )}
      {v.showTour && (
        <>
          <div
            className="tour-card"
            style={{
              position: 'fixed',
              left: v.tourPos?.left,
              right: v.tourPos?.right,
              top: v.tourPos?.top,
              bottom: v.tourPos?.bottom,
              width: '380px',
              maxWidth: 'calc(100vw - 40px)',
              background: '#1E2F5E',
              color: '#fff',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 20px 50px rgba(18,18,18,.28)',
              zIndex: '62',
              animation: 'tin .25s ease-out',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,.8)' }}>
                Tutorial · {v.tour?.num} de {v.tour?.total}
              </div>
              <button
                onClick={v.skipTour}
                style={{
                  border: '0',
                  background: 'transparent',
                  cursor: 'pointer',
                  fontSize: '12px',
                  color: 'rgba(255,255,255,.8)',
                  padding: '0',
                }}
              >
                Pular tutorial
              </button>
            </div>
            <div style={{ fontSize: '22px', letterSpacing: '-0.02em', lineHeight: '1.15', marginTop: '12px' }}>{v.tour?.title}</div>
            <div style={{ fontSize: '13px', lineHeight: '1.5', marginTop: '8px', color: 'rgba(255,255,255,.92)' }}>{v.tour?.text}</div>
            <div style={{ display: 'flex', gap: '3px', marginTop: '16px' }}>
              {(v.tourDots || []).map((d, $index) => (
                <Fragment key={$index}>
                  <span style={{ height: '4px', flex: '1', borderRadius: '2px', background: d?.bg }} />
                </Fragment>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '16px' }}>
              {v.tour?.canBack && (
                <>
                  <button
                    onClick={v.tourBack}
                    style={{
                      border: '0',
                      borderRadius: '6px',
                      padding: '10px 16px',
                      fontSize: '13px',
                      cursor: 'pointer',
                      background: 'rgba(255,255,255,.16)',
                      color: '#fff',
                    }}
                  >
                    Voltar
                  </button>
                </>
              )}
              <button
                onClick={v.tourNext}
                style={{
                  border: '0',
                  borderRadius: '6px',
                  padding: '10px 18px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  background: '#fff',
                  color: '#1E2F5E',
                }}
              >
                {v.tour?.nextLabel}
              </button>
            </div>
          </div>
        </>
      )}
      {v.trialExpired && (
        <>
          <div
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(237,238,237,.94)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '64',
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '440px',
                background: '#1E2F5E',
                color: '#fff',
                borderRadius: '14px',
                padding: '28px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
              }}
            >
              <div style={{ fontSize: '28px', letterSpacing: '-0.02em', lineHeight: '1.1' }}>
                {v.exp?.t1}
                <br />
                <span style={{ color: 'rgba(255,255,255,.65)' }}>{v.exp?.t2}</span>
              </div>
              <div style={{ fontSize: '13px', lineHeight: '1.5', marginTop: '14px' }}>
                Seus dados continuam salvos: {v.dataResumo}. {v.exp?.msg}
              </div>
              <button
                onClick={v.openPlans}
                style={{
                  width: '100%',
                  border: '0',
                  borderRadius: '6px',
                  padding: '14px',
                  fontSize: '14px',
                  cursor: 'pointer',
                  background: '#fff',
                  color: '#1E2F5E',
                  marginTop: '22px',
                }}
              >
                Ver planos
              </button>
              <button
                onClick={v.logout}
                style={{
                  width: '100%',
                  border: '0',
                  borderRadius: '6px',
                  padding: '12px',
                  fontSize: '13px',
                  cursor: 'pointer',
                  background: 'transparent',
                  color: '#fff',
                  marginTop: '6px',
                }}
              >
                Sair
              </button>
            </div>
          </div>
        </>
      )}
      {v.plansOpen && (
        <>
          <div
            className="modal-wrap"
            onClick={v.closePlans}
            style={{
              position: 'fixed',
              inset: '0',
              background: 'rgba(18,18,18,.42)',
              backdropFilter: 'blur(2px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: '66',
            }}
          >
            <div
              onClick={v.stop}
              style={{
                background: 'var(--card)',
                borderRadius: '14px',
                boxShadow: '0 24px 60px rgba(18,18,18,.22)',
                width: '100%',
                maxWidth: '980px',
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto',
                padding: '24px',
                animation: 'min .2s ease-out',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ fontSize: '24px', letterSpacing: '-0.02em' }}>Planos</div>
                  <div style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '4px' }}>{v.plansSub}</div>
                </div>
                <button
                  onClick={v.closePlans}
                  style={{
                    border: '0',
                    background: 'var(--soft)',
                    borderRadius: '6px',
                    width: '34px',
                    height: '34px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    flexShrink: '0',
                  }}
                >
                  ×
                </button>
              </div>
              {v.isTrial && (
                <>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      background: 'var(--surf)',
                      borderRadius: '8px',
                      padding: '14px 16px',
                      marginTop: '16px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ flex: '1', minWidth: '200px' }}>
                      <div style={{ fontSize: '13px' }}>
                        Teste grátis · <span style={{ color: v.trialPill?.color2 }}>{v.trialLeftTxt}</span>
                      </div>
                      <div style={{ height: '6px', background: 'var(--soft)', borderRadius: '3px', marginTop: '8px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: v.trialUsedPct, background: '#1E2F5E', borderRadius: '3px' }} />
                      </div>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--ink2)' }}>Termina em {v.trialEndTxt}</div>
                  </div>
                </>
              )}
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '18px' }}>
                <div style={{ display: 'flex', gap: '4px', background: 'var(--soft)', borderRadius: '8px', padding: '4px' }}>
                  {(v.cicloTabs || []).map((c, $index) => (
                    <Fragment key={$index}>
                      <button
                        onClick={c?.onClick}
                        style={{
                          border: '0',
                          borderRadius: '6px',
                          padding: '8px 16px',
                          fontSize: '13px',
                          cursor: 'pointer',
                          background: c?.bg,
                          color: 'var(--ink)',
                          boxShadow: c?.shadow,
                          display: 'flex',
                          gap: '6px',
                          alignItems: 'center',
                        }}
                      >
                        {c?.label}
                        {c?.badge && (
                          <>
                            <span
                              style={{
                                fontSize: '10px',
                                padding: '2px 6px',
                                borderRadius: '8px',
                                background: 'var(--brBg)',
                                color: 'var(--brFg)',
                              }}
                            >
                              {c?.badge}
                            </span>
                          </>
                        )}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '18px' }}>
                {(v.planCards || []).map((c, $index) => (
                  <Fragment key={$index}>
                    <div
                      style={{
                        flex: '1 1 260px',
                        minWidth: '0',
                        borderRadius: '10px',
                        padding: '20px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '14px',
                        background: c?.bg,
                        color: c?.color,
                        border: `1px solid ${c?.border ?? ''}`,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                        <div style={{ fontSize: '17px' }}>{c?.nome}</div>
                        {c?.tag && (
                          <>
                            <span
                              style={{
                                fontSize: '10px',
                                padding: '3px 8px',
                                borderRadius: '10px',
                                background: c?.tagBg,
                                color: c?.tagColor,
                              }}
                            >
                              {c?.tag}
                            </span>
                          </>
                        )}
                      </div>
                      <div style={{ fontSize: '12px', color: c?.muted, lineHeight: '1.4', minHeight: '34px' }}>{c?.desc}</div>
                      <div>
                        <span style={{ fontSize: '14px', color: c?.muted }}>R$ </span>
                        <span style={{ fontSize: '40px', letterSpacing: '-0.03em' }}>{c?.preco}</span>
                        <span style={{ fontSize: '13px', color: c?.muted }}>/mês</span>
                        <div style={{ fontSize: '11px', color: c?.muted, marginTop: '2px' }}>{c?.cobranca}</div>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          flex: '1',
                          borderTop: `1px solid ${c?.line ?? ''}`,
                          paddingTop: '14px',
                        }}
                      >
                        {(c?.features || []).map((ft, $index) => (
                          <Fragment key={$index}>
                            <div style={{ display: 'flex', gap: '8px', fontSize: '13px', alignItems: 'flex-start', lineHeight: '1.35' }}>
                              <span style={{ color: ft?.check }}>✓</span>
                              <span>{ft?.t}</span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      <button
                        onClick={c?.onClick}
                        style={{
                          border: '0',
                          borderRadius: '6px',
                          padding: '13px',
                          fontSize: '14px',
                          cursor: 'pointer',
                          background: c?.btnBg,
                          color: c?.btnColor,
                        }}
                      >
                        {c?.btn}
                      </button>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--ink3)', textAlign: 'center', marginTop: '14px' }}>{v.plansRodape}</div>
            </div>
          </div>
        </>
      )}
      {v.checkoutOpen && (
        <>
          <div
            style={{
              position: 'fixed',
              inset: '0',
              background: 'var(--bg1)',
              zIndex: '67',
              overflow: 'auto',
              animation: 'min .2s ease-out',
            }}
          >
            <div className="ck-page" style={{ maxWidth: '1180px', margin: '0 auto', padding: '26px 32px 56px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                <img src="/logo.svg" alt="Logo" style={{ width: '30px', height: '30px', objectFit: 'contain' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--ink3)' }}>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '2', strokeLinecap: 'round' }}
                  >
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 018 0v3" />
                  </svg>
                  Pagamento seguro
                </div>
              </div>
              {v.ckSucesso && (
                <>
                  <div
                    style={{
                      maxWidth: '440px',
                      margin: '56px auto 0',
                      background: 'var(--surf)',
                      borderRadius: '28px',
                      padding: '40px 32px 32px',
                      textAlign: 'center',
                      boxShadow: '0 30px 80px rgba(0,0,0,.18)',
                      animation: 'min .3s ease-out',
                    }}
                  >
                    <div className="ok-wrap">
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <span className="cf" aria-hidden="true" />
                      <div className="ok-ring">
                        <div className="ok-dot">
                          <svg
                            width="38"
                            height="38"
                            viewBox="0 0 24 24"
                            style={{ fill: 'none', stroke: '#fff', strokeWidth: '2.8', strokeLinecap: 'round', strokeLinejoin: 'round' }}
                          >
                            <path d="M5 12.5l4.5 4.5L19 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div style={{ fontSize: '28px', fontWeight: '600', letterSpacing: '-0.02em', marginTop: '22px' }}>
                      Pagamento confirmado
                    </div>
                    <div style={{ fontSize: '15px', color: 'var(--ink2)', marginTop: '10px', lineHeight: '1.5' }}>{v.ck?.sucessoTxt}</div>
                    <div
                      style={{ background: 'var(--soft)', borderRadius: '16px', padding: '6px 16px', marginTop: '22px', textAlign: 'left' }}
                    >
                      {(v.ckRecibo || []).map((r, $index) => (
                        <Fragment key={$index}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              gap: '12px',
                              padding: '10px 0',
                              fontSize: '14px',
                              boxShadow: '0 1px 0 var(--line)',
                            }}
                          >
                            <span style={{ color: 'var(--ink2)' }}>{r?.k}</span>
                            <span>{r?.v}</span>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <button className="pill" onClick={v.ckConcluir} style={{ width: '100%', marginTop: '26px' }}>
                      Voltar ao sistema
                    </button>
                  </div>
                </>
              )}
              {v.ckMain && (
                <>
                  <div
                    className="ck-grid"
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'minmax(0,1.08fr) minmax(0,1fr)',
                      gap: '72px',
                      marginTop: '30px',
                      alignItems: 'start',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <button
                          onClick={v.closeCheckout}
                          title="Voltar"
                          style={{
                            border: '0',
                            background: 'transparent',
                            cursor: 'pointer',
                            color: 'var(--ink)',
                            padding: '6px',
                            marginLeft: '-6px',
                            display: 'flex',
                          }}
                        >
                          <svg
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            style={{
                              fill: 'none',
                              stroke: 'currentColor',
                              strokeWidth: '2',
                              strokeLinecap: 'round',
                              strokeLinejoin: 'round',
                            }}
                          >
                            <path d="M15 5l-7 7 7 7" />
                          </svg>
                        </button>
                        <div style={{ fontSize: '32px', fontWeight: '600', letterSpacing: '-0.025em', lineHeight: '1.1' }}>
                          Configure seu plano
                        </div>
                      </div>
                      {v.ckForm && (
                        <>
                          <div style={{ fontSize: '18px', fontWeight: '500', margin: '34px 0 14px' }}>Pague com</div>
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            {(v.ckMetodos || []).map((m, $index) => (
                              <Fragment key={$index}>
                                <button
                                  className="ck-tile"
                                  onClick={m?.onClick}
                                  style={{ borderColor: m?.border, background: m?.bg, opacity: m?.op }}
                                >
                                  <span style={{ display: 'flex', height: '26px', alignItems: 'center' }}>
                                    {m?.pix && (
                                      <>
                                        <svg width="22" height="22" viewBox="0 0 24 24">
                                          <path
                                            d="M12 2.6l3.2 3.2-3.2 3.2-3.2-3.2zM18.2 8.8l3.2 3.2-3.2 3.2-3.2-3.2zM5.8 8.8l3.2 3.2-3.2 3.2L2.6 12zM12 15l3.2 3.2-3.2 3.2-3.2-3.2z"
                                            style={{ fill: '#32BCAD' }}
                                          />
                                        </svg>
                                      </>
                                    )}
                                    {m?.cartao && (
                                      <>
                                        <svg
                                          width="24"
                                          height="24"
                                          viewBox="0 0 24 24"
                                          style={{ fill: 'none', stroke: 'currentColor', strokeWidth: '1.9', strokeLinecap: 'round' }}
                                        >
                                          <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
                                          <path d="M3 10h18M7 15h3" />
                                        </svg>
                                      </>
                                    )}
                                  </span>
                                  <span style={{ fontSize: '17px', fontWeight: '500', marginTop: '8px' }}>{m?.label}</span>
                                  <span style={{ fontSize: '12px', color: 'var(--ink3)', marginTop: '3px' }}>{m?.sub}</span>
                                </button>
                              </Fragment>
                            ))}
                          </div>
                          {v.ck?.cartaoNaTela && (
                            <>
                              <div
                                id="ck-cartao"
                                data-valor={v.ck?.centavos}
                                style={{ marginTop: '14px', minHeight: '180px', color: 'var(--ink)' }}
                              />
                            </>
                          )}
                          {v.ck?.cartaoSimulado && (
                            <>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '14px' }}>
                                <div style={{ gridColumn: '1/-1', position: 'relative' }}>
                                  <label className="ff">
                                    <span>Número do cartão</span>
                                    <input type="text" readOnly defaultValue="4242 4242 4242 4242" />
                                  </label>
                                  <span
                                    aria-label="Visa e Mastercard"
                                    style={{
                                      position: 'absolute',
                                      right: '14px',
                                      top: '50%',
                                      transform: 'translateY(-50%)',
                                      display: 'flex',
                                      gap: '6px',
                                      alignItems: 'center',
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontSize: '11px',
                                        fontWeight: '700',
                                        fontStyle: 'italic',
                                        background: '#1A4F9C',
                                        color: '#fff',
                                        borderRadius: '5px',
                                        padding: '4px 6px',
                                      }}
                                    >
                                      VISA
                                    </span>
                                    <svg width="30" height="20" viewBox="0 0 30 20">
                                      <circle cx="11" cy="10" r="8" style={{ fill: '#EB001B' }} />
                                      <circle cx="19" cy="10" r="8" style={{ fill: '#F79E1B', opacity: '.9' }} />
                                    </svg>
                                  </span>
                                </div>
                                <label className="ff">
                                  <span>Data de validade</span>
                                  <input type="text" readOnly defaultValue="12/30" />
                                </label>
                                <label className="ff">
                                  <span>Código de segurança</span>
                                  <input type="text" readOnly defaultValue="123" />
                                </label>
                              </div>
                            </>
                          )}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '14px' }}>
                            <label className="ff">
                              <span>E-mail</span>
                              <input
                                type="email"
                                autoComplete="email"
                                value={v.ckF?.email ?? ''}
                                onChange={v.setCo?.email}
                                placeholder="voce@empresa.com"
                              />
                            </label>
                            <label className="ff">
                              <span>{v.ck?.docLabel}</span>
                              <input
                                type="text"
                                inputMode="numeric"
                                value={v.ckF?.cpfCnpj ?? ''}
                                onChange={v.setCo?.cpfCnpj}
                                placeholder="Só números"
                              />
                            </label>
                            <label className="ff">
                              <span>Nome completo ou razão social</span>
                              <input
                                type="text"
                                autoComplete="name"
                                value={v.ckF?.nome ?? ''}
                                onChange={v.setCo?.nome}
                                placeholder="Quem paga"
                              />
                            </label>
                            <label className="ff">
                              <span>{v.ck?.celLabel}</span>
                              <input
                                type="tel"
                                autoComplete="tel"
                                value={v.ckF?.celular ?? ''}
                                onChange={v.setCo?.celular}
                                placeholder="(11) 99999-9999"
                              />
                            </label>
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              gap: '14px',
                              alignItems: 'center',
                              marginTop: '20px',
                              color: 'var(--ink2)',
                              fontSize: '14px',
                              lineHeight: '1.5',
                            }}
                          >
                            {v.ck?.pix && (
                              <>
                                <svg
                                  width="40"
                                  height="40"
                                  viewBox="0 0 24 24"
                                  style={{
                                    flexShrink: '0',
                                    fill: 'none',
                                    stroke: 'currentColor',
                                    strokeWidth: '1.6',
                                    strokeLinecap: 'round',
                                  }}
                                >
                                  <path d="M3 8V5a2 2 0 012-2h3M16 3h3a2 2 0 012 2v3M21 16v3a2 2 0 01-2 2h-3M8 21H5a2 2 0 01-2-2v-3" />
                                  <path
                                    d="M8 8h2v2H8zM14 8h2v2h-2zM8 14h2v2H8zM14 14h2v2h-2zM11 11h2v2h-2z"
                                    style={{ fill: 'currentColor', stroke: 'none' }}
                                  />
                                </svg>
                              </>
                            )}
                            {v.ck?.cartao && (
                              <>
                                <svg
                                  width="40"
                                  height="40"
                                  viewBox="0 0 24 24"
                                  style={{
                                    flexShrink: '0',
                                    fill: 'none',
                                    stroke: 'currentColor',
                                    strokeWidth: '1.6',
                                    strokeLinecap: 'round',
                                  }}
                                >
                                  <rect x="5" y="11" width="14" height="9" rx="2" />
                                  <path d="M8 11V8a4 4 0 018 0v3" />
                                </svg>
                              </>
                            )}
                            <span>{v.ck?.nota}</span>
                          </div>
                          {v.ck?.teste && (
                            <>
                              <div
                                style={{
                                  background: 'var(--orBg)',
                                  color: 'var(--orFg)',
                                  borderRadius: '12px',
                                  padding: '11px 14px',
                                  marginTop: '16px',
                                  fontSize: '13px',
                                  lineHeight: '1.5',
                                }}
                              >
                                Ambiente de teste: nenhum valor é cobrado. Você poderá simular a confirmação do pagamento.
                              </div>
                            </>
                          )}
                          <div style={{ fontSize: '13px', color: 'var(--ink3)', marginTop: '18px', lineHeight: '1.55' }}>
                            {v.ck?.termos}
                          </div>
                        </>
                      )}
                      {v.ckPix && (
                        <>
                          <div style={{ background: 'var(--surf)', borderRadius: '24px', padding: '26px', marginTop: '30px' }}>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                gap: '12px',
                                flexWrap: 'wrap',
                              }}
                            >
                              <div style={{ fontSize: '18px', fontWeight: '500' }}>{v.ck?.pixTitulo}</div>
                              <span
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '7px',
                                  fontSize: '12px',
                                  padding: '5px 11px',
                                  borderRadius: '20px',
                                  background: 'var(--orBg)',
                                  color: 'var(--orFg)',
                                }}
                              >
                                <span
                                  style={{
                                    width: '10px',
                                    height: '10px',
                                    borderRadius: '50%',
                                    border: '2px solid currentColor',
                                    borderRightColor: 'transparent',
                                    animation: 'gira .8s linear infinite',
                                  }}
                                />
                                Aguardando pagamento
                              </span>
                            </div>
                            {v.ck?.esperaCartao && (
                              <>
                                <div
                                  style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    gap: '10px',
                                    marginTop: '22px',
                                    padding: '26px 18px',
                                    borderRadius: '18px',
                                    background: 'var(--soft)',
                                  }}
                                >
                                  <svg
                                    width="44"
                                    height="44"
                                    viewBox="0 0 24 24"
                                    style={{ fill: 'none', stroke: 'var(--acct)', strokeWidth: '1.5', strokeLinecap: 'round' }}
                                  >
                                    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
                                    <path d="M3 10h18M7 15h3" />
                                  </svg>
                                  <div style={{ fontSize: '15px' }}>{v.ck?.cartaoTitulo}</div>
                                  <div style={{ fontSize: '13px', color: 'var(--ink3)', lineHeight: '1.5', maxWidth: '340px' }}>
                                    {v.ck?.cartaoTxt}
                                  </div>
                                </div>
                              </>
                            )}
                            {v.ck?.qr && (
                              <>
                                <div style={{ display: 'flex', justifyContent: 'center', marginTop: '22px' }}>
                                  <div
                                    role="img"
                                    aria-label="QR Code Pix"
                                    style={{
                                      width: '230px',
                                      height: '230px',
                                      borderRadius: '18px',
                                      background: '#fff',
                                      padding: '14px',
                                      backgroundImage: `url('${v.ck?.qr ?? ''}')`,
                                      backgroundSize: 'contain',
                                      backgroundPosition: 'center',
                                      backgroundRepeat: 'no-repeat',
                                      backgroundOrigin: 'content-box',
                                    }}
                                  />
                                </div>
                              </>
                            )}
                            {v.ck?.semQr && (
                              <>
                                <div
                                  style={{
                                    height: '190px',
                                    borderRadius: '18px',
                                    border: '1.5px dashed var(--line3)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '6px',
                                    marginTop: '22px',
                                    color: 'var(--ink3)',
                                    fontSize: '13px',
                                    textAlign: 'center',
                                    padding: '18px',
                                  }}
                                >
                                  <div style={{ fontSize: '15px', color: 'var(--ink2)' }}>Pagamento de teste</div>
                                  {v.ck?.semQrTxt}
                                </div>
                              </>
                            )}
                            {v.ck?.codigo && (
                              <>
                                <label className="ff" style={{ marginTop: '18px' }}>
                                  <span>Pix copia e cola</span>
                                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <input readOnly value={v.ck?.codigo ?? ''} style={{ fontSize: '13px', color: 'var(--ink2)' }} />
                                    <button className="pill" onClick={v.ckCopiar} style={{ padding: '8px 16px', fontSize: '13px' }}>
                                      Copiar
                                    </button>
                                  </div>
                                </label>
                              </>
                            )}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                              {(v.ckPassos || []).map((p, $index) => (
                                <Fragment key={$index}>
                                  <div style={{ display: 'flex', gap: '12px', fontSize: '14px', lineHeight: '1.45', color: 'var(--ink2)' }}>
                                    <span
                                      style={{
                                        width: '22px',
                                        height: '22px',
                                        borderRadius: '50%',
                                        background: 'var(--soft)',
                                        color: 'var(--ink)',
                                        fontSize: '12px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: '0',
                                      }}
                                    >
                                      {p?.n}
                                    </span>
                                    {p?.t}
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                            <div style={{ fontSize: '13px', color: 'var(--ink3)', marginTop: '16px' }}>{v.ck?.expira}</div>
                            <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexWrap: 'wrap' }}>
                              {v.ck?.podeSimular && (
                                <>
                                  <button className="pill" onClick={v.ckSimular} style={{ flex: '1 1 200px' }}>
                                    Simular pagamento (teste)
                                  </button>
                                </>
                              )}
                              <button className="pill pill-2" onClick={v.ckVerificar} style={{ flex: '1 1 140px' }}>
                                Já paguei
                              </button>
                            </div>
                            <button
                              onClick={v.ckTrocar}
                              style={{
                                display: 'block',
                                margin: '18px auto 0',
                                border: '0',
                                background: 'transparent',
                                cursor: 'pointer',
                                fontSize: '14px',
                                color: 'var(--ink2)',
                                textDecoration: 'underline',
                              }}
                            >
                              Usar outra forma de pagamento
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                    <div>
                      <div
                        className="ck-card"
                        style={{
                          background: 'var(--surf)',
                          border: '1px solid var(--line2)',
                          borderRadius: '30px',
                          padding: '36px 38px 30px',
                        }}
                      >
                        <div style={{ fontSize: '30px', fontWeight: '600', letterSpacing: '-0.02em' }}>{v.ck?.nome}</div>
                        <div
                          style={{
                            display: 'flex',
                            gap: '4px',
                            background: 'var(--soft)',
                            borderRadius: '999px',
                            padding: '4px',
                            marginTop: '18px',
                            opacity: v.ck?.cicloOp,
                          }}
                        >
                          {(v.ckCiclos || []).map((c, $index) => (
                            <Fragment key={$index}>
                              <button
                                onClick={c?.onClick}
                                style={{
                                  flex: '1',
                                  border: '0',
                                  borderRadius: '999px',
                                  padding: '9px 12px',
                                  fontSize: '14px',
                                  cursor: c?.cursor,
                                  background: c?.bg,
                                  color: c?.color,
                                  boxShadow: c?.shadow,
                                  display: 'flex',
                                  gap: '6px',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                }}
                              >
                                {c?.label}
                                {c?.badge && (
                                  <>
                                    <span
                                      style={{
                                        fontSize: '10px',
                                        padding: '2px 7px',
                                        borderRadius: '10px',
                                        background: 'var(--grBg)',
                                        color: 'var(--grFg)',
                                      }}
                                    >
                                      {c?.badge}
                                    </span>
                                  </>
                                )}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                        <div style={{ fontSize: '15px', marginTop: '24px' }}>Principais recursos</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                          {(v.ckFeatures || []).map((ft, $index) => (
                            <Fragment key={$index}>
                              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start', fontSize: '15px', lineHeight: '1.4' }}>
                                <svg
                                  width="22"
                                  height="22"
                                  viewBox="0 0 24 24"
                                  style={{
                                    flexShrink: '0',
                                    fill: 'none',
                                    stroke: 'var(--acct)',
                                    strokeWidth: '1.7',
                                    strokeLinecap: 'round',
                                    strokeLinejoin: 'round',
                                  }}
                                >
                                  <path d={ft?.ico} />
                                </svg>
                                <span>{ft?.t}</span>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        <div style={{ height: '1px', background: 'var(--line)', margin: '26px 0 18px' }} />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '15px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', color: 'var(--ink2)' }}>
                            <span>{v.ck?.item}</span>
                            <span>{v.ck?.itemValor}</span>
                          </div>
                          {v.ck?.desconto && (
                            <>
                              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', color: 'var(--grFg)' }}>
                                <span>Desconto (2 meses grátis)</span>
                                <span>{v.ck?.desconto}</span>
                              </div>
                            </>
                          )}
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              gap: '12px',
                              fontSize: '18px',
                              fontWeight: '600',
                              marginTop: '4px',
                            }}
                          >
                            <span>A pagar hoje</span>
                            <span>{v.ck?.total}</span>
                          </div>
                        </div>
                        {v.ckForm && (
                          <>
                            <button
                              className="pill pill-big"
                              onClick={v.confirmCheckout}
                              style={{ width: '100%', marginTop: '26px', opacity: v.ck?.btnOp }}
                            >
                              {v.ck?.btn}
                            </button>
                          </>
                        )}
                        {v.ckPix && (
                          <>
                            <div
                              className="pill pill-big pill-2"
                              style={{
                                width: '100%',
                                marginTop: '26px',
                                display: 'flex',
                                gap: '10px',
                                justifyContent: 'center',
                                alignItems: 'center',
                                cursor: 'default',
                              }}
                            >
                              <span
                                style={{
                                  width: '14px',
                                  height: '14px',
                                  borderRadius: '50%',
                                  border: '2px solid currentColor',
                                  borderRightColor: 'transparent',
                                  animation: 'gira .8s linear infinite',
                                }}
                              />
                              Aguardando o pagamento
                            </div>
                          </>
                        )}
                        <div style={{ fontSize: '13px', color: 'var(--ink3)', marginTop: '16px', lineHeight: '1.55' }}>
                          {v.ck?.renovacao}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}
      <div className="toasts" aria-live="polite">
        {(v.toasts || []).map((t, $index) => (
          <Fragment key={$index}>
            {t?.vivo && (
              <>
                <div className={t?.classe} role="status">
                  <span className="ntf-ico">
                    {t?.ehOk && (
                      <>
                        <svg viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="11" fill="#A6F75B" />
                          <path
                            d="M7 12.4l3.2 3.2L17 8.8"
                            fill="none"
                            stroke="#1D2A14"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </>
                    )}
                    {t?.ehErro && (
                      <>
                        <svg viewBox="0 0 24 24">
                          <path d="M7.9 1h8.2L23 7.9v8.2L16.1 23H7.9L1 16.1V7.9z" fill="#FF3438" />
                          <path d="M12 6.5v7M12 17.2v.1" stroke="#33191B" strokeWidth="2.6" strokeLinecap="round" />
                        </svg>
                      </>
                    )}
                    {t?.ehInfo && (
                      <>
                        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4" />
                        </svg>
                      </>
                    )}
                  </span>
                  <div className="ntf-txt">
                    <div className="ntf-tit">{t?.title}</div>
                    {t?.desc && (
                      <>
                        <div className="ntf-desc">{t?.desc}</div>
                      </>
                    )}
                  </div>
                  <button className="ntf-btn" onClick={t?.acaoClick}>
                    <i />
                    <span>{t?.botao}</span>
                  </button>
                  {t?.temAcao && (
                    <>
                      <button className="ntf-x" onClick={t?.onClose} aria-label="Fechar aviso">
                        ×
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
          </Fragment>
        ))}
      </div>
    </>
  );
}
