export default function Rodape() {
  return (
    <footer>
      <div className="wrap">
        <div className="rodape">
          <div>
            <a className="marca" href="#topo">
              <img className="marca-ico" src="/logo.svg" alt="" width="28" height="28" />
              Stocka
            </a>
            <p>Produção, matéria-prima e pedidos das suas lojas num só lugar, para pequenas fábricas e suas equipes.</p>
          </div>
          <div>
            <h5>PRODUTO</h5>
            <ul>
              <li>
                <a href="#como-funciona">Como funciona</a>
              </li>
              <li>
                <a href="#recursos">Recursos</a>
              </li>
              <li>
                <a href="#planos">Planos</a>
              </li>
              <li>
                <a href="#duvidas">Dúvidas</a>
              </li>
            </ul>
          </div>
          <div>
            <h5>LOJAS</h5>
            <ul>
              <li>
                <span>Nuvemshop</span>
              </li>
              <li>
                <span>Shopify</span>
              </li>
              <li>
                <span>Mercado Livre</span>
              </li>
              <li>
                <span>API própria</span>
              </li>
            </ul>
          </div>
          <div>
            <h5>CONTA</h5>
            <ul>
              <li>
                <a href="/criar-conta">Criar conta</a>
              </li>
              <li>
                <a href="/entrar">Entrar</a>
              </li>
              <li>
                <a href="/entrar">Esqueci a senha</a>
              </li>
              <li>
                <a href="/termos">Termos de uso</a>
              </li>
              <li>
                <a href="/privacidade">Privacidade</a>
              </li>
              <li>
                <a href="/privacidade#contato">Suporte</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="copy">
          <span>
            © {new Date().getFullYear()} Stocka
          </span>
          <span>Feito no Brasil</span>
        </div>
      </div>
    </footer>
  );
}
