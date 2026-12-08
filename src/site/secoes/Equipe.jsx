import Titulo from '../Titulo.jsx';

export default function Equipe() {
  return (
    <section className="bloco">
      <div className="wrap">
        <div className="rotulo surge">Equipe</div>
        <Titulo className="surge">
          Cada pessoa vê <span className="cinza">só o que precisa</span>
        </Titulo>
        <p className="intro surge">
          Convide quem trabalha com você por e-mail e escolha a função de cada um. Dá para trocar a qualquer momento.
        </p>
        <div className="funcoes">
          <article className="funcao surge luz">
            <div className="av">
              <span style={{ background: '#1E2F5E' }}>MS</span>
            </div>
            <h3>Administrador</h3>
            <p>Acesso total ao sistema.</p>
            <ul>
              <li>Plano e assinatura</li>
              <li>Equipe e convites</li>
              <li>Lojas conectadas e API</li>
            </ul>
          </article>
          <article className="funcao surge luz">
            <div className="av">
              <span style={{ background: '#17301F', color: '#7FD6A0' }}>RA</span>
              <span style={{ background: '#3B2D14', color: '#F2B866' }}>JP</span>
            </div>
            <h3>Produção</h3>
            <p>Quem coloca a mão na massa.</p>
            <ul>
              <li>Registra produção</li>
              <li>Mexe no estoque</li>
              <li>Vê os pedidos da fila</li>
            </ul>
          </article>
          <article className="funcao surge luz">
            <div className="av">
              <span style={{ background: '#3D1F3A', color: '#F2A9DD' }}>LC</span>
            </div>
            <h3>Vendas</h3>
            <p>Quem atende o cliente.</p>
            <ul>
              <li>Cria e edita pedidos</li>
              <li>Consulta produtos</li>
              <li>Vê o estoque liberado</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
