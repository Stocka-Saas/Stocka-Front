import Titulo from '../Titulo.jsx';

export default function Duvidas() {
  return (
    <section className="bloco" id="duvidas">
      <div className="wrap faq">
        <div>
          <div className="rotulo surge">Dúvidas</div>
          <Titulo className="surge">Perguntas frequentes</Titulo>
        </div>
        <div className="surge">
          <details>
            <summary>Preciso de cartão para testar?</summary>
            <p>
              Não. Você cria a conta só com nome, e-mail e senha e usa por 7 dias. Para continuar depois, escolha um plano e pague por Pix
              ou cartão.
            </p>
          </details>
          <details>
            <summary>O que dá para usar no teste grátis?</summary>
            <p>
              O básico do sistema: 1 usuário, até 10 itens de matéria-prima e 5 produtos. Os recursos de cada plano, como lojas conectadas e
              margem mínima, são liberados quando você assina.
            </p>
          </details>
          <details>
            <summary>Quais lojas eu consigo conectar?</summary>
            <p>
              Nuvemshop, Shopify e Mercado Livre, além de uma API própria para outros sistemas. Os produtos são ligados pelo SKU dos
              anúncios.
            </p>
          </details>
          <details>
            <summary>A assinatura renova sozinha?</summary>
            <p>
              Não. Você paga cada período quando quiser continuar. Também pode cancelar a qualquer momento nas configurações; ao cancelar,
              os recursos do plano são desligados e seus dados continuam guardados.
            </p>
          </details>
          <details>
            <summary>Funciona no celular?</summary>
            <p>Sim. O sistema abre no navegador do celular, com uma barra de navegação própria para tela pequena e avisos no aparelho.</p>
          </details>
          <details>
            <summary>Posso levar meus dados embora?</summary>
            <p>
              Sim. Nas configurações você exporta todos os seus dados em um arquivo, e no plano Empresa também baixa relatórios em planilha.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
