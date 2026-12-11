import './app-loading.css';

export default function AppLoading({ failed = false, onRetry }) {
  if (failed) {
    return (
      <main className="app-load-error">
        <h1>Não foi possível carregar o painel</h1>
        <button type="button" onClick={onRetry}>Tentar novamente</button>
      </main>
    );
  }

  return (
    <div className="app-load" role="status" aria-label="Carregando painel do Stocka">
      <div className="app-load-layout" aria-hidden="true">
        <aside className="app-load-nav">
          {[0, 1, 2, 3, 4, 5].map(item => <span key={item} />)}
        </aside>
        <div className="app-load-content">
          <div className="app-load-top"><span /><span /></div>
          <div className="app-load-panels">
            <div className="app-load-overview app-load-box"><span /><span /></div>
            <div className="app-load-details">
              <div className="app-load-indicators">
                {[0, 1, 2].map(item => <div key={item} className="app-load-box"><span /><span /></div>)}
              </div>
              <div className="app-load-chart app-load-box">
                <span />
                <div className="app-load-bars">
                  {[32, 48, 38, 62, 54, 73, 59, 80, 68, 88, 72, 82].map(height => (
                    <span key={height} style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
