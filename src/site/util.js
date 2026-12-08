export const reduzMovimento = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Quem já entrou vê "Abrir o sistema" no lugar de "Entrar".
export const estaLogado = () => {
  try { return !!localStorage.getItem('estoque_token'); } catch (e) { return false; }
};

// Mesmos planos e preços do sistema.
export const PLANS = [
  { id: 'essencial', nome: 'Essencial', desc: 'Para quem está começando a organizar a produção.', mensal: 49, features: ['1 usuário', 'Até 30 itens de matéria-prima e 15 produtos', '1 loja conectada', 'Histórico de produção de 30 dias', 'Aviso de compra no estoque mínimo'] },
  { id: 'pro', nome: 'Profissional', desc: 'Para pequenas fábricas com equipe e volume de pedidos.', mensal: 99, destaque: true, features: ['Até 5 usuários', 'Matéria-prima e produtos ilimitados', 'Até 3 lojas e API própria', 'Margem mínima e preço sugerido', 'Histórico completo e todos os avisos, também por e-mail'] },
  { id: 'empresa', nome: 'Empresa', desc: 'Para operações maiores, com várias lojas e equipe grande.', mensal: 199, features: ['Usuários ilimitados', 'Lojas conectadas ilimitadas', 'Relatórios em planilha (CSV)', 'Suporte prioritário', 'Tudo do Profissional'] },
];
