import NavegacaoLegal from './NavegacaoLegal.jsx';

// Texto-base. Preencha os campos marcados e peça a revisão de um advogado antes de vender.
export default function Privacidade() {
  return (
    <>
      <main>
        <NavegacaoLegal pagina="privacidade" />
        <article>
          <h1>Política de privacidade</h1>
          <p className="data">Última atualização: 7 de dezembro de 2026</p>
          <p>Esta política explica quais dados o Stocka usa e para quê, conforme a Lei Geral de Proteção de Dados (LGPD).</p>
          <h2>Dados que guardamos</h2>
          <ul>
            <li>
              <b>Da sua conta:</b> nome, e-mail, senha (guardada de forma que não pode ser lida), cargo, telefone e foto, se você enviar.
            </li>
            <li>
              <b>Da empresa:</b> nome, CPF ou CNPJ e telefone, se informados.
            </li>
            <li>
              <b>Do uso:</b> matéria-prima, produtos, produção, pedidos (incluindo o nome do cliente) e o histórico de ações.
            </li>
            <li>
              <b>Do pagamento:</b> plano, valor, situação e forma de pagamento. Os dados do cartão são digitados na área da AbacatePay e não
              passam pelos nossos servidores.
            </li>
          </ul>
          <h2>Para que usamos</h2>
          <p>
            Para prestar o serviço que você contratou, cobrar a assinatura, enviar avisos da conta, proteger o sistema contra abuso e
            cumprir obrigações legais. Não vendemos dados.
          </p>
          <h2>Com quem compartilhamos</h2>
          <p>
            Só com quem é necessário para o sistema funcionar: Supabase (banco de dados), Render e Vercel (hospedagem), Resend (e-mails),
            AbacatePay (pagamentos), Google (login, se você escolher) e as lojas que você conectar. As páginas também carregam fontes do
            Google, que recebem o endereço de rede do seu navegador. Alguns desses serviços podem processar dados fora do Brasil.
          </p>
          <h2>No seu navegador</h2>
          <p>
            Guardamos a sua sessão e preferências, como o tema. O login com Google usa cookies temporários. Não usamos cookies de
            publicidade.
          </p>
          <h2>Por quanto tempo</h2>
          <p>
            Enquanto a conta existir. Ao excluir a empresa, apagamos os dados dela do sistema, salvo o que a lei obrigar a manter. Cópias de
            segurança expiram no ciclo normal do provedor.
          </p>
          <h2>Seus direitos</h2>
          <p>
            Você pode ver, corrigir, exportar e apagar os dados nas configurações da conta, ou pedir pelo contato abaixo. Os nomes dos seus
            clientes são tratados por nós a seu pedido: a sua empresa é a responsável por eles.
          </p>
          <h2 id="contato">Contato e suporte</h2>
          <p>
            Fale com a gente em <mark>[E-MAIL DE CONTATO]</mark>. Responsável pelo Stocka: <mark>[RAZÃO SOCIAL]</mark>, CNPJ{' '}
            <mark>[CNPJ]</mark>.
          </p>
        </article>
      </main>
    </>
  );
}
