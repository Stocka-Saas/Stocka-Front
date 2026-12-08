import NavegacaoLegal from './NavegacaoLegal.jsx';

// Texto-base. Preencha os campos marcados e peça a revisão de um advogado antes de vender.
export default function Termos() {
  return (
    <>
      <main>
        <NavegacaoLegal pagina="termos" />
        <article>
          <h1>Termos de uso</h1>
          <p className="data">Última atualização: 7 de dezembro de 2026</p>
          <p>
            Estes termos valem para quem usa o Stocka, um sistema pela internet para controlar matéria-prima, produção, produtos e pedidos.
            Ao criar uma conta, você concorda com eles.
          </p>
          <h2>Conta</h2>
          <p>
            Você é responsável pelos dados informados, por guardar a sua senha e pelo que as pessoas convidadas para a sua empresa fazem no
            sistema.
          </p>
          <h2>Teste grátis e planos</h2>
          <p>
            O teste grátis dura 7 dias, não pede cartão e libera o básico do sistema. Os planos são pagos por Pix ou cartão, por mês ou por
            ano, pelo preço mostrado na hora da compra.
          </p>
          <p>
            A assinatura não renova sozinha. Avisamos por e-mail antes do vencimento e, depois dele, há 3 dias para renovar. Passado esse
            prazo, os dados continuam disponíveis para consulta, mas novos registros ficam bloqueados.
          </p>
          <h2>Cancelamento e reembolso</h2>
          <p>
            Você pode cancelar quando quiser nas configurações. Os recursos do plano são desligados na hora. Quando o Código de Defesa do
            Consumidor se aplicar, você pode desistir da compra em até 7 dias e receber o valor de volta; peça pelo contato abaixo.
          </p>
          <h2>Uso permitido</h2>
          <p>
            Não use o sistema para atividades ilegais, para tentar acessar dados de outras empresas ou para sobrecarregar o serviço. Podemos
            suspender contas que façam isso.
          </p>
          <h2>Lojas conectadas</h2>
          <p>
            As integrações dependem dos serviços de terceiros (como Nuvemshop, Shopify e Mercado Livre). Falhas ou mudanças neles podem
            atrasar ou interromper a sincronização. Confira pedidos e estoque importantes.
          </p>
          <h2>Disponibilidade e responsabilidade</h2>
          <p>
            Trabalhamos para manter o sistema no ar e os dados seguros, mas não garantimos funcionamento sem interrupções. Baixe uma cópia
            dos seus dados quando precisar. Os cálculos de custo, margem e preço são uma ajuda e não substituem a sua conferência.
          </p>
          <h2>Mudanças nestes termos</h2>
          <p>Se mudarmos algo importante, avisaremos por e-mail ou dentro do sistema.</p>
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
