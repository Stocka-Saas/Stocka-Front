// Lógica do sistema: estado, chamadas à API e os valores que a tela (AppView) desenha.
// Veio do script do frontend original; a classe agora é um componente React comum.
import { Component } from 'react';
import AppView from './AppView.jsx';
import './app.css';

const L = 289.03;
const fq = n => (+n).toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const brl = n => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const now = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const T0 = (() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; })();
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addD = n => { const d = new Date(T0); d.setDate(d.getDate() + n); return iso(d); };
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const dUntil = s => Math.round((parse(s) - T0) / 864e5);
const fd = s => { if (!s) return '—'; const [, m, d] = s.split('-'); return `${d}/${m}`; };
const UNITS = [['kg', 'Quilo (kg)'], ['g', 'Gramas'], ['L', 'Litros'], ['ml', 'Mililitros'], ['un', 'Unidade'], ['cx', 'Caixa'], ['pct', 'Pacote'], ['m', 'Metro']];
const tipoOf = un => ['kg', 'g'].includes(un) ? 'Por peso' : ['L', 'ml'].includes(un) ? 'Por volume' : un === 'm' ? 'Por medida' : 'Por unidade';
const seg = on => on ? { bg: 'var(--surf)', shadow: '0 1px 3px rgba(18,18,18,.12)', subColor: 'var(--acct)' } : { bg: 'transparent', shadow: 'none', subColor: 'var(--ink3)' };
const PLANS = [
  { id: 'essencial', nome: 'Essencial', desc: 'Para quem está começando a organizar a produção.', mensal: 49, features: ['1 usuário', 'Até 30 itens de matéria-prima e 15 produtos', '1 loja conectada', 'Histórico de produção de 30 dias', 'Aviso de compra no estoque mínimo'] },
  { id: 'pro', nome: 'Profissional', desc: 'Para pequenas fábricas com equipe e volume de pedidos.', mensal: 99, destaque: true, features: ['Até 5 usuários', 'Matéria-prima e produtos ilimitados', 'Até 3 lojas e API própria', 'Margem mínima e preço sugerido', 'Histórico completo e todos os avisos, também por e-mail'] },
  { id: 'empresa', nome: 'Empresa', desc: 'Para operações maiores, com várias lojas e equipe grande.', mensal: 199, features: ['Usuários ilimitados', 'Lojas conectadas ilimitadas', 'Relatórios em planilha (CSV)', 'Suporte prioritário', 'Tudo do Profissional'] },
];
const PLATS = [
  ['nuvem', 'Nuvemshop', 'Loja virtual', 'NU', 'ID da loja', 'O ID da loja e a chave de acesso são entregues pela Nuvemshop quando um aplicativo é instalado na sua loja. Veja a aba “Como pegar a chave”.'],
  ['shopify', 'Shopify', 'Loja virtual', 'SH', 'Endereço da loja', 'Você autoriza na Shopify e volta para cá já conectado.'],
  ['woo', 'WooCommerce', 'WordPress', 'WC', 'Endereço do site', 'Em WooCommerce > Configurações > Avançado > API REST, gere uma chave com permissão de leitura e escrita.'],
  ['ml', 'Mercado Livre', 'Marketplace', 'ML', 'Conta de vendedor', 'Você autoriza na sua conta do Mercado Livre e volta para cá já conectado.'],
  ['li', 'Loja Integrada', 'Loja virtual', 'LI', 'Endereço da loja (opcional)', 'Gere a chave de API em Configurações > Integração via API.'],
  ['api', 'API própria', 'Sistema de vendas', 'API', 'Endereço do seu sistema', 'Seu sistema envia os pedidos para a URL de webhook e consulta o estoque pela API. Use a chave gerada nesta tela.'],
];
const TOUR = [
  { tab: 'painel', title: 'Bem-vindo ao seu painel', text: 'Vamos passar por cada página do sistema e mostrar onde clicar. Leva cerca de 2 minutos e você pode pular quando quiser.' },
  { tab: 'painel', target: 'painel-prod', hint: 'Veja aqui', title: 'Produção do dia', text: 'Quanto foi produzido hoje, quanto já foi liberado e quanto está no estoque interno. O arco mostra o percentual de unidades pedidas que já foi entregue.' },
  { tab: 'painel', target: 'painel-kpis', hint: 'Clique para abrir', title: 'Indicadores', text: 'Valor em matéria-prima, itens para comprar e unidades na fila. Cada cartão leva para a página correspondente.' },
  { tab: 'painel', target: 'side-materia', hint: 'Clique aqui', title: 'Página: Matéria-prima', text: 'Agora vamos ver o estoque de ingredientes e materiais. Clique no ícone da caixa na barra lateral ou em "Próximo".' },
  { tab: 'materia', target: 'mat-novo', hint: 'Clique aqui', title: 'Cadastrar um item', text: 'Use "+ Novo item" para cadastrar matéria-prima. Escolha como ela é controlada (peso, volume ou unidade), o custo e o estoque mínimo.' },
  { tab: 'materia', open: 'material', target: 'mf-unidade', hint: 'Escolha aqui', title: 'Como o item é controlado', text: 'Escolha Peso, Volume, Unidade ou Medida e, logo abaixo, a unidade exata (kg, g, litro, ml, caixa...). O estoque e o custo passam a usar essa unidade.' },
  { tab: 'materia', open: 'material', target: 'mf-minimo', hint: 'Defina aqui', title: 'Estoque mínimo', text: 'Quando a quantidade chegar nesse número (ou abaixo), o item aparece como "Comprar" e gera um aviso no sino. Você pode mudar o mínimo depois, direto na tabela.' },
  { tab: 'materia', target: 'mat-tabela', hint: 'Veja aqui', title: 'Mínimo, entrada e edição', text: 'Altere o estoque mínimo direto na tabela. Registre compras em "+ Entrada" e use o lápis para editar ou excluir. Itens no mínimo ficam como "Comprar".' },
  { tab: 'materia', target: 'side-produtos', hint: 'Clique aqui', title: 'Página: Produtos', text: 'Agora os produtos acabados, com estoque interno, estoque liberado para venda e ficha técnica.' },
  { tab: 'produtos', target: 'prod-novo', hint: 'Clique aqui', title: 'Criar um produto', text: 'Cadastre o produto com preço e a ficha técnica: quanto de cada matéria-prima entra em uma unidade. O sistema calcula custo e margem.' },
  { tab: 'produtos', target: 'prod-edit', hint: 'Clique no lápis', title: 'Editar produto e estoque', text: 'O lápis abre a ficha técnica, o preço e o ajuste de estoque. Em "Liberar interno" você manda para venda o que ficou guardado.' },
  { tab: 'produtos', open: 'produto', target: 'prf-ficha', hint: 'Preencha aqui', title: 'Ficha técnica', text: 'Informe quanto de cada matéria-prima vai em uma unidade. Ao registrar uma produção, essa quantidade é baixada do estoque. O custo e a margem aparecem logo abaixo.' },
  { tab: 'produtos', open: 'produto', target: 'prf-estoque', hint: 'Ajuste aqui', title: 'Ajuste de estoque', text: 'Corrija o estoque interno ou o liberado para venda quando a contagem física for diferente. Cada ajuste fica registrado nas movimentações.' },
  { tab: 'produtos', target: 'side-pedidos', hint: 'Clique aqui', title: 'Página: Pedidos', text: 'Agora os pedidos dos clientes, com a data máxima de envio.' },
  { tab: 'pedidos', target: 'ped-novo', hint: 'Clique aqui', title: 'Registrar um pedido', text: 'Informe cliente, produto, quantidade e prazo. O que existir no estoque liberado é entregue na hora e o restante entra na fila de produção.' },
  { tab: 'pedidos', open: 'pedido', target: 'of-prazo', hint: 'Defina aqui', title: 'Data máxima de envio', text: 'Esse prazo ordena a fila de produção: quem tem a data mais próxima é atendido primeiro quando um produto é liberado.' },
  { tab: 'pedidos', open: 'pedido', target: 'of-preview', hint: 'Veja aqui', title: 'Antes de criar', text: 'O sistema mostra quantas unidades saem do estoque agora e quantas entram na fila de produção.' },
  { tab: 'pedidos', target: 'gear-prazo', hint: 'Clique na engrenagem', title: 'Ajustes ao lado de cada função', text: 'Cada engrenagem abre só a configuração daquele lugar. Aqui você define o prazo padrão de envio dos novos pedidos.' },
  { tab: 'pedidos', target: 'side-producao', hint: 'Clique aqui', title: 'Página: Produção', text: 'Agora a fila de produção e o registro do que foi produzido.' },
  { tab: 'producao', target: 'prod-fila', hint: 'Veja aqui', title: 'Quem está esperando', text: 'Os clientes na fila, ordenados pelo prazo de envio, com aviso de atrasado ou vencendo.' },
  { tab: 'producao', target: 'prod-registrar', hint: 'Clique aqui', title: 'Registrar produção', text: 'Preencha produto, quantidade, lote e validade. A matéria-prima é baixada e o produto entra no estoque interno. Depois escolha manter ou liberar: ao liberar, a fila é abatida pelo prazo mais próximo e o resto vai para venda.' },
  { tab: 'producao', open: 'prod', target: 'pf-qtd', hint: 'Informe aqui', title: 'Quantidade produzida', text: 'Escolha o produto, informe a quantidade, o lote, a validade e quem produziu.' },
  { tab: 'producao', open: 'prod', target: 'pf-consumo', hint: 'Confira aqui', title: 'Baixa de matéria-prima', text: 'O sistema calcula pela ficha técnica quanto de cada item será baixado. Se faltar algum, o registro é bloqueado e o item aparece em vermelho.' },
  { tab: 'producao', open: 'destino', target: 'df-box', hint: 'Veja aqui', title: 'Destino da produção', text: 'Depois de registrar, escolha o que fazer com o que foi produzido. Esta lista mostra quais pedidos serão atendidos e quanto vai para o estoque de vendas.' },
  { tab: 'producao', open: 'destino', target: 'df-liberar', hint: 'Clique aqui', title: 'Liberar ou manter', text: '"Liberar para venda" abate a fila e manda o restante para vendas. "Manter no estoque interno" guarda tudo para liberar depois, na aba Produtos.' },
  { tab: 'producao', target: 'side-integracoes', hint: 'Clique aqui', title: 'Página: Integrações', text: 'Por fim, a conexão com a sua loja ou sistema de vendas.' },
  { tab: 'integracoes', target: 'int-canais', hint: 'Clique em Conectar', title: 'Conectar sua loja', text: 'Escolha a plataforma e clique em "Conectar". A janela abre com o passo a passo para pegar a chave de acesso daquela plataforma.' },
  { tab: 'integracoes', open: 'integ', cfTab: 'form', target: 'cf-campos', hint: 'Preencha aqui', title: 'Endereço e chave', text: 'Informe o endereço da loja e cole a chave de acesso. Ao clicar em "Testar e conectar", o sistema confirma a conexão.' },
  { tab: 'integracoes', open: 'integ', cfTab: 'form', target: 'cf-tabs', hint: 'Clique em Como pegar a chave', title: 'Não tem a chave?', text: 'A aba "Como pegar a chave" explica o caminho dentro da plataforma escolhida.' },
  { tab: 'integracoes', open: 'integ', cfTab: 'guia', target: 'cf-passos', hint: 'Siga os passos', title: 'Passo a passo', text: 'Cada plataforma tem seu roteiro, com as permissões necessárias e um aviso de segurança.' },
  { tab: 'integracoes', target: 'int-api', hint: 'Veja aqui', title: 'API e webhook', text: 'Para sistemas próprios: copie a chave e a URL para receber pedidos. Cada pedido do site entra sozinho na fila.' },
  { tab: 'integracoes', target: 'top-sino', hint: 'Clique no sino', title: 'Notificações', text: 'Compras necessárias, pedidos atrasados, pedidos prontos e margens baixas aparecem aqui. A engrenagem da lista escolhe quais avisos receber.' },
  { tab: 'integracoes', target: 'top-perfil', hint: 'Clique no seu nome', title: 'Perfil e plano', text: 'Edite seu perfil, veja o plano e as configurações da empresa. Para rever este tutorial, use "Ver tutorial" neste menu.' },
];
const GUIDES = {
  nuvem: { passos: ['Se aparecer o botão “Conectar com a Nuvemshop”, use-o: você só precisa entrar na sua loja e autorizar.', 'Sem esse botão, quem cuida da parte técnica cria um aplicativo no Portal de Parceiros da Nuvemshop (partners.nuvemshop.com.br).', 'Nas permissões do aplicativo, marque produtos (leitura e escrita), pedidos (leitura) e clientes (leitura).', 'Instale o aplicativo na sua loja e autorize o acesso.', 'A Nuvemshop devolve o access_token (a chave) e o user_id (o ID da loja).', 'Volte aqui e informe o ID da loja e a chave. Os produtos são ligados pelo SKU: use o mesmo SKU aqui e na loja.'], perm: 'write_products, read_orders e read_customers.' },
  shopify: { passos: ['Informe o endereço da sua loja (termina em .myshopify.com) e clique em “Conectar com a Shopify”.', 'Entre no admin da Shopify, se pedir, e clique em Instalar.', 'Você volta para cá com a loja conectada. Não precisa copiar chave nenhuma.', 'Os produtos são ligados pelo SKU. Os que ainda não existem aqui são criados sozinhos.', 'O estoque liberado é publicado no primeiro local de estoque da loja.'], perm: 'ver produtos e pedidos, ver e alterar o estoque e ver os locais de estoque.' },
  woo: { passos: ['No painel do WordPress, abra WooCommerce > Configurações > Avançado.', 'Entre na aba “API REST” e clique em “Adicionar chave”.', 'Escreva “Stocka”, escolha o usuário administrador e use permissão “Leitura/Escrita”.', 'Clique em “Gerar chave de API”.', 'Copie a Consumer key (ck_…) e a Consumer secret (cs_…). Elas só aparecem agora.', 'Volte aqui, informe o endereço do site (com https) e cole as duas chaves.'], perm: 'leitura e escrita (produtos, estoque e pedidos).' },
  ml: { passos: ['Clique em “Conectar com o Mercado Livre”.', 'Entre na sua conta de vendedor e autorize o acesso.', 'Você volta para cá com a conta conectada.', 'Os anúncios são ligados pelo SKU (campo “Código do produto / SKU” do anúncio ou da variação).', 'Pedidos pagos entram na fila e o estoque liberado vira a quantidade disponível do anúncio.'], perm: 'ler anúncios e pedidos e alterar a quantidade disponível.' },
  li: { passos: ['Entre no painel da Loja Integrada.', 'Abra Configurações > Integração via API (ou “Chave de API”).', 'Gere e copie a chave de API.', 'Volte aqui e cole a chave. O endereço da loja é opcional e só serve para identificar o canal.'], perm: 'a chave de API da loja dá acesso a produtos, estoque e pedidos.' },
  api: { passos: ['Na aba Integrações, role até “API e webhook”.', 'Clique em “Copiar” ao lado da chave de acesso e configure seu sistema para enviá-la no cabeçalho Authorization: Bearer <chave>.', 'Envie novos pedidos para a URL de webhook mostrada na mesma tela.', 'Consulte o estoque pelo endpoint GET /v1/estoque.'], perm: 'a chave da empresa recebe pedidos e consulta o estoque.' },
};
// Icons (SVG paths) for the checkout feature list and the settings menu.
const ICO = {
  brilho: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 3v4M17 5h4',
  equipe: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM22 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8',
  caixa: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
  loja: 'M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6',
  grafico: 'M3 3v18h18M7 15l4-4 3 3 6-6',
  sino: 'M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0',
  planilha: 'M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9zM14 3v6h6M8 13h8M8 17h8',
  suporte: 'M3 18v-6a9 9 0 0118 0v6M21 19a2 2 0 01-2 2h-1v-6h3zM3 19a2 2 0 002 2h1v-6H3z',
  pessoa: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z',
  cadeado: 'M5 11h14v10H5zM8 11V7a4 4 0 018 0v4',
  tema: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 3v18',
  predio: 'M4 21V5a2 2 0 012-2h8a2 2 0 012 2v16M16 9h2a2 2 0 012 2v10M8 7h4M8 11h4M8 15h4M3 21h18',
  cartao: 'M3 7.5A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 16.5zM3 10h18',
  baixar: 'M12 3v12M7 10l5 5 5-5M5 21h14',
  relogio: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  entrar: 'M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3',
  chave: 'M21 2l-2 2m-7.6 7.6a5.5 5.5 0 11-7.8 7.8 5.5 5.5 0 017.8-7.8zM15.5 7.5l3 3L22 7l-3-3',
};
const FEAT_ICO = [ICO.equipe, ICO.caixa, ICO.loja, ICO.brilho, ICO.sino];
/** Plan in force and what it unlocks (the server sends it; it also enforces it). */
const recursosDe = s => {
  const p = s.plan || {};
  return { nivel: p.nivel || 'trial', ...(p.recursos || {}), lim: p.limites || {}, uso: p.uso || {} };
};
const PLANO_DE = { lojas: 'Essencial', api: 'Profissional', margem: 'Profissional', avisosEmail: 'Profissional', avisosTodos: 'Profissional', relatorios: 'Empresa', equipe: 'Profissional' };
const SEGS = [
  ['conf', 'Confeitaria e padaria', 'Bolos, pães, doces e salgados', 'CP', 'kg'],
  ['alim', 'Alimentos e bebidas', 'Conservas, molhos, bebidas', 'AB', 'kg'],
  ['cosm', 'Cosméticos e artesanato', 'Sabonetes, velas, cosméticos', 'CA', 'ml'],
  ['moda', 'Confecção e moda', 'Roupas, bolsas, acessórios', 'CM', 'm'],
  ['movel', 'Marcenaria e móveis', 'Móveis e peças sob medida', 'MM', 'un'],
  ['outro', 'Outro segmento', 'Produção de outro tipo', '···', 'un'],
];
const TABS = [['painel', 'Painel'], ['producao', 'Produção'], ['pedidos', 'Pedidos'], ['materia', 'Matéria-prima'], ['produtos', 'Produtos'], ['integracoes', 'Integrações']];
// Tabs each role sees (the server also filters the data and refuses actions outside the role).
const VISIVEL = { admin: TABS.map(t => t[0]), prod: ['painel', 'producao', 'pedidos', 'materia', 'produtos'], vend: ['painel', 'pedidos', 'produtos'] };
const ETAPAS = [['fila', 'A fazer', '#8C8D8B', 'Esperando produção'], ['producao', 'Em produção', '#E59A2B', 'Sendo produzidos agora'], ['pronto', 'Pronto', '#1E2F5E', 'Completos, aguardando envio'], ['enviado', 'Enviado', '#1E9E57', 'Últimos enviados']];
const OAUTH = { nuvem: 'Nuvemshop', shopify: 'Shopify', ml: 'Mercado Livre' };
const ROLES = [['admin', 'Administrador', 'Acesso total, incluindo plano, equipe e integrações.'], ['prod', 'Produção', 'Registra produção, mexe no estoque e vê pedidos.'], ['vend', 'Vendas', 'Cria e edita pedidos e consulta produtos e estoque liberado.']];
const segT = on => on ? { bg: 'var(--surf)', shadow: '0 1px 3px rgba(18,18,18,.12)' } : { bg: 'transparent', shadow: 'none' };
const chip = on => on ? { bg: '#1E2F5E', color: '#fff', border: '#1E2F5E' } : { bg: 'var(--surf)', color: 'var(--ink)', border: 'var(--line)' };

// ---- API (backend em /api) ----
const TOKEN_KEY = 'estoque_token';
const getToken = () => { try { return localStorage.getItem(TOKEN_KEY); } catch (e) { return null; } };
const setToken = t => { try { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); } catch (e) {} };
const NUVEM_APP = { passos: [
  'Na aba Conectar, clique em “Conectar com a Nuvemshop”.',
  'Entre na sua loja Nuvemshop (se ainda não estiver logado) e clique em Aceitar.',
  'Você volta para cá com a loja conectada. Não precisa copiar chave nenhuma.',
  'Os produtos são ligados pelo SKU: use o mesmo SKU aqui e na loja.',
  'Também dá para instalar pela Loja de Aplicativos da Nuvemshop: depois de aceitar, entre ou crie sua conta aqui e a loja é ligada sozinha.',
], perm: 'ver e alterar o estoque dos produtos, ver os pedidos e o nome dos clientes.' };
const nuvemInstalar = (() => { try {
  const q = new URLSearchParams(location.search), c = q.get('nuvem-instalar');
  if (c) { sessionStorage.setItem('estoque_nuvem_instalar', c); history.replaceState(null, '', location.pathname); return c; }
  return sessionStorage.getItem('estoque_nuvem_instalar');
} catch (e) { return null; } })();
// Links from the home page: /?criar=1 opens sign-up, /?entrar=1 opens sign-in.
const querCriar = (() => { try { const q = new URLSearchParams(location.search); const v = q.has('criar'); if (v || q.has('entrar')) history.replaceState(null, '', location.pathname); return v; } catch (e) { return false; } })();
const conviteToken = (() => { try { return new URLSearchParams(location.search).get('convite'); } catch (e) { return null; } })();
// Link "Escolher nova senha" do e-mail de recuperação.
const recuperarToken = (() => { try { const t = new URLSearchParams(location.search).get('recuperar'); if (t) history.replaceState(null, '', location.pathname); return t; } catch (e) { return null; } })();
const querEsqueci = (() => { try { const v = new URLSearchParams(location.search).has('esqueci'); if (v) history.replaceState(null, '', location.pathname); return v; } catch (e) { return false; } })();
const LOGIN0 = { email: '', senha: '', senha2: '', nome: '', empresa: '', codigo: '', telefone: '', aceitouTermos: false };
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
/** Password meter (same rules as the server: 8+ characters, letters and numbers). */
const forcaSenha = senha => {
  if (!senha) return null;
  const base = senha.length >= 8 && /[a-zA-Z]/.test(senha) && /\d/.test(senha);
  let p = 0;
  if (senha.length >= 8) p++;
  if (/[a-zA-Z]/.test(senha) && /\d/.test(senha)) p++;
  if (senha.length >= 12) p++;
  if (/[^a-zA-Z0-9]/.test(senha) || (/[a-z]/.test(senha) && /[A-Z]/.test(senha))) p++;
  if (!base) p = Math.min(p, 1);
  return { pct: Math.max(12, p / 4 * 100) + '%', cor: ['#E5484D', '#E5484D', '#E59A2B', '#1E9E57', '#1E9E57'][p], txt: !base ? '8+ caracteres, com letras e números' : ['Fraca', 'Fraca', 'Razoável', 'Boa', 'Forte'][p] };
};
async function apiFetch(method, path, body) {
  const headers = {}; const t = getToken();
  if (t) headers.Authorization = 'Bearer ' + t;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  let res;
  try { res = await fetch('/api' + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined }); }
  catch (e) { throw { status: 0, erro: 'Sem conexão com o servidor', detalhe: 'Verifique a conexão e tente de novo.' }; }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw { status: res.status, erro: data.erro || 'Algo deu errado', detalhe: data.detalhe || '' };
  return data;
}

/** Soma dias a uma data ISO (AAAA-MM-DD) sem depender do fuso. */
const isoSoma = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

export default class App extends Component {
  render() {
    return <AppView v={this.renderVals()} />;
  }

  state = {
    tab: 'painel',
    chartDias: 12, chartDados: null,
    // Dados do domínio: vêm do servidor (GET /api/estado) e são substituídos a cada ação.
    materials: [], products: [], orders: [], prodLog: [], movs: [],
    daily: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    stats: { produced: 0, released: 0 },
    vendas: 0, nextLote: 1,
    filter: 'fila', filaFilter: 'todos',
    saleQtd: {}, entQtd: {},
    modal: null,
    pf: null, df: null, of: null, mf: null,
    toasts: [], tid: 0,
    notifOpen: false, profileOpen: false, sideOpen: (() => { try { const v = localStorage.getItem('estoque_sidebar'); return v ? v === '1' : window.innerWidth >= 1100; } catch (e) { return true; } })(), read: [], loggedOut: !getToken() || !!conviteToken || !!recuperarToken,
    profile: { nome: '', email: '', cargo: '', telefone: '', papel: 'admin' },
    settings: { empresa: 'Stocka', prazoPadrao: 5, destino: 'perguntar', margemMin: 30, alerts: { comprar: true, atraso: true, pronto: true, interno: true, margem: true } },
    cfg: null, prf: null, ct: null, login: { ...LOGIN0 }, loginMode: conviteToken ? 'convite' : recuperarToken || querEsqueci ? 'esqueci' : ((nuvemInstalar || querCriar) && !getToken() ? 'criar' : 'entrar'), convite: null, nuvemPendente: !!nuvemInstalar,
    authStep: recuperarToken ? 'nova' : 'email', authDev: null, authBusy: false, authSeg: null, cadastroToken: null, recToken: recuperarToken, recEmail: '', verSenha: false,
    bannerHidden: null, team: [], inv: { email: '', role: 'prod' }, theme: 'auto', pg: {}, onb: null, tour: null, tourRect: null, integ: { canais: {}, logs: [], apiKey: '', webhookId: '', recebidos: 0 }, sku: {}, cf: null, plan: { status: 'trial', id: null, ciclo: 'mensal', nivel: 'trial', recursos: {}, limites: {}, uso: null }, trialEnd: null, trial: null, plansOpen: false, ciclo: 'anual', co: null,
    papel: 'admin', visao: { materiais: true, custos: true, producao: true, vendas: true, equipe: true, integ: true }, notificacoes: [],
    pedView: 'quadro', dragId: null, dragOver: null, tick: 0,
  };

  // ---- Servidor ----
  applyEstado(e) {
    if (!e) return;
    const { agora, hoje, nextPedido, ...rest } = e;
    // Server clock offset, so the trial countdown is right even if the device clock is not.
    if (agora) this._offset = Date.parse(agora) - Date.now();
    const lista = e.notificacoes || [];
    if (this._vistas) {
      const lidas = new Set(e.read || []);
      lista.filter(n => n.key.startsWith('ev-') && !this._vistas.has(n.key) && !lidas.has(n.key)).slice(0, 3).forEach(n => this.avisarNavegador(n));
    }
    this._vistas = new Set(lista.map(n => n.key));
    this.setState({ ...rest, hoje, loggedOut: false });
    const g = this.state.chartDados;
    if (g) this.chartCarregar(g.fim === g.hoje ? hoje : g.fim, this.state.chartDias);
  }
  agora() { return Date.now() + (this._offset || 0); }
  /** New event from the server (order from the store, payment...): system notification when allowed. */
  avisarNavegador(n) {
    let mostrou = false;
    try {
      if ('Notification' in window && Notification.permission === 'granted' && document.hidden) {
        const x = new Notification(n.title, { body: n.desc, tag: n.key });
        x.onclick = () => { try { window.focus(); } catch (e) {} this.setState(st => ({ tab: n.tab || st.tab })); x.close(); };
        mostrou = true;
      }
    } catch (e) {}
    if (!mostrou && !document.hidden) this.pushToast(n.tone === 'red' ? 'err' : 'info', n.title, n.desc);
  }
  ativarNotif = () => {
    try {
      Notification.requestPermission().then(p => {
        this.setState({ tick: Date.now() });
        if (p === 'granted') this.pushToast('ok', 'Avisos ativados', 'Você recebe novos pedidos e problemas das lojas mesmo com o sistema em segundo plano.');
        else this.pushToast('info', 'Avisos não ativados', 'Você pode ativar depois nas permissões do navegador.');
      });
    } catch (e) { this.pushToast('err', 'Este navegador não permite avisos', ''); }
  };
  /** Calls the API, applies the returned state and shows the server's messages. */
  async call(method, path, body, after, opts = {}) {
    if (!opts.free) { if (this._busy) return null; this._busy = true; }
    try {
      const r = await apiFetch(method, path, body);
      if (r.token && getToken()) setToken(r.token);
      if (r.estado) this.applyEstado(r.estado);
      (r.avisos || []).forEach(a => this.pushToast(a.tipo, a.titulo, a.detalhe));
      if (after) after(r);
      return r;
    } catch (err) {
      if (err.status === 401 && getToken()) { setToken(null); location.replace('/entrar'); this.setState({ loggedOut: true, modal: null }); }
      if (err.status === 402) this.setState({ plansOpen: true, modal: null });
      if (!opts.silent) this.pushToast('err', err.erro, err.detalhe);
      return null;
    } finally {
      if (!opts.free) this._busy = false;
    }
  }
  /** Saves a field shortly after the user stops typing. */
  debounced(key, fn, ms = 600) {
    this._deb = this._deb || {};
    clearTimeout(this._deb[key]);
    this._deb[key] = setTimeout(fn, ms);
  }

  ship(o) { this.call('POST', `/pedidos/${o.id}/envio`); }
  openProduto(p) {
    const receita = {};
    if (p) Object.keys(p.receita).forEach(k => { receita[k] = String(p.receita[k]); });
    this.setState({ modal: 'produto', prf: { id: p ? p.id : null, nome: p ? p.nome : '', preco: p ? String(p.preco) : '', interno: p ? String(p.interno) : '0', liberado: p ? String(p.saldoLiberado ?? p.liberado) : '0', receita } });
  }
  saveProduto = () => {
    const { prf } = this.state;
    const body = { nome: prf.nome, preco: prf.preco, receita: prf.receita };
    if (prf.id) Object.assign(body, { interno: prf.interno, liberado: prf.liberado });
    this.call(prf.id ? 'PUT' : 'POST', prf.id ? `/produtos/${prf.id}` : '/produtos', body, () => this.setState({ modal: null, prf: null }));
  };
  deleteProduto = () => { this.call('DELETE', `/produtos/${this.state.prf.id}`, undefined, () => this.setState({ modal: null, prf: null })); };
  openEditPedido(o) { this.setState({ modal: 'pedido', of: { id: o.id, cliente: o.cliente, prod: o.prod, qtd: String(o.qtd), prazo: o.prazo, atend: o.atend } }); }
  cancelOrder = () => { this.call('DELETE', `/pedidos/${this.state.of.id}`, undefined, () => this.setState({ modal: null, of: null })); };
  vincularNuvem = () => {
    let codigo = null; try { codigo = sessionStorage.getItem('estoque_nuvem_instalar'); sessionStorage.removeItem('estoque_nuvem_instalar'); } catch (e) {}
    this.setState({ nuvemPendente: false });
    if (!codigo) return;
    this.call('POST', '/integracoes/nuvem/vincular', { codigo }, () => this.setState({ tab: 'integracoes', tour: null }));
  };
  startCheckout(p) {
    if (this.state.profile.papel !== 'admin') return this.pushToast('info', 'Só o administrador muda o plano', 'Peça a quem administra a conta.');
    clearInterval(this._ckPoll);
    this.setState(s => ({ co: { planId: p.id, ciclo: s.ciclo, metodo: 'cartao', enviando: false, fase: 'form', cob: null, f: { nome: s.profile.nome || '', email: s.profile.email || '', cpfCnpj: s.settings.documento || '', celular: s.profile.telefone || '' } } }));
  }
  confirmCheckout = () => {
    const co = this.state.co; if (!co || co.enviando) return;
    const f = co.f, doc = f.cpfCnpj.replace(/\D/g, ''), cel = f.celular.replace(/\D/g, '');
    if (!EMAIL_RE.test(f.email.trim())) return this.pushToast('err', 'E-mail inválido', 'O recibo é enviado para ele.');
    if (!f.nome.trim()) return this.pushToast('err', 'Informe o nome de quem paga', '');
    if (doc && doc.length !== 11 && doc.length !== 14) return this.pushToast('err', 'CPF ou CNPJ inválido', 'Digite os 11 números do CPF ou os 14 do CNPJ.');
    if (cel && (cel.length < 10 || cel.length > 13)) return this.pushToast('err', 'Celular inválido', 'Use DDD + número.');
    const naTela = co.metodo === 'cartao' && !!this.state.plan.chaveCartao;
    if (naTela && (!doc || !cel)) return this.pushToast('err', 'Faltam dados', 'No cartão, o banco exige CPF ou CNPJ e celular.');
    if (naTela && !(this._card && this._card.obj && this._card.obj.canTokenize)) return this.pushToast('err', 'Confira o cartão', 'Preencha número, validade e código de segurança.');
    this.setState(x => ({ co: { ...x.co, enviando: true } }));
    const parar = () => this.setState(x => (x.co ? { co: { ...x.co, enviando: false } } : {}));
    // Card data never touches this app: AbacatePay's frame turns it into a one-use token (60 s).
    const enviar = token => this.call('POST', '/plano/checkout', { planId: co.planId, ciclo: co.ciclo, metodo: co.metodo, nome: f.nome, email: f.email.trim(), cpfCnpj: doc, celular: cel, token }, r => {
      if (r.url) { location.href = r.url; return; }
      if (r.cobranca) {
        this.setState(x => ({ co: { ...x.co, enviando: false, fase: r.cobranca.status === 'paga' ? 'sucesso' : 'aguardando', cob: r.cobranca } }));
        if (r.cobranca.status !== 'paga') this.iniciarPollCob(r.cobranca.id);
      }
    }).then(r => { if (!r) parar(); });
    if (!naTela) return enviar();
    this._card.obj.tokenize({ name: f.nome.trim(), email: f.email.trim(), taxId: doc, cellphone: cel })
      .then(t => enviar(t.token))
      .catch(e => { parar(); this.pushToast('err', e && e.code === 'THREE_DS_FAILED' ? 'O banco não confirmou a compra' : 'Cartão não aceito', (e && e.message) || 'Tente de novo ou use outro cartão.'); });
  };

  /** Mounts AbacatePay's card fields when the checkout shows them, and removes them when it does not. */
  componentDidUpdate() { this.montarCartao(); }
  montarCartao() {
    const el = document.getElementById('ck-cartao'), atual = this._card;
    const valor = el ? Number(el.getAttribute('data-valor')) : 0;
    if (atual && atual.el === el && atual.valor === valor) return;
    if (atual) { this._card = null; if (atual.obj) atual.obj.destroy(); atual.host.remove(); }
    if (!el || !valor) return;
    const novo = this._card = { el, valor, host: el.appendChild(document.createElement('div')), obj: null };
    const sdk = window.AbacatePay ? Promise.resolve() : new Promise((ok, erro) => { const s = document.createElement('script'); s.src = 'https://abacatepay.com/abacatepay.js'; s.onload = ok; s.onerror = () => { s.remove(); erro(new Error('Verifique sua conexão ou bloqueadores de anúncio.')); }; document.head.appendChild(s); });
    sdk.then(() => {
      if (this._card !== novo) return;
      novo.obj = window.AbacatePay.create({ publicKey: this.state.plan.chaveCartao, amount: valor, locale: 'pt', icons: true, theme: { styles: { input: { color: getComputedStyle(el).color, fontSize: '16px' } } } });
      return novo.obj.mount(novo.host);
    }).catch(e => this.pushToast('err', 'Os campos do cartão não carregaram', (e && e.message) || ''));
  }
  saveConfig = () => {
    const c = this.state.cfg;
    this.call('PUT', '/empresa/config', { empresa: c.empresa, prazoPadrao: c.prazoPadrao, margemMin: c.margemMin, destino: c.destino, alerts: c.alerts }, () => this.setState({ modal: null, cfg: null }));
  };
  markRead(keys) {
    if (!keys.length) return;
    this.setState(x => ({ read: [...new Set([...x.read, ...keys])] }));
    this.call('POST', '/notificacoes/lidas', { chaves: keys }, null, { free: true, silent: true });
  }

  notifications(s) { return s.notificacoes || []; }

  componentWillUnmount() { (this._timers || []).forEach(clearTimeout); clearInterval(this._poll); clearInterval(this._sync); clearInterval(this._tick); clearInterval(this._ckPoll); }
  measureTour() {
    const i = this.state.tour; let rect = null;
    if (i !== null && this.tourList()[i].target) {
      const el = document.querySelector('[data-tour="' + this.tourList()[i].target + '"]');
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          if (this._scrolled !== i && (r.top < 90 || r.bottom > window.innerHeight - 20)) { this._scrolled = i; window.scrollTo({ top: Math.max(0, r.top + window.scrollY - 140), behavior: 'smooth' }); }
          rect = { l: Math.round(r.left), t: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };
        }
      }
    }
    const o = this.state.tourRect;
    if ((!rect && !o) || (rect && o && rect.l === o.l && rect.t === o.t && rect.w === o.w && rect.h === o.h)) return;
    this.setState({ tourRect: rect });
  }
  applyTheme(th) { try { document.documentElement.setAttribute('data-theme', th); } catch (e) {} }
  toggleTheme = () => this.setTema(this.temaReal(this.state.theme) === 'dark' ? 'light' : 'dark');
  /** Busca a produção por dia de uma janela que termina em `fim`. */
  chartCarregar(fim, dias) {
    const vez = this._chartVez = (this._chartVez || 0) + 1;
    apiFetch('GET', `/producao/diaria?fim=${fim}&dias=${dias}`).then(d => { if (vez === this._chartVez) this.setState({ chartDados: d, chartDias: dias }); }).catch(() => {});
  }
  chartNavegar(delta) {
    const s = this.state, n = s.chartDias || 12;
    if (!s.hoje) return;
    const atual = s.chartDados ? s.chartDados : { fim: s.hoje, podeVoltar: (recursosDe(s).historicoDias ?? Infinity) > 12 };
    if (delta < 0 && !atual.podeVoltar) return;
    if (delta > 0 && atual.fim >= s.hoje) return;
    const fim = isoSoma(atual.fim, delta * n);
    this.chartCarregar(fim > s.hoje ? s.hoje : fim, n);
  }
  chartPeriodo(n) {
    const s = this.state;
    this.chartCarregar(s.chartDados ? s.chartDados.fim : s.hoje, n);
  }
  componentDidMount() { this._poll = setInterval(() => this.measureTour(), 150); try { const th = localStorage.getItem('estoque_theme'); if (th === 'dark' || th === 'light' || th === 'auto') { this.setState({ theme: th }); this.applyTheme(this.temaReal(th)); } } catch (e) {}
    try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (this.state.theme === 'auto') this.applyTheme(this.temaReal('auto')); }); } catch (e) {}
    if (recuperarToken) apiFetch('POST', '/auth/recuperar/conferir', { token: recuperarToken }).then(r => this.setState({ recEmail: r.email })).catch(err => { this.setState({ authStep: 'email', recToken: null }); this.pushToast('err', err.erro, err.detalhe); }); try { if (!localStorage.getItem('estoque_tour_v1')) this.setState({ tour: 0, tab: 'painel' }); } catch (e) {}
    if (conviteToken) apiFetch('GET', `/convites/${encodeURIComponent(conviteToken)}`).then(c => this.setState(x => ({ convite: c, login: { ...x.login, email: c.email } }))).catch(err => { this.setState({ loginMode: 'entrar' }); this.pushToast('err', err.erro, err.detalhe); });
    else if (getToken() && !recuperarToken) { this.call('GET', '/estado', undefined, null, { free: true }); if (nuvemInstalar) this.vincularNuvem(); }
    try {
      const seg = sessionStorage.getItem('estoque_novo');
      if (seg && getToken()) {
        sessionStorage.removeItem('estoque_novo');
        this.setState({ tour: null, onb: { step: 'conn', seg, sel: [], queue: [], semSeg: true }, tab: 'painel' });
        this.pushToast('ok', 'Conta criada · teste grátis de 7 dias iniciado', 'No teste: 1 usuário, até 10 matérias-primas e 5 produtos.');
      }
    } catch (e) {}
    // Volta da página de autorização da loja (Nuvemshop, Shopify, Mercado Livre) ou do pagamento.
    try {
      const q = new URLSearchParams(location.search);
      const plat = q.get('nuvem') ? 'nuvem' : q.get('plat'), res = q.get('nuvem') || q.get('loja'), pag = q.get('pagamento');
      if (res || pag) history.replaceState(null, '', location.pathname);
      if (res) {
        const nome = (PLATS.find(p => p[0] === plat) || [0, 'Loja'])[1];
        this.setState({ tab: 'integracoes', tour: null });
        if (res === 'ok') this.pushToast('ok', `${nome} conectada`, 'Os produtos foram importados, pedidos pagos entram na fila e o estoque liberado é publicado na loja.');
        else this.pushToast('err', `Não foi possível conectar ${nome}`, q.get('msg') || '');
      }
      if (pag === 'ok') {
        this.pushToast('ok', 'Pagamento enviado', 'Assim que a AbacatePay confirmar, o plano é ativado. Costuma levar poucos segundos.');
        // Checks a few times until the payment confirmation arrives.
        let n = 0; const t = setInterval(() => { if (++n > 12 || this.state.plan.status === 'active') return clearInterval(t); this.call('GET', '/estado', undefined, null, { free: true, silent: true }); }, 5000);
      } else if (pag === 'cancelado') this.pushToast('info', 'Pagamento não concluído', 'Você pode tentar de novo quando quiser.');
    } catch (e) {}
    // Mantém os dados em dia (pedidos vindos da loja, ações de outras pessoas da equipe, notificações).
    this._sync = setInterval(() => { const s = this.state; if (!s.loggedOut && getToken() && !s.modal) this.call('GET', '/estado', undefined, null, { free: true, silent: true }); }, 20000);
    // The trial clock counts down on screen.
    this._tick = setInterval(() => this.setState({ tick: Date.now() }), 60000);
  }
  pag(key, list, size, noun) {
    const pages = Math.max(1, Math.ceil(list.length / size));
    const cur = Math.min(Math.max(1, this.state.pg[key] || 1), pages);
    const go = k => () => this.setState(x => ({ pg: { ...x.pg, [key]: k } }));
    const from = list.length ? (cur - 1) * size + 1 : 0, to = Math.min(list.length, cur * size);
    return { items: list.slice((cur - 1) * size, cur * size), pg: { show: pages > 1, label: `${from}–${to} de ${list.length} ${noun}`, prev: go(cur - 1), next: go(cur + 1), prevOff: cur === 1, nextOff: cur === pages, prevOp: cur === 1 ? 0.4 : 1, nextOp: cur === pages ? 0.4 : 1, pages: Array.from({ length: pages }, (_, i) => ({ n: i + 1, bg: i + 1 === cur ? '#1E2F5E' : 'var(--surf)', color: i + 1 === cur ? '#fff' : 'var(--ink)', onClick: go(i + 1) })) } };
  }
  teamVals(s) {
    const lim = this.seatLimit(s), used = s.team.length + 1;
    const full = lim !== Infinity && used >= lim;
    const roleName = id => ROLES.find(r => r[0] === id)[1];
    const members = [{ ini: (s.profile.nome || '?')[0].toUpperCase(), foto: s.profile.foto || '', semFoto: !s.profile.foto, titulo: s.profile.nome, sub: s.profile.email + ' · Administrador', chip: 'Você', chipBg: 'var(--brBg)', chipColor: 'var(--brFg)', canManage: false, pending: false }].concat(s.team.map(m => ({
      ini: (m.nome || m.email)[0].toUpperCase(), foto: m.foto || '', semFoto: !m.foto, titulo: m.nome || m.email, sub: (m.nome ? m.email + ' · ' : '') + roleName(m.role),
      chip: m.status === 'accepted' ? 'Convite aceito' : 'Convite enviado', chipBg: m.status === 'accepted' ? 'var(--grBg)' : 'var(--soft)', chipColor: m.status === 'accepted' ? 'var(--grFg)' : 'var(--ink2)',
      canManage: s.profile.papel === 'admin', pending: m.status === 'sent' && !!m.token, role: m.role,
      roleOpts: ROLES.map(r => ({ v: r[0], label: r[1], sel: r[0] === m.role })),
      onRole: e => this.call('PUT', `/equipe/${m.id}/funcao`, { role: e.target.value }),
      // The invite is e-mailed; the link can also be copied and sent by hand.
      onAccept: () => this.copy(`${location.origin}/app?convite=${m.token}`, 'Link do convite'),
      onRemove: () => this.call('DELETE', `/equipe/${m.id}`),
    })));
    const appLink = typeof location !== 'undefined' ? location.origin + '/' : '';
    return {
      openEquipe: () => this.setState({ modal: 'equipe', profileOpen: false, notifOpen: false }),
      mEquipe: s.modal === 'equipe',
      seatsShort: lim === Infinity ? `${used} usuários` : `${used}/${lim}`,
      teamLink: appLink,
      copyTeamLink: () => this.copy(appLink, 'Link'),
      roleInfo: ROLES.map(r => ({ nome: r[1], desc: r[2] })),
      roleTabs: ROLES.map(r => ({ label: r[1], onClick: () => this.setState(x => ({ inv: { ...x.inv, role: r[0] } })), ...segT(s.inv.role === r[0]) })),
      inv: s.inv, setInvEmail: e => { const v = e.target.value; this.setState(x => ({ inv: { ...x.inv, email: v } })); },
      sendInvite: () => { if (full) { this.pushToast('err', 'Limite de usuários atingido', 'Mude de plano para convidar mais pessoas.'); return; } this.sendInvite(); },
      members,
      seats: { label: lim === Infinity ? `${used} usuários` : `${used}/${lim} vagas usadas`, sub: lim === Infinity ? 'Seu plano não tem limite de usuários.' : full ? 'Todas as vagas estão ocupadas. Mude de plano para convidar mais pessoas.' : `Você ainda pode convidar ${lim - used} pessoa${lim - used > 1 ? 's' : ''}.`, pct: lim === Infinity ? '12%' : Math.min(100, used / lim * 100) + '%', bar: full ? '#E5484D' : '#1E2F5E' },
      manageSeats: () => this.setState({ modal: null, plansOpen: true }),
    };
  }
  onbVals(s) {
    const o = s.onb; const show = !!o && (o.step === 'seg' || o.step === 'conn') && !s.loggedOut;
    const card = (nome, sub, ini, on) => ({ nome, sub, ini, bw: on ? 2 : 1, pad: on ? 15 : 16, border: on ? '#1E2F5E' : 'var(--line)', color: on ? '#1E2F5E' : 'var(--ink)', tileBg: on ? 'var(--brBg)' : 'var(--soft)', tileColor: on ? 'var(--brFg)' : 'var(--ink2)', checkOp: on ? 1 : 0 });
    const finish = () => { this.setState({ onb: null }); this.tourGo(0); };
    const r = { showOnb: show, onbSeg: show && o.step === 'seg', onbConn: show && o.step === 'conn' };
    if (!show) return { ...r, onb: { num: 1, passo: '', title: '', sub: '', skip: '', next: '' }, obSegCards: [], obConnCards: [], onbSkip: () => {}, onbNext: () => {}, onbBack: () => {} };
    const nSel = o.sel.length;
    Object.assign(r, {
      onb: o.step === 'seg'
        ? { num: 1, passo: 'Passo 1 de 2', title: 'Qual é o segmento da sua loja?', sub: 'Escolha o que mais se parece com o seu negócio. Usamos isso para sugerir a unidade de medida padrão dos itens de matéria-prima.', skip: 'Pular', next: 'Continuar' }
        : { num: 2, passo: o.semSeg ? 'Último passo' : 'Passo 2 de 2', title: 'Onde você vende?', sub: 'Marque os canais que quer conectar agora. Os pedidos do site entram sozinhos na fila de produção. Você também pode conectar depois, na aba Integrações.', skip: 'Conectar depois', next: nSel ? `Conectar ${nSel} canal${nSel > 1 ? 'is' : ''}` : 'Continuar sem conectar' },
      obSegCards: SEGS.map(g => ({ ...card(g[1], g[2], g[3], o.seg === g[0]), onClick: () => this.setState(x => ({ onb: { ...x.onb, seg: g[0] } })) })),
      obConnCards: PLATS.map(p => ({ ...card(p[1], p[2], p[3], o.sel.includes(p[0])), onClick: () => this.setState(x => ({ onb: { ...x.onb, sel: x.onb.sel.includes(p[0]) ? x.onb.sel.filter(k => k !== p[0]) : [...x.onb.sel, p[0]] } })) })),
      onbBack: () => this.setState(x => ({ onb: { ...x.onb, step: 'seg', semSeg: false } })),
      onbSkip: () => o.step === 'seg' ? this.setState(x => ({ onb: { ...x.onb, step: 'conn' } })) : finish(),
      onbNext: () => {
        if (o.step === 'seg') { if (!o.seg) return this.pushToast('err', 'Escolha um segmento', 'Ou use "Pular".'); this.call('PUT', '/empresa/config', { segmento: o.seg, silencioso: true }, null, { free: true }); return this.setState(x => ({ onb: { ...x.onb, step: 'conn' }, settings: { ...x.settings, segmento: x.onb.seg } })); }
        if (!o.sel.length) return finish();
        this.setState(x => ({ onb: { ...x.onb, step: 'queue', queue: x.onb.sel } }));
        setTimeout(() => this.openInteg(o.sel[0]), 0);
      },
    });
    return r;
  }
  tourList() {
    const papel = this.state.profile.papel;
    if (this._tourPapel === papel && this._tourCache) return this._tourCache;
    const ok = VISIVEL[papel] || VISIVEL.admin;
    this._tourPapel = papel;
    return (this._tourCache = TOUR.filter(st => ok.includes(st.tab) && !(st.target && st.target.startsWith('side-') && !ok.includes(st.target.slice(5)))));
  }
  tourGeom(s) {
    const rect = s.tour !== null && !s.loggedOut ? s.tourRect : null;
    const W = typeof window !== 'undefined' ? window.innerWidth : 1280, H = typeof window !== 'undefined' ? window.innerHeight : 800;
    const cw = 380, ch = 270, m = 20;
    const cands = [{ left: 'auto', right: m + 'px', top: 'auto', bottom: m + 'px', x: W - cw - m, y: H - ch - m }, { left: '88px', right: 'auto', top: 'auto', bottom: m + 'px', x: 88, y: H - ch - m }, { left: 'auto', right: m + 'px', top: '80px', bottom: 'auto', x: W - cw - m, y: 80 }, { left: '88px', right: 'auto', top: '80px', bottom: 'auto', x: 88, y: 80 }];
    let pos = cands[0];
    if (rect) { const p = 12; pos = cands.find(c => c.x + cw < rect.l - p || c.x > rect.l + rect.w + p || c.y + ch < rect.t - p || c.y > rect.t + rect.h + p) || cands[0]; }
    const out = { tourPos: { left: pos.left, right: pos.right, top: pos.top, bottom: pos.bottom }, tourRingOn: !!rect };
    if (rect) {
      const pad = 6, below = rect.t + rect.h + pad + 52 < H;
      out.ring = { l: rect.l - pad, t: rect.t - pad, w: rect.w + pad * 2, h: rect.h + pad * 2, hint: this.tourList()[s.tour].hint || '', arrow: below ? '↑' : '↓', bl: Math.max(8, Math.min(W - 190, rect.l)), bt: below ? rect.t + rect.h + pad + 10 : Math.max(8, rect.t - pad - 40) };
    } else out.ring = { l: 0, t: 0, w: 0, h: 0, hint: '', arrow: '', bl: 0, bt: 0 };
    return out;
  }
  tourGo(i) {
    const st = this.tourList()[i];
    this.setState(x => ({ tour: i, tab: st.tab || x.tab, modal: null, profileOpen: false, notifOpen: false }));
    if (st.open) setTimeout(() => this.openStepModal(st), 0);
  }
  openStepModal(st) {
    const s = this.state;
    if (st.open === 'material') this.setState({ modal: 'material', mf: { nome: '', un: 'kg', custo: '', qtd: '', min: '' } });
    else if (st.open === 'produto') this.openProduto(s.products[0]);
    else if (st.open === 'pedido') this.openPedido();
    else if (st.open === 'prod') this.openProd();
    else if (st.open === 'destino') { const p = s.products.find(x => x.interno > 0) || s.products[0]; if (!p) return; this.setState({ modal: 'destino', df: { prod: p.id, qtd: String(p.interno || 1), lote: null, produced: 0 } }); }
    else if (st.open === 'integ') this.setState({ modal: 'integ', cf: { id: 'woo', url: '', token: '', secret: '', testing: false, tab: st.cfTab || 'form' } });
  }
  finishTour = () => { try { localStorage.setItem('estoque_tour_v1', '1'); } catch (e) {} this.setState({ tour: null, modal: null }); };
  toggleSide = () => this.setState(x => { try { localStorage.setItem('estoque_sidebar', x.sideOpen ? '0' : '1'); } catch (e) {} return { sideOpen: !x.sideOpen }; });
  startTour = () => this.setState({ tour: 0, tab: 'painel', profileOpen: false });
  seatLimit(s) { const u = (s.plan.limites || {}).usuarios; return u === null ? Infinity : u || 1; }
  sendInvite = () => {
    const s = this.state, email = s.inv.email.trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return this.pushToast('err', 'E-mail inválido', 'Confira o endereço e tente de novo.');
    if (email === s.profile.email.toLowerCase() || s.team.some(m => m.email.toLowerCase() === email)) return this.pushToast('err', 'Essa pessoa já está na equipe', email);
    this.call('POST', '/equipe/convites', { email, role: s.inv.role }, () => this.setState(x => ({ inv: { ...x.inv, email: '' } })));
  };
  ilog(titulo, desc) { return { hora: now(), titulo, desc }; }
  travaInteg(s, id) {
    const R = recursosDe(s), c = s.integ.canais[id];
    if (c) return '';
    if (id === 'api') return R.api ? '' : 'api';
    const usadas = Object.keys(s.integ.canais).filter(k => k !== 'api').length;
    return R.lim.lojas === null || R.lim.lojas === undefined || usadas < R.lim.lojas ? '' : 'lojas';
  }
  openInteg(id) {
    const trava = this.travaInteg(this.state, id);
    if (trava) {
      const R = recursosDe(this.state);
      this.pushToast('info', trava === 'api' ? 'API própria no plano Profissional' : R.lim.lojas ? `Seu plano permite ${R.lim.lojas} ${R.lim.lojas === 1 ? 'loja' : 'lojas'}` : 'Lojas conectadas a partir do plano Essencial', 'Escolha um plano para liberar.', { label: 'Ver planos', onClick: () => this.setState({ plansOpen: true }) });
      return this.setState({ modal: null, plansOpen: true });
    }
    const p = PLATS.find(x => x[0] === id); const c = this.state.integ.canais[id];
    this.setState({ modal: 'integ', cf: { id, url: c ? c.url : '', token: '', secret: '', testing: false, tab: 'form' } });
  }
  connectInteg = () => {
    const cf = this.state.cf; if (cf.testing) return;
    this.setState(x => ({ cf: { ...x.cf, testing: true } }));
    this.call('PUT', `/integracoes/${cf.id}`, { url: cf.url, token: cf.token, ck: cf.token, cs: cf.secret, chave: cf.token }).then(() => this.setState(x => (x.cf ? { cf: { ...x.cf, testing: false, token: '', secret: '' } } : {})));
  };
  disconnectInteg = () => { this.call('DELETE', `/integracoes/${this.state.cf.id}`, undefined, () => this.setState({ modal: null, cf: null })); };
  syncNow = async () => {
    const result = await this.call('POST', '/integracoes/sincronizar');
    if (!result?.sincronizacao) return;
    const { emAndamento, pendentes, falhas } = result.sincronizacao;
    if (emAndamento) this.pushToast('info', 'Já existe uma sincronização em andamento', 'Aguarde a atualização da lista de pendências.');
    else if (pendentes || falhas) this.pushToast('info', 'A sincronização ainda tem pendências', 'Confira os pedidos e os registros de integração.');
    else this.pushToast('ok', 'Sincronização concluída', '');
  };
  linkPendingSku = (loja, sku, produto) => this.call('POST', '/integracoes/vincular-sku', { loja, sku, produto }, () => this.pushToast('ok', 'SKU vinculado', ''));
  simulateOrder = () => { this.call('POST', '/integracoes/simular-pedido'); };
  copy(txt, what) { try { navigator.clipboard.writeText(txt); } catch (e) {} this.pushToast('info', `${what} copiado`, ''); }
  integVals(s) {
    const ids = Object.keys(s.integ.canais);
    const anySync = ids.some(k => s.integ.canais[k].sinc);
    const pendingStores = ids.flatMap(id => {
      const channel = s.integ.canais[id];
      if (!channel.pedidos || channel.pausada || !channel.pendencias?.total) return [];
      return [{ id, nome: PLATS.find(p => p[0] === id)?.[1] || id, ...channel.pendencias }];
    });
    const key = s.integ.apiKey;
    const hookUrl = (typeof location !== 'undefined' ? location.origin : '') + '/v1/hooks/' + s.integ.webhookId;
    const r = {
      integCount: ids.length, integPedidos: s.integ.recebidos,
      integPublicado: anySync ? s.products.reduce((a, p) => a + p.liberado, 0) : 0,
      plats: PLATS.map(p => { const c = s.integ.canais[p[0]]; const trava = this.travaInteg(s, p[0]); const pausada = c && c.pausada; return { nome: p[1], ini: p[3], sub: c ? (pausada ? 'Pausado · fora do plano' : c.erro ? 'Conectado · com erro' : 'Conectado') : trava ? `Disponível no plano ${PLANO_DE[trava]}` : p[2], subColor: c ? (pausada || c.erro ? 'var(--redFg)' : '#1E9E57') : 'var(--ink3)', tileBg: c ? '#1E2F5E' : 'var(--soft)', tileColor: c ? '#fff' : 'var(--ink2)', btn: c ? 'Gerenciar' : trava ? 'Ver planos' : 'Conectar', btnBg: c ? 'var(--soft)' : trava ? 'var(--soft)' : '#1E2F5E', btnColor: c ? 'var(--ink)' : trava ? 'var(--ink)' : '#fff', onClick: () => this.openInteg(p[0]) }; }),
      skuRows: s.products.map(p => { const sku = (s.sku[p.id] || '').trim(); const dup = sku && s.products.some(q => q.id !== p.id && (s.sku[q.id] || '').trim().toLowerCase() === sku.toLowerCase());
        const st = !sku ? ['Sem SKU', 'var(--orBg)', 'var(--orFg)'] : dup ? ['SKU repetido', 'var(--redBg)', 'var(--redFg)'] : anySync ? ['Sincronizado', 'var(--brBg)', 'var(--brFg)'] : ['Sem canal', 'var(--soft)', 'var(--ink2)'];
        return { nome: p.nome, sku: s.sku[p.id] || '', pub: anySync && sku && !dup ? p.liberado + ' un' : '—', status: st[0], chipBg: st[1], chipColor: st[2], onSku: e => { const v = e.target.value; this.setState(x => ({ sku: { ...x.sku, [p.id]: v } })); this.debounced('sku-' + p.id, () => this.call('PUT', `/produtos/${p.id}/sku`, { sku: v }, null, { free: true })); } }; }),
      apiKeyMasked: key.slice(0, 8) + '••••••••••••' + key.slice(-4),
      webhookUrl: hookUrl,
      copyKey: () => this.copy(key, 'Chave'), copyHook: () => this.copy(hookUrl, 'Endereço'),
      newKey: () => this.call('POST', '/integracoes/chave'),
      integLogs: s.integ.logs.slice(0, 30), noLogs: s.integ.logs.length === 0,
      pendingStores, skuProducts: s.products, linkPendingSku: this.linkPendingSku,
      syncNow: this.syncNow, simulateOrder: this.simulateOrder, connectInteg: this.connectInteg, disconnectInteg: this.disconnectInteg,
      mInteg: s.modal === 'integ' && !!s.cf,
    };
    if (s.cf) {
      const p = PLATS.find(x => x[0] === s.cf.id); const c = s.integ.canais[s.cf.id];
      const setCf = {}; ['url', 'token', 'secret'].forEach(k => { setCf[k] = e => { const v = e.target.value; this.setState(x => ({ cf: { ...x.cf, [k]: v } })); }; });
      const tog = (k, label, sub) => ({ label, sub, track: c && c[k] ? '#1E2F5E' : 'var(--line3)', justify: c && c[k] ? 'flex-end' : 'flex-start', onClick: () => { const cur = s.integ.canais[s.cf.id]; if (cur) this.call('PATCH', `/integracoes/${s.cf.id}`, { [k]: !cur[k] }); } });
      const id = s.cf.id, g = s.integ;
      // How each platform connects: authorization page (OAuth) or keys typed here.
      const oauth = !!({ nuvem: g.nuvemOAuth, shopify: g.shopifyOAuth, ml: g.mlOAuth }[id]);
      const indisp = (id === 'shopify' && !g.shopifyOAuth) ? 'A conexão com a Shopify ainda não foi ativada neste servidor (falta configurar o aplicativo da Shopify). Fale com o suporte.'
        : (id === 'ml' && !g.mlOAuth) ? 'A conexão com o Mercado Livre ainda não foi ativada neste servidor (falta configurar o aplicativo do Mercado Livre). Fale com o suporte.'
        : (id === 'li' && !g.liDisponivel) ? 'A conexão com a Loja Integrada ainda não foi ativada neste servidor (falta a chave de aplicação). Fale com o suporte.' : '';
      const manual = !oauth && !indisp;
      const tokenLabel = { woo: 'Consumer key', li: 'Chave de API', nuvem: 'Chave de acesso (access token)', api: 'Chave de acesso (token)' }[id] || 'Chave de acesso';
      const tokenPh = { woo: 'ck_…', li: 'Cole a chave de API da loja' }[id] || 'Cole aqui a chave gerada na plataforma';
      const da = id === 'ml' ? 'do' : 'da';
      Object.assign(r, {
        cf: { ...s.cf, ini: p[3], titulo: c ? p[1] : 'Conectar ' + p[1], sub: c ? 'Canal conectado' : p[2], urlLabel: p[4], ajuda: p[5], btn: s.cf.testing ? 'Testando conexão…' : 'Testar e conectar', url: c ? c.url : s.cf.url, desde: c ? c.desde : '',
          urlPh: id === 'nuvem' ? 'Ex.: 1234567' : id === 'shopify' ? 'minhaloja.myshopify.com' : 'https://sualoja.com.br',
          tokenLabel, tokenPh, indisp,
          oauthBtn: `Conectar com ${id === 'ml' ? 'o' : 'a'} ${OAUTH[id] || p[1]}`,
          oauthHint: `Você entra na sua conta ${da} ${OAUTH[id] || p[1]}, autoriza e volta para cá já conectado. Os produtos da loja são importados sozinhos.`,
          erro: c && c.erro ? c.erro : '',
          status: !c || !c.lojaId ? '' : (id === 'nuvem' ? (c.webhook ? 'Pedidos pagos chegam na hora (aviso automático da loja).' : 'Pedidos pagos são buscados a cada 5 minutos.') : 'Pedidos pagos e produtos novos são buscados a cada 5 minutos.') + (c.ultimoSync ? ` Estoque publicado às ${c.ultimoSync}.` : '') },
        cfOAuth: !c && oauth, cfOAuthCampo: id === 'shopify', cfIndisp: !c && !!indisp,
        cfManual: manual, cfUrlOn: true, cfSecretOn: id === 'woo',
        authorizeLoja: () => this.call('POST', `/integracoes/${id}/autorizar`, { loja: s.cf.url }, res => { location.href = res.url; }),
        setCf, cfNew: !c, cfManage: !!c,
        cfGuide: !c && s.cf.tab === 'guia', cfForm: !c && s.cf.tab !== 'guia',
        cfTabs: [['form', 'Conectar'], ['guia', oauth ? 'Como funciona' : 'Como pegar a chave']].map(([id, label]) => ({ label, onClick: () => this.setState(x => ({ cf: { ...x.cf, tab: id } })), ...segT(s.cf.tab === id) })),
        goForm: () => this.setState(x => ({ cf: { ...x.cf, tab: 'form' } })),
        guideSteps: (s.cf.id === 'nuvem' && s.integ.nuvemOAuth ? NUVEM_APP : GUIDES[s.cf.id]).passos.map((t2, i) => ({ n: i + 1, t: t2 })), guidePerm: (s.cf.id === 'nuvem' && s.integ.nuvemOAuth ? NUVEM_APP : GUIDES[s.cf.id]).perm,
        cfToggles: c ? [tog('estoque', 'Publicar estoque liberado no site', 'Atualiza a quantidade disponível quando a loja sincroniza.'), tog('pedidos', 'Receber pedidos automaticamente', 'Pedidos pagos do site entram na fila com o prazo padrão de envio.')]
          .concat(id !== 'api' && c.lojaId ? [tog('produtos', 'Importar produtos novos da loja', 'Produtos com SKU que ainda não existem aqui são criados sozinhos, com o estoque da loja.')] : []) : [],
      });
    }
    return r;
  }

  planVals(s) {
    const tr = s.trial;
    const trial = s.plan.status === 'trial';
    const cancelado = !trial && !!s.plan.canceladoEm;
    const isAdmin = s.profile.papel === 'admin';
    // Real countdown: end date from the server, compared with the server clock.
    const fimMs = tr && tr.fim ? Date.parse(tr.fim) : (s.trialEnd ? Date.parse(s.trialEnd) : null);
    const msLeft = fimMs ? fimMs - this.agora() : null;
    const left = msLeft === null ? (tr ? tr.diasRestantes : 7) : Math.max(0, Math.ceil(msLeft / 864e5));
    const horas = msLeft === null ? 999 : Math.max(0, Math.ceil(msLeft / 36e5));
    const total = (tr && tr.totalDias) || 7;
    const expired = !s.loggedOut && (trial ? (msLeft !== null ? msLeft <= 0 : !!(tr && tr.vencido)) : !!(tr && tr.bloqueado));
    const cur = PLANS.find(p => p.id === s.plan.id) || PLANS[1];
    const end = fimMs ? new Date(fimMs) : (() => { const d = new Date(T0); d.setDate(d.getDate() + Math.max(0, left)); return d; })();
    const curto = left > 1 || horas > 24 ? `${left} ${left === 1 ? 'dia' : 'dias'}` : horas > 0 ? `${horas} h` : 'Encerrado';
    const ate = s.plan.ate ? new Date(s.plan.ate).toLocaleDateString('pt-BR') : '';
    const price = (p, c) => c === 'anual' ? p.mensal * 10 / 12 : p.mensal;
    const fmtP = v => v.toLocaleString('pt-BR', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
    const urgent = left <= 2;
    const modoPag = s.plan.pagamento || 'abacatepay';
    // Plan card: real status, validity and usage against the plan limits.
    const R = recursosDe(s), lim = R.lim, uso = R.uso || {};
    const vencido = !trial && !cancelado && (expired || s.plan.status !== 'active');
    const medidas = [['usuarios', 'Usuários'], ['lojas', 'Lojas conectadas'], ['materiais', 'Matéria-prima'], ['produtos', 'Produtos']];
    // The trial's tight limits are the item counts; paid plans cap people and stores.
    if (trial) medidas.splice(0, 2);
    const usos = !isAdmin || cancelado || vencido ? [] : medidas
      .filter(([k]) => lim[k] > 0 && uso[k] !== undefined).slice(0, 2)
      .map(([k, label]) => ({ label, v: `${uso[k]} de ${lim[k]}`, pct: Math.min(100, uso[k] / lim[k] * 100) + '%', cls: uso[k] >= lim[k] ? 'cheio' : '' }));
    const estado = cancelado ? { nome: 'Assinatura cancelada', chip: 'Cancelado', info: 'Recursos do plano desligados' }
      : vencido ? { nome: `Plano ${cur.nome}`, chip: 'Vencido', info: ate ? `Venceu em ${ate}` : 'Renove para continuar' }
      : trial ? { nome: 'Teste grátis', chip: left > 0 ? curto : 'Encerrado', info: left > 0 ? `Termina em ${end.toLocaleDateString('pt-BR')}` : 'Escolha um plano' }
      : { nome: `Plano ${cur.nome}`, chip: 'Ativo', info: ate ? `Válido até ${ate}` : 'Assinatura ativa' };
    const alerta = cancelado || vencido || (trial && urgent);
    const gerenciar = isAdmin && !trial && !cancelado && !vencido;
    const planCard = { ...estado, usos,
      chipCls: alerta ? 'alerta' : trial ? 'teste' : 'ok', icoCls: alerta ? 'alerta' : '',
      cta: gerenciar ? 'Gerenciar plano' : trial ? 'Assinar um plano' : cancelado ? 'Assinar de novo' : vencido ? 'Renovar plano' : 'Ver planos',
      onClick: gerenciar ? () => this.openConta('plano') : () => this.setState({ plansOpen: true, profileOpen: false, notifOpen: false }),
    };
    const r = {
      planCard, papelNome: (ROLES.find(x => x[0] === s.profile.papel) || ROLES[0])[1],
      isTrial: trial, trialExpired: expired,
      exp: trial ? { t1: 'Seu teste grátis', t2: 'terminou', msg: isAdmin ? 'Escolha um plano para continuar controlando produção e estoque.' : 'Peça a quem administra a conta para escolher um plano.' }
        : cancelado ? { t1: 'Sua assinatura', t2: 'foi cancelada', msg: isAdmin ? 'Os recursos do plano foram desligados. Assine de novo para voltar a registrar produção e pedidos; seus dados continuam guardados.' : 'Peça a quem administra a conta para assinar um plano.' }
        : { t1: 'Seu plano', t2: 'venceu', msg: isAdmin ? 'Renove para voltar a registrar produção e pedidos.' : 'Peça a quem administra a conta para renovar o plano.' },
      plansRodape: modoPag === 'simulado' ? 'Ambiente de teste: nenhum valor é cobrado e você pode simular a confirmação do pagamento.' : 'Pagamento seguro pela AbacatePay, com Pix ou cartão. Sem renovação automática.',
      trialPill: cancelado ? { label: 'Assinatura cancelada', bg: 'var(--redBg)', color: 'var(--redFg)', dot: '#E5484D', color2: 'var(--redFg)' } : trial ? { label: left > 0 ? `Teste grátis · ${curto}` : 'Teste encerrado', bg: urgent ? 'var(--redBg)' : 'var(--brBg)', color: urgent ? 'var(--redFg)' : 'var(--brFg)', dot: urgent ? '#E5484D' : '#1E2F5E', color2: urgent ? 'var(--redFg)' : 'var(--brFg)' } : { label: `Plano ${cur.nome}`, bg: 'var(--card)', color: 'var(--ink)', dot: '#1E9E57', color2: 'var(--ink)' },
      clock: (() => {
        const display = trial ? 'flex' : 'none';
        const C = 2 * Math.PI * 20;
        if (!trial) return { display, dash: `${C} ${C}`, color: '#1E9E57', text: '#1E9E57', label: cur.nome, title: `Plano ${cur.nome}` };
        const frac = Math.max(0, Math.min(1, msLeft !== null ? msLeft / (total * 864e5) : left / total));
        return { display, dash: `${frac * C} ${C}`, color: urgent ? '#E5484D' : '#1E2F5E', text: urgent ? 'var(--redFg)' : 'var(--ink)', label: left > 0 ? curto : 'Encerrado', title: left > 0 ? `Teste grátis · termina em ${end.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}` : 'Teste encerrado' };
      })(),
      showTrialBanner: trial && left >= 1 && left <= 3 && s.bannerHidden !== left && !s.loggedOut,
      hideBanner: () => this.setState({ bannerHidden: left }),
      banner: { bg: left <= 1 ? 'var(--redBg)' : 'var(--orBg)', color: left <= 1 ? 'var(--redFg)' : 'var(--orFg)', btnBg: left <= 1 ? '#B42318' : '#1E2F5E', text: left === 1 ? `Seu teste grátis termina em ${horas <= 24 ? horas + ' h' : '1 dia'}.` + ' Escolha um plano para continuar usando o sistema sem perder o acesso.' : `Faltam ${left} dias do seu teste grátis. Escolha um plano para continuar usando o sistema sem perder o acesso.` },
      planShort: cancelado ? 'Cancelado' : trial ? (left > 0 ? `${curto} de teste` : 'Teste encerrado') : cur.nome,
      trialLeftTxt: left > 0 ? `${curto} de ${total} restantes` : 'encerrado',
      trialUsedPct: Math.min(100, Math.max(0, msLeft !== null ? (1 - msLeft / (total * 864e5)) * 100 : (total - left) / total * 100)) + '%', trialEndTxt: end.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      plansSub: cancelado ? 'Sua assinatura foi cancelada. Escolha um plano para liberar os recursos de novo.' : trial ? 'No teste grátis você usa só o básico (1 usuário, 10 itens de matéria-prima e 5 produtos). Os recursos de cada plano são liberados quando você assina.' : `Você está no plano ${cur.nome} (${s.plan.ciclo})${ate ? ` · pago até ${ate}` : ''}.`,
      dataResumo: `${s.products.length} produtos, ${s.materials.length} itens de matéria-prima e ${s.orders.length + (s.ordersArq ? s.ordersArq.n : 0)} pedidos`,
      plansOpen: s.plansOpen && !s.loggedOut, checkoutOpen: !!s.co && !s.loggedOut,
      openPlans: () => this.setState({ plansOpen: true, profileOpen: false, notifOpen: false }),
      closePlans: () => this.setState({ plansOpen: false }),
      closeCheckout: () => this.setState({ co: null }),
      confirmCheckout: this.confirmCheckout, doAuth: this.doAuth,
      cicloTabs: [['mensal', 'Mensal', ''], ['anual', 'Anual', '2 meses grátis']].map(([id, label, badge]) => ({ label, badge, onClick: () => this.setState({ ciclo: id }), ...segT(s.ciclo === id) })),
      planCards: PLANS.map(p => {
        const isCur = !trial && !cancelado && s.plan.status === 'active' && s.plan.id === p.id && s.plan.ciclo === s.ciclo;
        const hl = p.destaque;
        const v = price(p, s.ciclo);
        return {
          nome: p.nome, desc: p.desc, preco: fmtP(v),
          cobranca: s.ciclo === 'anual' ? `R$ ${fmtP(p.mensal * 10)} cobrados por ano` : 'Cobrado todo mês',
          tag: isCur ? 'Plano atual' : hl ? 'Mais escolhido' : '',
          tagBg: hl ? 'rgba(255,255,255,.2)' : 'var(--brBg)', tagColor: hl ? '#fff' : 'var(--brFg)',
          bg: hl ? '#1E2F5E' : 'var(--surf)', color: hl ? '#fff' : 'var(--ink)', muted: hl ? 'rgba(255,255,255,.75)' : 'var(--ink3)', border: hl ? '#1E2F5E' : 'var(--line)', line: hl ? 'rgba(255,255,255,.2)' : 'var(--soft)',
          features: p.features.map(x => ({ t: x, check: hl ? '#fff' : '#1E2F5E' })),
          btn: isCur ? 'Plano atual' : trial || cancelado ? `Assinar ${p.nome}` : 'Mudar para este plano',
          btnBg: isCur ? (hl ? 'rgba(255,255,255,.2)' : 'var(--soft)') : hl ? '#fff' : '#1E2F5E', btnColor: isCur ? (hl ? '#fff' : 'var(--ink3)') : hl ? '#1E2F5E' : '#fff',
          onClick: () => { if (!isCur) this.startCheckout(p); },
        };
      }),
      nuvemPendente: s.nuvemPendente,
      senhaPh: s.loginMode !== 'entrar' ? '8+ caracteres, letras e números' : '',
      authTabs: [['entrar', 'Entrar'], ['criar', 'Criar conta']].map(([id, label]) => ({ label, onClick: () => this.irAuth(id), ...segT(s.loginMode === id) })),
    };
    return r;
  }

  extraVals(s) {
    const tones = { red: ['var(--redBg)', 'var(--redFg)'], orange: ['var(--orBg)', 'var(--orFg)'], blue: ['var(--brBg)', 'var(--brFg)'], green: ['var(--grBg)', 'var(--grFg)'] };
    const list = this.notifications(s);
    const unread = list.filter(n => !s.read.includes(n.key)).length;
    // Unread count in the tab title, so it shows even when the tab is in the background.
    try { const t = (unread ? `(${unread}) ` : '') + (s.settings.empresa || 'Stocka'); if (!s.loggedOut && document.title !== t) document.title = t; } catch (e) {}
    let perm = 'denied'; try { perm = 'Notification' in window ? Notification.permission : 'denied'; } catch (e) {}
    const ini = n => (n || '').trim().split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?';
    const custoOf = rec => s.materials.reduce((a, m) => a + (rec[m.id] || 0) * m.custo, 0);
    const margem = (preco, c) => preco > 0 ? Math.round((preco - c) / preco * 100) + '%' : '—';
    const mMin = s.settings.margemMin ?? 30;
    const temMargem = !!recursosDe(s).margem;
    const isLow = (preco, c) => temMargem && (!(preco > 0) || (preco - c) / preco * 100 < mMin);
    const sugerido = c => brl(c / (1 - mMin / 100));
    const oc = sec => () => this.setState(x => ({ modal: 'config', profileOpen: false, notifOpen: false, cfg: { section: sec, empresa: x.settings.empresa, prazoPadrao: String(x.settings.prazoPadrao), margemMin: String(x.settings.margemMin ?? 30), destino: x.settings.destino, alerts: { ...x.settings.alerts } } }));
    const r = {
      settings: s.settings, profile: s.profile, initials: ini(s.profile.nome),
      notifOpen: s.notifOpen, profileOpen: s.profileOpen, anyMenu: s.notifOpen || s.profileOpen,
      notifBtnBg: s.notifOpen ? 'var(--chip)' : 'var(--surf)', profileBtnBg: s.profileOpen ? 'var(--chip)' : 'var(--surf)',
      toggleNotif: () => this.setState(x => ({ notifOpen: !x.notifOpen, profileOpen: false })),
      toggleProfile: () => this.setState(x => ({ profileOpen: !x.profileOpen, notifOpen: false })),
      closeMenus: () => this.setState({ notifOpen: false, profileOpen: false }),
      unreadCount: unread || '', unreadLabel: unread ? `${unread} não lida${unread > 1 ? 's' : ''}` : 'tudo lido',
      noNotifs: list.length === 0, pedirPermissao: perm === 'default', ativarNotif: this.ativarNotif,
      markAllRead: () => this.markRead(list.map(n => n.key).filter(k => !s.read.includes(k))),
      notifItems: list.map(n => { const u = !s.read.includes(n.key); return {
        ...n, unread: u, bg: u ? 'var(--surf)' : 'transparent', iconBg: tones[n.tone][0], iconColor: tones[n.tone][1],
        onClick: () => { if (u) this.markRead([n.key]); this.setState(x => ({ tab: n.tab || x.tab, notifOpen: false, plansOpen: (!!n.plans && x.profile.papel === 'admin') || x.plansOpen, filter: n.filter || x.filter, pedView: n.filter ? 'lista' : x.pedView })); },
      }; }),
      openPerfil: () => this.openConta('perfil'), openAjustes: () => this.openConta(),
      openConfig: () => this.openConta('empresa'), openCfgMargem: oc('margem'), openCfgPrazo: oc('prazo'), openCfgDestino: oc('destino'), openCfgAlertas: oc('alertas'),
      _unused: () => this.setState(x => ({ modal: 'config', cfg: { empresa: x.settings.empresa, prazoPadrao: String(x.settings.prazoPadrao), margemMin: String(x.settings.margemMin ?? 30), destino: x.settings.destino, alerts: { ...x.settings.alerts } }, profileOpen: false })),
      logout: async () => { await apiFetch('POST', '/auth/sair').catch(() => {}); setToken(null); clearInterval(this._ckPoll); location.replace('/entrar'); },
      fotoUrl: s.profile.foto || '', semFoto: !s.profile.foto,
      loggedOut: s.loggedOut, login: s.login, setLogin: this.setter('login'),
      ...this.planVals(s),
      ...this.authVals(s),
      ...this.contaVals(s),
      ...this.checkoutVals(s),
      ...this.integVals(s),
      ...this.onbVals(s),
      ...this.teamVals(s),
      ...(() => { const dk = this.temaReal(s.theme) === 'dark'; return { toggleTheme: this.toggleTheme, themeTrack: dk ? '#1E2F5E' : 'var(--line3)', themeJustify: dk ? 'flex-end' : 'flex-start', isDark: dk, isLight: !dk, themeTitle: dk ? 'Modo claro' : 'Modo escuro' }; })(),
      showTour: s.tour !== null && !s.loggedOut,
      startTour: this.startTour, skipTour: this.finishTour,
      tourBack: () => this.tourGo(Math.max(0, s.tour - 1)),
      tourNext: () => s.tour >= this.tourList().length - 1 ? this.finishTour() : this.tourGo(s.tour + 1),
      tour: s.tour === null ? { num: 0, total: this.tourList().length, title: '', text: '', canBack: false, nextLabel: '' } : { num: s.tour + 1, total: this.tourList().length, title: this.tourList()[s.tour].title, text: this.tourList()[s.tour].text, canBack: s.tour > 0, nextLabel: s.tour >= this.tourList().length - 1 ? 'Começar a usar' : 'Próximo' },
      tourDots: this.tourList().map((_, i) => ({ bg: s.tour !== null && i <= s.tour ? '#fff' : 'rgba(255,255,255,.3)' })),
      ...this.tourGeom(s),
      mConfig: s.modal === 'config' && !!s.cfg, mProduto: s.modal === 'produto' && !!s.prf,
      saveConfig: this.saveConfig, saveProduto: this.saveProduto,
      openNovoProduto: () => this.openProduto(null),
      prodCost: s.products.reduce((o, p) => { if (!s.visao.custos) { o[p.id] = { custo: '—', margem: '—', low: false, color: 'var(--ink3)', aviso: '' }; return o; } const c = custoOf(p.receita); const low = isLow(p.preco, c); o[p.id] = { custo: brl(c), margem: margem(p.preco, c), low, color: low ? 'var(--redFg)' : 'var(--ink3)', aviso: low ? `abaixo de ${mMin}% · sugerido ${sugerido(c)}` : '' }; return o; }, {}),
      margemMin: mMin,
    };
    if (s.cfg) Object.assign(r, {
      cfg: s.cfg, setCfg: this.setter('cfg'),
      cfgSub: { empresa: 'Aparece no topo do sistema e na tela de login.', margem: 'Usada para marcar produtos e sugerir preço de venda.', prazo: 'Preenche a data máxima de envio dos novos pedidos.', destino: 'Define o que acontece logo após registrar uma produção.', alertas: 'Escolha quais avisos aparecem nas notificações.' }[s.cfg.section] || '',
      cfgTitle: { empresa: 'Empresa', margem: 'Margem mínima de lucro', prazo: 'Prazo padrão de envio', destino: 'Depois de registrar uma produção', alertas: 'Avisos' }[s.cfg.section] || 'Configurações',
      cShowEmpresa: s.cfg.section === 'empresa', cShowMargem: s.cfg.section === 'margem', cShowPrazo: s.cfg.section === 'prazo', cShowDestino: s.cfg.section === 'destino', cShowAlertas: s.cfg.section === 'alertas',
      destinoChips: [['perguntar', 'Perguntar o destino', 'Abre a janela para manter no interno ou liberar'], ['manter', 'Manter no estoque interno', 'Libera depois, pela aba Produtos'], ['liberar', 'Liberar automaticamente', 'Abate a fila e o excedente vai para vendas']].map(([id, label, sub]) => ({ label, sub, onClick: () => this.setState(x => ({ cfg: { ...x.cfg, destino: id } })), ...seg(s.cfg.destino === id) })),
      alertToggles: [['novos', 'Novo pedido recebido da loja'], ['comprar', 'Matéria-prima chegar ao mínimo'], ['atraso', 'Pedido atrasado ou vencendo'], ['pronto', 'Pedido pronto para envio'], ['interno', 'Estoque interno com fila aguardando'], ['margem', 'Produto com margem abaixo do mínimo']].map(([id, label]) => { const on = s.cfg.alerts[id] !== false; return { label, track: on ? '#1E2F5E' : 'var(--line3)', justify: on ? 'flex-end' : 'flex-start', onClick: () => this.setState(x => ({ cfg: { ...x.cfg, alerts: { ...x.cfg.alerts, [id]: x.cfg.alerts[id] === false } } })) }; }),
      cfgExemplo: (() => { const m = Math.min(99, Math.max(0, parseFloat(s.cfg.margemMin) || 0)); return `Ex.: um produto com custo de R$ 10,00 deve custar no mínimo ${brl(10 / (1 - m / 100))}.`; })(),
    });
    if (s.prf) {
      const rec = {}; Object.keys(s.prf.receita).forEach(k => { rec[k] = parseFloat(s.prf.receita[k]) || 0; });
      const c = custoOf(rec);
      Object.assign(r, {
        prfEdit: !!s.prf.id, deleteProduto: this.deleteProduto,
        setPrfinterno: e => { const v = e.target.value; this.setState(x => ({ prf: { ...x.prf, interno: v } })); },
        setPrfliberado: e => { const v = e.target.value; this.setState(x => ({ prf: { ...x.prf, liberado: v } })); },
        prf: s.prf, prfTitle: s.prf.id ? 'Editar produto' : 'Novo produto',
        setPrfNome: e => { const v = e.target.value; this.setState(x => ({ prf: { ...x.prf, nome: v } })); },
        setPrfPreco: e => { const v = e.target.value; this.setState(x => ({ prf: { ...x.prf, preco: v } })); },
        prfRows: s.materials.map(m => ({ nome: m.nome, un: m.un, val: s.prf.receita[m.id] ?? '', custo: brl((rec[m.id] || 0) * m.custo),
          onChange: e => { const v = e.target.value; this.setState(x => ({ prf: { ...x.prf, receita: { ...x.prf.receita, [m.id]: v } } })); } })),
        prfCusto: brl(c), prfMargem: margem(parseFloat(s.prf.preco) || 0, c),
        prfLow: c > 0 && isLow(parseFloat(s.prf.preco) || 0, c),
        prfAviso: `Margem abaixo do mínimo de ${mMin}%. Preço mínimo sugerido: ${sugerido(c)}.`,
        prfMargemColor: c > 0 && isLow(parseFloat(s.prf.preco) || 0, c) ? 'var(--redFg)' : 'var(--ink3)',
        usarSugerido: () => this.setState(x => ({ prf: { ...x.prf, preco: (Math.ceil(c / (1 - mMin / 100) * 100) / 100).toFixed(2) } })),
      });
    }
    return r;
  }

  /** Board: A fazer → Em produção → Pronto → Enviado. Drag a card (computer) or use the buttons. */
  kanbanVals(s, papel, prod) {
    const pode = papel !== 'vend';
    const etapaOf = o => o.etapa || (o.enviado ? 'enviado' : o.atend >= o.qtd ? 'pronto' : 'fila');
    const ordem = ETAPAS.map(e => e[0]);
    const mover = (o, para) => {
      if (para === etapaOf(o)) return;
      if (para === 'enviado' && etapaOf(o) === 'pronto') return this.ship(o);
      if (!pode) return this.pushToast('info', 'Só a produção move os pedidos', 'Você pode enviar os pedidos prontos.');
      this.call('PUT', `/pedidos/${o.id}/etapa`, { etapa: para });
    };
    const podeSoltar = (o, para) => pode ? para !== etapaOf(o) : (etapaOf(o) === 'pronto' && para === 'enviado');
    const dragO = s.dragId ? s.orders.find(o => o.id === s.dragId) : null;
    const prazoChip = o => { if (o.enviado) return ['Enviado', 'var(--grBg)', 'var(--grFg)']; const d = dUntil(o.prazo); return d < 0 ? [`Atrasado ${-d}d`, 'var(--redBg)', 'var(--redFg)'] : d === 0 ? ['Vence hoje', 'var(--orBg)', 'var(--orFg)'] : d <= 2 ? [`Envio ${fd(o.prazo)}`, 'var(--orBg)', 'var(--orFg)'] : [`Envio ${fd(o.prazo)}`, 'var(--soft)', 'var(--ink2)']; };
    const nomes = { fila: 'A fazer', producao: 'Em produção', pronto: 'Pronto', enviado: 'Enviado' };
    const cols = ETAPAS.map(([id, titulo, dot, sub]) => {
      const todos = s.orders.filter(o => etapaOf(o) === id);
      const lista = id === 'enviado' ? todos.slice().sort((a, b) => b.id - a.id).slice(0, 20) : todos.slice().sort((a, b) => a.prazo.localeCompare(b.prazo) || a.id - b.id);
      const alvo = s.dragOver === id && dragO && podeSoltar(dragO, id);
      const i = ordem.indexOf(id);
      return {
        id, titulo, dot, sub, count: todos.length, vazio: lista.length === 0,
        vazioTxt: { fila: 'Nenhum pedido esperando.', producao: pode ? 'Arraste para cá o que começar a produzir.' : 'Nada em produção agora.', pronto: 'Pedidos completos aparecem aqui.', enviado: 'Nenhum pedido enviado ainda.' }[id],
        bg: alvo ? 'var(--brBg)' : 'var(--soft)', border: alvo ? 'var(--acct)' : 'transparent',
        onDragOver: e => { if (!dragO || !podeSoltar(dragO, id)) return; e.preventDefault(); if (s.dragOver !== id) this.setState({ dragOver: id }); },
        onDrop: e => { e.preventDefault(); const o = dragO; this.setState({ dragId: null, dragOver: null }); if (o && podeSoltar(o, id)) mover(o, id); },
        cards: lista.map(o => {
          const ch = prazoChip(o);
          const prox = ordem[i + 1], ant = ordem[i - 1];
          const canNext = !!prox && (pode || id === 'pronto');
          const canBack = !!ant && pode;
          const canEdit = !o.enviado && papel !== 'prod';
          return {
            id: o.id, cliente: o.cliente, produto: (prod(o.prod) || {}).nome || '—', qtd: o.qtd, atend: o.atend, w: Math.min(100, o.atend / o.qtd * 100) + '%',
            canalTxt: o.canal ? ' · ' + o.canal : '', chip: ch[0], chipBg: ch[1], chipColor: ch[2], borda: dot,
            drag: pode || id === 'pronto', cursor: pode || id === 'pronto' ? 'grab' : 'default', op: s.dragId === o.id ? 0.45 : 1,
            onDragStart: e => { try { e.dataTransfer.setData('text/plain', String(o.id)); e.dataTransfer.effectAllowed = 'move'; } catch (x) {} this.setState({ dragId: o.id }); },
            onDragEnd: () => this.setState({ dragId: null, dragOver: null }),
            canNext, nextLabel: { fila: 'Iniciar', producao: 'Pronto', pronto: 'Enviar' }[id] || '', onNext: () => mover(o, prox),
            canBack, backLabel: id === 'enviado' ? 'Desfazer' : nomes[ant], backTitle: id === 'enviado' ? 'Desfazer o envio' : id === 'pronto' ? 'Volta as unidades para o estoque de vendas' : `Voltar para ${nomes[ant]}`, onBack: () => mover(o, ant),
            canEdit, onEdit: () => this.openEditPedido(o),
            temAcao: canNext || canBack || canEdit,
          };
        }),
      };
    });
    // Kanban (quadro) desligado por enquanto: a aba Pedidos sempre mostra a lista.
    const view = 'lista';
    return {
      kanCols: cols, pedQuadro: view === 'quadro', pedLista: view === 'lista',
      pedViews: [['quadro', 'Quadro'], ['lista', 'Lista']].map(([id, label]) => ({ label, onClick: () => this.setState({ pedView: id }), ...segT(view === id) })),
      kanDica: pode ? 'Arraste os cartões entre as colunas ou use os botões. Ao mover para "Pronto", as unidades saem do estoque de vendas (ou do interno) e completam o pedido; voltar de "Pronto" devolve as unidades.' : 'Você pode enviar os pedidos que estão em "Pronto". Quem move os pedidos entre as etapas é a produção.',
    };
  }

  pushToast(kind, title, desc, acao) {
    const id = this._tid = (this._tid || 0) + 1;
    this.setState(s => ({ toasts: [...s.toasts, { id, kind, title, desc, acao: acao || null }] }));
    this._timers = this._timers || [];
    this._timers.push(setTimeout(() => this.dismiss(id), 5500));
  }
  dismiss(id) { this.setState(s => { const l = s.toasts.map(t => t.id === id ? { ...t, fora: true } : t); return { toasts: l.every(t => t.fora) ? [] : l }; }); }

  queue(orders, prodId) {
    return orders.filter(o => (!prodId || o.prod === prodId) && o.atend < o.qtd).sort((a, b) => a.prazo.localeCompare(b.prazo) || a.id - b.id);
  }
  alloc(prodId, q) {
    let rem = q; const allocs = [];
    this.queue(this.state.orders, prodId).forEach(o => { if (rem <= 0) return; const take = Math.min(rem, o.qtd - o.atend); rem -= take; allocs.push({ o, take }); });
    return { allocs, rest: rem };
  }
  consumo(prodId, q) {
    const p = this.state.products.find(x => x.id === prodId);
    return this.state.materials.map(m => { const need = +((p.receita[m.id] || 0) * q).toFixed(3); return { m, need, short: need > m.qtd }; }).filter(c => c.need > 0);
  }

  openProd = () => {
    if (!this.state.products.length) return this.pushToast('err', 'Cadastre um produto primeiro', 'Na aba Produtos, crie o produto e a ficha técnica.');
    const first = this.queue(this.state.orders)[0];
    this.setState({ modal: 'prod', pf: { prod: first ? first.prod : this.state.products[0].id, qtd: '10', lote: `L-0${this.state.nextLote}`, data: addD(0), validade: addD(10), resp: '', obs: '' } });
  };
  registerProd = () => {
    const { pf } = this.state;
    this.call('POST', '/producao', { prod: pf.prod, qtd: pf.qtd, lote: pf.lote, data: pf.data, validade: pf.validade, resp: pf.resp, obs: pf.obs }, r => {
      const d = r.destino;
      // 'perguntar': abre a janela de destino; 'liberar'/'manter' já foram feitos pelo servidor.
      if (d.modo === 'perguntar') this.setState({ modal: 'destino', pf: null, df: { prod: d.prod, qtd: String(d.qtd), lote: d.lote, produced: d.produced } });
      else this.setState({ modal: null, pf: null });
    });
  };

  openRelease(p) { this.setState({ modal: 'destino', df: { prod: p.id, qtd: String(p.disponivelInterno ?? p.interno), lote: null, produced: 0 } }); }
  keepInterno = () => {
    const p = this.state.products.find(x => x.id === this.state.df.prod);
    this.setState({ modal: null, df: null });
    this.pushToast('info', 'Mantido no estoque interno', `${p.interno} un de ${p.nome} aguardando liberação.`);
  };
  releaseProd = () => {
    const { df } = this.state;
    this.call('POST', '/producao/liberacoes', { prod: df.prod, qtd: df.qtd, lote: df.lote }, () => this.setState({ modal: null, df: null }));
  };

  openPedido = () => {
    if (!this.state.products.length) return this.pushToast('err', 'Cadastre um produto primeiro', 'Na aba Produtos, crie o produto antes de registrar pedidos.');
    this.setState({ modal: 'pedido', of: { cliente: '', prod: this.state.products[0].id, qtd: '5', prazo: addD(this.state.settings.prazoPadrao) } });
  };
  createOrder = () => {
    const { of } = this.state;
    const body = { cliente: of.cliente, prod: of.prod, qtd: of.qtd, prazo: of.prazo };
    this.call(of.id ? 'PUT' : 'POST', of.id ? `/pedidos/${of.id}` : '/pedidos', body, () => this.setState({ modal: null, of: null }));
  };

  sell(p) {
    const q = parseInt(this.state.saleQtd[p.id] ?? 1) || 0;
    if (q <= 0) return;
    this.call('POST', `/produtos/${p.id}/vendas`, { qtd: q });
  }
  entrada(m) {
    const q = parseFloat(this.state.entQtd[m.id] ?? (m.un === 'un' ? 60 : 10)) || 0;
    if (q <= 0) return;
    this.call('POST', `/materiais/${m.id}/entradas`, { qtd: q });
  }
  openMaterial = () => this.editMaterial(null);
  editMaterial(m) {
    this.setState({ modal: 'material', mf: m ? { id: m.id, nome: m.nome, un: m.un, custo: String(m.custo), qtd: String(m.qtd), min: String(m.min) } : { id: null, nome: '', un: (SEGS.find(g => g[0] === this.state.settings.segmento) || [])[4] || 'kg', custo: '', qtd: '', min: '' } });
  }
  deleteMaterial = () => { this.call('DELETE', `/materiais/${this.state.mf.id}`, undefined, () => this.setState({ modal: null, mf: null })); };
  addMaterial = () => {
    const { mf } = this.state;
    const body = { nome: mf.nome, un: mf.un, qtd: mf.qtd, min: mf.min, custo: mf.custo };
    this.call(mf.id ? 'PUT' : 'POST', mf.id ? `/materiais/${mf.id}` : '/materiais', body, () => this.setState({ modal: null, mf: null }));
  };

  // ---------------- Conta: cadastro em etapas, recuperação, configurações, checkout ----------------

  irAuth(modo, passo = 'email') {
    // Sign-in and sign-up live on their own pages (a pending store installation stays here).
    if ((modo === 'entrar' || modo === 'criar') && !this.state.nuvemPendente) { setToken(null); return location.assign(modo === 'criar' ? '/criar-conta' : '/entrar'); }
    this.setState(x => ({ loginMode: modo, authStep: passo, authDev: null, verSenha: false, ...(modo !== 'esqueci' ? { recToken: null } : {}), login: { ...LOGIN0, email: x.login.email } }));
  }
  authKey = e => { if (e.key === 'Enter' && e.target && e.target.tagName === 'INPUT') { e.preventDefault(); this.doAuth(); } };
  /** Runs one auth request with the button showing "Aguarde…". */
  authCall(path, body, after) {
    this.setState({ authBusy: true });
    return this.call('POST', path, body, after).then(r => { this.setState({ authBusy: false }); return r; });
  }
  entrouAuth(r) {
    setToken(r.token);
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    this.setState({ login: { ...LOGIN0 }, authStep: 'email', authDev: null, cadastroToken: null, recToken: null, recEmail: '', verSenha: false });
    if (this.state.nuvemPendente) setTimeout(this.vincularNuvem, 0);
  }
  doAuth = () => {
    const s = this.state, l = s.login, modo = s.loginMode, passo = s.authStep;
    if (s.authBusy) return;
    const email = l.email.trim().toLowerCase();
    const emailOk = () => EMAIL_RE.test(email) || (this.pushToast('err', 'E-mail inválido', 'Confira o endereço e tente de novo.'), false);
    const senhaOk = (senha, conf) => {
      if (senha.length < 8 || !/[a-zA-Z]/.test(senha) || !/\d/.test(senha)) { this.pushToast('err', 'Senha fraca', 'Use pelo menos 8 caracteres, misturando letras e números.'); return false; }
      if (conf !== undefined && senha !== conf) { this.pushToast('err', 'As senhas não são iguais', 'Digite a mesma senha nos dois campos.'); return false; }
      return true;
    };
    const codigoOk = () => /^\d{6}$/.test(l.codigo.replace(/\D/g, '')) || (this.pushToast('err', 'Código incompleto', 'Digite os 6 números que enviamos por e-mail.'), false);
    const termosOk = () => l.aceitouTermos || (this.pushToast('err', 'Confirme o aceite', 'Aceite os Termos de uso e confirme a leitura da Política de privacidade.'), false);

    if (modo === 'convite') {
      if (!l.nome.trim()) return this.pushToast('err', 'Informe seu nome', '');
      if (!senhaOk(l.senha)) return;
      if (!termosOk()) return;
      return this.authCall(`/convites/${encodeURIComponent(conviteToken)}/aceitar`, { nome: l.nome, senha: l.senha, aceitouTermos: true }, r => {
        this.entrouAuth(r);
        this.setState({ loginMode: 'entrar', convite: null });
        this.pushToast('ok', `Bem-vindo(a) à equipe da ${r.estado.settings.empresa}`, '');
      });
    }
    if (modo === 'entrar') {
      if (!emailOk()) return;
      if (!l.senha) return this.pushToast('err', 'Digite sua senha', '');
      return this.authCall('/auth/entrar', { email, senha: l.senha }, r => {
        this.entrouAuth(r);
        this.pushToast('ok', `Bem-vindo(a), ${r.estado.profile.nome.split(' ')[0]}`, '');
      });
    }
    if (modo === 'criar') {
      if (passo === 'email') {
        if (!emailOk()) return;
        return this.authCall('/auth/cadastro/iniciar', { email }, r => this.setState(x => ({ authStep: 'codigo', authDev: r.codigoDev || null, login: { ...x.login, codigo: '' } })));
      }
      if (passo === 'codigo') {
        if (!codigoOk()) return;
        return this.authCall('/auth/cadastro/verificar', { email, codigo: l.codigo }, r => this.setState({ authStep: 'dados', cadastroToken: r.cadastroToken, authDev: null }));
      }
      if (passo === 'dados') {
        if (!l.nome.trim()) return this.pushToast('err', 'Informe seu nome', '');
        if (!senhaOk(l.senha)) return;
        return this.setState({ authStep: 'empresa' });
      }
      if (!l.empresa.trim()) return this.pushToast('err', 'Informe o nome da empresa', 'Ele aparece no topo do sistema e pode ser mudado depois.');
      if (!termosOk()) return;
      const seg = s.authSeg;
      return this.authCall('/auth/registrar', { cadastroToken: s.cadastroToken, nome: l.nome, senha: l.senha, empresa: l.empresa, segmento: seg, telefone: l.telefone, aceitouTermos: true }, r => {
        this.entrouAuth(r);
        this.setState({ tour: null, onb: { step: 'conn', seg, sel: [], queue: [], semSeg: true }, tab: 'painel', authSeg: null, loginMode: 'entrar' });
        this.pushToast('ok', 'Conta criada · teste grátis de 7 dias iniciado', 'No teste: 1 usuário, até 10 matérias-primas e 5 produtos.');
      });
    }
    if (modo === 'esqueci') {
      if (passo === 'email') {
        if (!emailOk()) return;
        return this.authCall('/auth/recuperar', { email }, r => this.setState(x => ({ authStep: 'codigo', authDev: r.dev ? r.dev.codigo : null, login: { ...x.login, codigo: '' } })));
      }
      if (passo === 'codigo') {
        if (!codigoOk()) return;
        return this.authCall('/auth/recuperar/conferir', { email, codigo: l.codigo }, r => this.setState({ authStep: 'nova', recEmail: r.email, authDev: null }));
      }
      if (!senhaOk(l.senha, l.senha2)) return;
      const body = s.recToken ? { token: s.recToken, senha: l.senha } : { email, codigo: l.codigo, senha: l.senha };
      return this.authCall('/auth/recuperar/concluir', body, r => {
        this.entrouAuth(r);
        this.setState({ loginMode: 'entrar' });
        this.pushToast('ok', 'Senha redefinida', 'Por segurança, as outras sessões abertas foram encerradas.');
      });
    }
  };
  reenviarCodigo = () => {
    const s = this.state, email = s.login.email.trim().toLowerCase();
    const path = s.loginMode === 'criar' ? '/auth/cadastro/iniciar' : '/auth/recuperar';
    this.call('POST', path, { email }, r => {
      this.setState({ authDev: r.codigoDev || (r.dev && r.dev.codigo) || null });
      this.pushToast('info', 'Enviamos de novo', `Confira a caixa de entrada e o spam de ${email}.`);
    });
  };

  authVals(s) {
    const l = s.login, modo = s.loginMode, passo = s.authStep;
    const criar = modo === 'criar', esq = modo === 'esqueci', conv = modo === 'convite', entrar = modo === 'entrar';
    const ordem = ['email', 'codigo', 'dados', 'empresa'];
    const n = ordem.indexOf(passo) + 1;
    const novaSenha = (criar && passo === 'dados') || (esq && passo === 'nova') || conv;
    const busy = !!s.authBusy;
    const t = (() => {
      if (conv) return ['Entrar na equipe', s.convite ? s.convite.empresa : '…', s.convite ? `Você foi convidado(a) como ${(ROLES.find(r => r[0] === s.convite.papel) || [0, ''])[1].toLowerCase()}. Crie sua senha para começar.` : ''];
      if (entrar) return ['Entrar no', s.settings.empresa && s.settings.empresa !== 'Stocka' ? s.settings.empresa : 'Stocka', ''];
      if (criar) return ({
        email: ['Comece seu teste', 'grátis de 7 dias', 'Primeiro, o e-mail que você vai usar para entrar. Enviamos um código para confirmar que ele é seu.'],
        codigo: ['Confirme seu', 'e-mail', `Digite o código de 6 números que enviamos para ${l.email.trim()}. Ele vale por 15 minutos.`],
        dados: ['Quem é', 'você?', 'Seu nome aparece para a equipe. A senha precisa ter 8 caracteres ou mais, com letras e números.'],
        empresa: ['Sobre a', 'sua empresa', 'Usamos o segmento para sugerir a unidade de medida padrão da matéria-prima. Tudo pode ser mudado depois.'],
      })[passo];
      return ({
        email: ['Esqueceu', 'a senha?', 'Digite o e-mail da sua conta. Enviaremos um link e um código para você escolher uma nova senha.'],
        codigo: ['Confira seu', 'e-mail', `Se ${l.email.trim()} tiver uma conta, você vai receber um e-mail com um link e um código de 6 números. Clique no link ou digite o código aqui.`],
        nova: ['Escolha uma', 'nova senha', s.recEmail ? `Conta ${s.recEmail}. Ao salvar, as sessões abertas em outros aparelhos são encerradas.` : 'Ao salvar, as sessões abertas em outros aparelhos são encerradas.'],
      })[passo];
    })();
    const links = [];
    if ((criar || esq) && passo === 'codigo') links.push({ label: 'Reenviar código', onClick: this.reenviarCodigo }, { label: 'Trocar e-mail', onClick: () => this.setState({ authStep: 'email', authDev: null }) });
    if (criar && passo === 'empresa') links.push({ label: 'Voltar', onClick: () => this.setState({ authStep: 'dados' }) });
    if (esq) links.push({ label: 'Voltar para entrar', onClick: () => this.irAuth('entrar') });
    const btn = busy ? 'Aguarde…' : conv ? 'Criar minha conta' : entrar ? 'Entrar' : criar ? { email: 'Enviar código', codigo: 'Confirmar código', dados: 'Continuar', empresa: 'Criar conta e começar teste' }[passo] : { email: 'Enviar link e código', codigo: 'Confirmar código', nova: 'Salvar nova senha e entrar' }[passo];
    const modoCodigo = (criar || esq) && passo === 'codigo';
    const dg = String(l.codigo || '').replace(/\D/g, '').slice(0, 6);
    return {
      au: {
        modoCodigo, normal: !modoCodigo,
        codTitulo: 'Digite o código de verificação',
        codSub: criar ? 'Enviamos um código de 6 números para' : 'Se houver uma conta, enviamos um link e um código para',
        emailAlvo: l.email.trim(),
        digitos: Array.from({ length: 6 }, (_, i) => { const at = i === Math.min(dg.length, 5); return { v: dg[i] || '', cls: at ? 'at' : '', borda: at ? '' : dg[i] ? 'var(--ink3)' : 'var(--line)' }; }),
        reenviar: this.reenviarCodigo,
        cancelar: () => this.setState(x => ({ authStep: 'email', authDev: null, login: { ...x.login, codigo: '' } })),
        btnCod: busy ? 'Verificando…' : 'Verificar', verOp: dg.length === 6 && !busy ? 1 : 0.6,
        t1: t[0], t2: t[1], sub: t[2], btn, btnBg: busy ? 'var(--ink3)' : '#1E2F5E',
        passoTxt: criar && passo !== 'email' ? `Passo ${n} de 4` : '', progresso: criar ? `${n / 4 * 100}%` : '',
        passosCad: criar ? [['email', 'Conta'], ['codigo', 'Código'], ['dados', 'Seus dados'], ['empresa', 'Empresa']].map(([k, t], i) => ({ t, cor: i + 1 <= n ? '#1E2F5E' : 'var(--ink3)', peso: i + 1 === n ? 600 : 400 })) : [],
        mostraAbas: entrar || (criar && passo === 'email'),
        campoNome: (criar && passo === 'dados') || conv,
        campoEmail: entrar || ((criar || esq) && passo === 'email') || conv,
        campoCodigo: (criar || esq) && passo === 'codigo',
        campoSenha: entrar || novaSenha, campoSenha2: esq && passo === 'nova',
        campoEmpresa: criar && passo === 'empresa',
        campoTermos: conv || (criar && passo === 'empresa'),
        aceitouTermos: l.aceitouTermos,
        marcarTermos: checked => this.setState(x => ({ login: { ...x.login, aceitouTermos: checked } })),
        senhaLabel: novaSenha ? (esq ? 'Nova senha' : 'Crie uma senha') : 'Senha',
        esqueciLink: entrar, esqueci: () => this.irAuth('esqueci'),
        tipoSenha: s.verSenha ? 'text' : 'password', autoSenha: novaSenha ? 'new-password' : 'current-password',
        verSenha: () => this.setState(x => ({ verSenha: !x.verSenha })), verSenhaTxt: s.verSenha ? 'Ocultar' : 'Mostrar',
        forca: novaSenha ? forcaSenha(l.senha) : null,
        dev: s.authDev || '',
        segs: SEGS.map(g => { const on = s.authSeg === g[0]; return { nome: g[1], onClick: () => this.setState({ authSeg: on ? null : g[0] }), border: on ? '#1E2F5E' : 'var(--line)', bg: on ? 'var(--brBg)' : 'var(--surf)', color: on ? 'var(--brFg)' : 'var(--ink)' }; }),
        links, temLinks: links.length > 0,
        rodape: criar && passo === 'email' ? '7 dias grátis para conhecer o básico, sem cartão. Os recursos de cada plano são liberados quando você assina.' : '',
      },
      authKey: this.authKey,
    };
  }

  // ---- Configurações ----
  novoCt(sec) {
    const s = this.state, st = s.settings, p = s.profile;
    return { sec, nome: p.nome || '', email: p.email || '', telefone: p.telefone || '', cargo: p.cargo || '', senhaEmail: '', atual: '', nova: '', conf: '', excSenha: '', excConf: '', cancSenha: '', pv: 'main',
      empresa: st.empresa || '', documento: st.documento || '', emTelefone: st.telefone || '', segmento: st.segmento || null, prazoPadrao: String(st.prazoPadrao ?? 5), margemMin: String(st.margemMin ?? 30), destino: st.destino || 'perguntar' };
  }
  // Without a section, phones start on the section list (desktop shows the profile).
  openConta(sec) { this.setState({ modal: 'conta', profileOpen: false, notifOpen: false, ct: { ...this.novoCt(sec || 'perfil'), menu: !sec } }); }
  pickFoto = e => {
    const file = e.target.files && e.target.files[0];
    try { e.target.value = ''; } catch (err) {}
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return this.pushToast('err', 'Formato não aceito', 'Use uma foto JPG, PNG ou WebP.');
    if (file.size > 10 * 1024 * 1024) return this.pushToast('err', 'Foto muito grande', 'Escolha uma imagem de até 10 MB.');
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      // Center square crop, 256 px: small enough to load fast everywhere.
      const lado = Math.min(img.naturalWidth, img.naturalHeight), c = document.createElement('canvas');
      c.width = c.height = 256;
      const g = c.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 256);
      g.drawImage(img, (img.naturalWidth - lado) / 2, (img.naturalHeight - lado) / 2, lado, lado, 0, 0, 256, 256);
      URL.revokeObjectURL(url);
      this.call('PUT', '/perfil/foto', { foto: c.toDataURL('image/jpeg', 0.86) });
    };
    img.onerror = () => { URL.revokeObjectURL(url); this.pushToast('err', 'Não foi possível ler a imagem', 'Tente outra foto.'); };
    img.src = url;
  };
  salvarPerfilCt = () => {
    const c = this.state.ct;
    if (!c.nome.trim()) return this.pushToast('err', 'Informe o nome', '');
    if (!EMAIL_RE.test(c.email.trim())) return this.pushToast('err', 'E-mail inválido', '');
    const mudou = c.email.trim().toLowerCase() !== (this.state.profile.email || '').toLowerCase();
    if (mudou && !c.senhaEmail) return this.pushToast('err', 'Confirme com sua senha', 'Para trocar o e-mail de acesso, digite sua senha atual.');
    this.call('PUT', '/perfil', { nome: c.nome, email: c.email, cargo: c.cargo, telefone: c.telefone, senhaAtual: c.senhaEmail }, () => this.setState(x => ({ ct: { ...x.ct, senhaEmail: '' } })));
  };
  trocarSenhaCt = () => {
    const c = this.state.ct;
    if (!c.atual) return this.pushToast('err', 'Digite a senha atual', '');
    if (c.nova.length < 8 || !/[a-zA-Z]/.test(c.nova) || !/\d/.test(c.nova)) return this.pushToast('err', 'Senha fraca', 'Use pelo menos 8 caracteres, misturando letras e números.');
    if (c.nova !== c.conf) return this.pushToast('err', 'As senhas não são iguais', '');
    this.call('PUT', '/perfil/senha', { atual: c.atual, nova: c.nova }, () => this.setState(x => ({ ct: { ...x.ct, atual: '', nova: '', conf: '' } })));
  };
  encerrarSessoes = () => this.call('POST', '/sessoes/encerrar');
  salvarEmpresaCt = () => {
    const c = this.state.ct, doc = c.documento.replace(/\D/g, '');
    if (!c.empresa.trim()) return this.pushToast('err', 'Informe o nome da empresa', '');
    if (doc && doc.length !== 11 && doc.length !== 14) return this.pushToast('err', 'CPF ou CNPJ inválido', 'Digite os 11 números do CPF ou os 14 do CNPJ.');
    this.call('PUT', '/empresa/config', { empresa: c.empresa, documento: doc, telefone: c.emTelefone, segmento: c.segmento, prazoPadrao: c.prazoPadrao, margemMin: c.margemMin, destino: c.destino });
  };
  cancelarAssinatura = () => {
    const c = this.state.ct;
    if (!c.cancSenha) return this.pushToast('err', 'Digite sua senha', 'Para cancelar a assinatura, confirme com a sua senha.');
    this.call('POST', '/plano/cancelar', { senha: c.cancSenha }, () => this.setState(x => ({ ct: x.ct ? { ...x.ct, cancSenha: '', pv: 'main' } : x.ct })), { free: true });
  };
  baixarRelatorio = async tipo => {
    try {
      const res = await fetch('/api/relatorios/' + tipo, { headers: { Authorization: 'Bearer ' + getToken() } });
      if (res.status === 403) { this.pushToast('info', 'Disponível no plano Empresa', 'Relatórios em planilha fazem parte do plano Empresa.'); return this.setState({ modal: null, ct: null, plansOpen: true }); }
      if (!res.ok) throw new Error();
      const blob = await res.blob(), a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${tipo}-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      this.pushToast('ok', 'Planilha gerada', 'Abra no Excel ou no Google Planilhas.');
    } catch (e) { this.pushToast('err', 'Não foi possível gerar', 'Tente de novo em instantes.'); }
  };
  exportarDados = async () => {
    try {
      const res = await fetch('/api/conta/exportar', { headers: { Authorization: 'Bearer ' + getToken() } });
      if (!res.ok) throw new Error();
      const blob = await res.blob(), a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `meus-dados-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      this.pushToast('ok', 'Arquivo gerado', 'Seus dados foram baixados em JSON.');
    } catch (e) { this.pushToast('err', 'Não foi possível exportar', 'Tente de novo em instantes.'); }
  };
  excluirConta = () => {
    const c = this.state.ct, admin = this.state.profile.owner ?? this.state.profile.papel === 'admin';
    if (!c.excSenha) return this.pushToast('err', 'Digite sua senha', '');
    if (admin && c.excConf.trim().toLowerCase() !== (this.state.settings.empresa || '').trim().toLowerCase()) return this.pushToast('err', 'Confirmação incorreta', `Digite exatamente: ${this.state.settings.empresa}`);
    this.call('DELETE', '/conta', { senha: c.excSenha, confirmacao: c.excConf }, () => {
      setToken(null);
      setTimeout(() => location.replace('/'), 2500);
      this.setState({ loggedOut: true, modal: null, ct: null, tour: null, onb: null, co: null, plansOpen: false, loginMode: 'entrar', login: { ...LOGIN0 } });
      this.pushToast('ok', admin ? 'Conta da empresa excluída' : 'Sua conta foi excluída', 'Os dados foram apagados. Obrigado por usar o sistema.');
    });
  };
  temaReal(th) { if (th !== 'auto') return th; try { return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) { return 'light'; } }
  setTema(th) { this.setState({ theme: th }); this.applyTheme(this.temaReal(th)); try { localStorage.setItem('estoque_theme', th); } catch (e) {} }

  contaVals(s) {
    const c = s.ct, p = s.profile, admin = p.papel === 'admin', titular = p.owner ?? admin;
    const vazio = { mConta: false, ctNav: [], ctMenu: [], ct: {}, ctF: {}, setCt: {}, ctPerfil: false, ctSeguranca: false, ctNotif: false, ctAparencia: false, ctEmpresa: false, ctPlano: false, ctDados: false, ctInfos: [], ctPrefs: [], ctAlertas: [], ctTemas: [], ctSegs: [], ctDestinos: [], ctCobrancas: [], ctRecursos: [], ctPerdas: [], ctRelatorios: [] };
    if (s.modal !== 'conta' || !c) return vazio;
    const secs = [['perfil', 'Perfil', ICO.pessoa], ['seguranca', 'Segurança', ICO.cadeado], ['notificacoes', 'Notificações', ICO.sino], ['aparencia', 'Aparência', ICO.tema]]
      .concat(admin ? [['empresa', 'Empresa', ICO.predio], ['plano', 'Assinatura', ICO.cartao]] : [], [['dados', 'Dados e conta', ICO.baixar]]);
    const sec = secs.some(x => x[0] === c.sec) ? c.sec : 'perfil';
    const pv = sec === 'plano' ? (c.pv || 'main') : 'main';
    const quando = v => v ? new Date(v).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
    const dia = v => v ? new Date(v).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }) : '—';
    const tog = (on, extra) => ({ track: on ? '#34C759' : 'var(--line3)', justify: on ? 'flex-end' : 'flex-start', op: 1, ...extra });
    const prefs = p.prefs || {};
    let perm = 'denied'; try { perm = 'Notification' in window ? Notification.permission : 'indisponivel'; } catch (e) {}
    const R = recursosDe(s), lim = R.lim, uso = R.uso || {};
    const trial = s.plan.status === 'trial', cancelado = !trial && !!s.plan.canceladoEm;
    const ativo = s.plan.status === 'active' && !cancelado && R.nivel !== 'trial';
    const vencido = !trial && !ativo && !cancelado;
    const cur = PLANS.find(x => x.id === s.plan.id) || null;
    const nomeNivel = R.nivel === 'trial' ? 'Teste grátis' : (PLANS.find(x => x.id === R.nivel) || {}).nome || '';
    const lockTxt = k => `Plano ${PLANO_DE[k]}`;
    const sub = { perfil: 'Como você aparece para a equipe e seus dados de contato.', seguranca: 'Senha, sessões abertas e acesso à conta.', notificacoes: 'Escolha o que chega por e-mail e no sino.', aparencia: 'Tema do sistema neste aparelho.', empresa: 'Dados da empresa e regras usadas em todo o sistema.', plano: 'Seu plano, pagamentos e o que está liberado.', dados: 'Baixe seus dados ou exclua a conta.' };
    const metodoTxt = { pix: 'Pix', cartao: 'Cartão' };
    const irPv = v => () => this.setState(x => ({ ct: { ...x.ct, pv: v } }));
    const valorMes = cur ? (s.plan.ciclo === 'anual' ? cur.mensal * 10 : cur.mensal) : 0;
    const fim = s.trialEnd || (s.trial && s.trial.fim);
    // Usage vs. limits (null = unlimited).
    const medidor = (label, usado, max) => {
      const inf = max === null || max === undefined;
      const cheio = !inf && usado >= max;
      return { label, v: inf ? `${usado} · ilimitado` : `${usado} de ${max}`, barra: inf || !max ? '' : Math.min(100, usado / max * 100) + '%', barraCor: cheio ? '#E5484D' : '#1E2F5E', cor: cheio ? 'var(--redFg)' : 'var(--ink2)', lock: '' };
    };
    const recurso = (label, on, k) => ({ label, v: on ? 'Incluído' : '', cor: 'var(--grFg)', barra: '', barraCor: '', lock: on ? '' : lockTxt(k) });
    const perdas = (cur ? cur.features : []).map(t => ({ t }));
    return {
      mConta: true, ctF: c, setCt: this.setter('ct'),
      ctMenu: secs.filter(([id]) => id !== 'perfil').map(([id, label, ico]) => ({ label, ico,
        desc: { seguranca: 'Senha e sessões abertas', notificacoes: 'E-mail, sino e avisos no aparelho', aparencia: 'Tema e tutorial', empresa: 'Dados e regras do sistema', plano: nomeNivel === 'Teste grátis' ? nomeNivel : `Plano ${nomeNivel}`, dados: 'Exportar ou excluir' }[id],
        onClick: () => this.setState(x => ({ ct: { ...x.ct, sec: id, pv: 'main', menu: false } })) })),
      ctIrPerfil: () => this.setState(x => ({ ct: { ...x.ct, sec: 'perfil', pv: 'main', menu: false } })),
      ctVoltar: () => this.setState(x => ({ ct: pv !== 'main' ? { ...x.ct, pv: 'main' } : { ...x.ct, menu: true } })),
      ctNav: secs.map(([id, label, ico]) => ({ label, ico, onClick: () => this.setState(x => ({ ct: { ...x.ct, sec: id, pv: 'main' } })), bg: sec === id ? 'var(--surf)' : 'transparent', color: sec === id ? 'var(--ink)' : 'var(--ink2)' })),
      ct: {
        titulo: (secs.find(x => x[0] === sec) || [])[1], sub: sub[sec], telaCls: c.menu ? 'em-menu' : '',
        titular,
        fotoBtn: p.foto ? 'Trocar foto' : 'Enviar foto',
        verifTxt: p.emailVerificado ? '✓ Confirmado' : 'Não confirmado', verifCor: p.emailVerificado ? 'var(--grFg)' : 'var(--ink3)',
        emailMudou: c.email.trim().toLowerCase() !== (p.email || '').toLowerCase(),
        forca: c.nova ? forcaSenha(c.nova) : null,
        navTxt: perm === 'granted' ? 'Ativados neste navegador.' : perm === 'default' ? 'Ainda não ativados neste navegador.' : perm === 'denied' ? 'Bloqueados nas permissões do navegador.' : 'Este navegador não permite avisos.',
        emailTrava: !R.avisosEmail, emailTravaTxt: 'Avisos por e-mail fazem parte do plano Profissional. Os e-mails de pagamento e do plano continuam chegando.',
        sinoTrava: !R.avisosTodos, sinoTravaTxt: 'No seu plano o sino avisa só quando a matéria-prima chega ao mínimo. Os outros avisos são liberados no plano Profissional.',
        margemTrava: !R.margem, margemLivre: !!R.margem,
        pvMain: pv === 'main', pvSub: pv !== 'main', pvHistorico: pv === 'historico', pvDetalhes: pv === 'detalhes', pvCancelar: pv === 'cancelar',
        planoRotulo: cancelado ? 'ASSINATURA CANCELADA' : trial ? 'TESTE GRÁTIS' : ativo ? 'PLANO ATUAL' : 'PLANO VENCIDO',
        planoNome: trial || !cur ? 'Teste grátis' : cur.nome,
        planoPreco: trial || !cur ? 'Só o básico, sem cobrança' : `${brl(valorMes)} / ${s.plan.ciclo === 'anual' ? 'ano' : 'mês'}`,
        planoSub: cancelado ? `Cancelada em ${dia(s.plan.canceladoEm)} · recursos desligados` : trial ? `Termina em ${dia(fim)}` : s.plan.ate ? `${ativo ? 'Válido até' : 'Venceu em'} ${dia(s.plan.ate)}` : '',
        planoSubCor: cancelado || vencido ? 'var(--redFg)' : 'var(--ink3)',
        planoBtn: trial || cancelado ? 'Assinar um plano' : ativo ? 'Renovar ou mudar de plano' : 'Renovar plano',
        planoBtnSub: trial || cancelado ? 'Libera os recursos na hora, com Pix ou cartão' : 'Compare os planos e preços',
        qtdPag: String((s.plan.cobrancas || []).length),
        podeCancelar: ativo,
        semCobrancas: !(s.plan.cobrancas || []).length,
        detTitulo: `O que está liberado · ${nomeNivel}`,
        planoCurto: cur ? cur.nome : '',
        cancelTxt: 'Os recursos do plano são desligados assim que você confirmar. Seus dados ficam guardados e voltam a funcionar quando você assinar de novo.',
        cancelBtn: 'Cancelar assinatura',
        exportTxt: admin ? 'Um arquivo JSON com tudo da empresa: matéria-prima, produtos, pedidos, produção, equipe e pagamentos. As chaves das lojas não são incluídas.' : 'Um arquivo JSON com os dados da empresa que você pode ver.',
        relTrava: !R.relatorios,
        excTitulo: titular ? 'Excluir a conta da empresa' : 'Excluir minha conta',
        excTxt: titular ? 'Apaga a empresa e tudo dela: produtos, matéria-prima, pedidos, produção, lojas conectadas e o acesso de toda a equipe. Não dá para desfazer.' : 'Apaga só o seu acesso. Os dados da empresa continuam com o administrador.',
        excBtn: titular ? 'Excluir empresa e todos os dados' : 'Excluir minha conta',
      },
      ctPerfil: sec === 'perfil', ctSeguranca: sec === 'seguranca', ctNotif: sec === 'notificacoes', ctAparencia: sec === 'aparencia', ctEmpresa: sec === 'empresa', ctPlano: sec === 'plano', ctDados: sec === 'dados',
      pickFoto: this.pickFoto, removerFoto: () => this.call('DELETE', '/perfil/foto'),
      salvarPerfilCt: this.salvarPerfilCt, trocarSenhaCt: this.trocarSenhaCt, encerrarSessoes: this.encerrarSessoes, salvarEmpresaCt: this.salvarEmpresaCt, exportarDados: this.exportarDados, excluirConta: this.excluirConta,
      cancelarAssinatura: this.cancelarAssinatura,
      ctHistorico: irPv('historico'), ctDetalhes: irPv('detalhes'), ctCancelar: irPv('cancelar'), ctVoltarPlano: () => this.setState(x => ({ ct: { ...x.ct, pv: 'main', cancSenha: '' } })),
      ctInfos: [{ ico: ICO.entrar, k: 'Último acesso', v: quando(p.ultimoLogin) }, { ico: ICO.chave, k: 'Senha alterada', v: p.senhaAlteradaEm ? quando(p.senhaAlteradaEm) : 'Nunca' }, { ico: ICO.relogio, k: 'Conta criada', v: quando(p.desde) }],
      ctPrefs: [['emailPedidos', 'Pedidos das lojas', 'Novos pedidos e cancelamentos vindos das lojas conectadas.', true], ['emailPagamentos', 'Pagamentos e plano', 'Confirmação de pagamento e avisos do plano.', false], ['emailLojas', 'Problemas nas lojas', 'Quando uma loja conectada deixa de responder.', true], ['emailEquipe', 'Equipe', 'Quando alguém aceita um convite.', true], ['emailVencimentos', 'Vencimentos', 'Avisos sobre prazos de pedidos e validade de lotes.', true]]
        .filter(([k]) => admin || ['emailPedidos', 'emailVencimentos'].includes(k))
        .map(([k, label, sub, pago]) => { const travado = pago && !R.avisosEmail; const on = prefs[k] ?? ['emailPagamentos', 'emailVencimentos'].includes(k); return tog(on && !travado, { label, sub, op: travado ? 0.5 : 1,
          onClick: () => travado ? this.pushToast('info', 'Disponível no plano Profissional', 'Avisos por e-mail são liberados a partir do plano Profissional.', { label: 'Ver planos', onClick: () => this.setState({ plansOpen: true }) }) : this.call('PUT', '/perfil/preferencias', { [k]: !on }, null, { free: true }) }); }),
      ctAlertas: [['novos', 'Novo pedido recebido da loja'], ['comprar', 'Matéria-prima chegar ao mínimo'], ['atraso', 'Pedido atrasado ou vencendo'], ['pronto', 'Pedido pronto para envio'], ['interno', 'Estoque interno com fila aguardando'], ['margem', 'Produto com margem abaixo do mínimo']]
        .map(([k, label]) => { const travado = k !== 'comprar' && !R.avisosTodos; const on = !travado && (s.settings.alerts || {})[k] !== false; return tog(on, { label, op: travado ? 0.5 : 1, lock: travado ? lockTxt('avisosTodos') : '',
          onClick: () => travado ? this.pushToast('info', 'Disponível no plano Profissional', 'Este aviso é liberado a partir do plano Profissional.', { label: 'Ver planos', onClick: () => this.setState({ plansOpen: true }) }) : this.call('PUT', '/empresa/config', { alerts: { ...s.settings.alerts, [k]: !on }, silencioso: true }, null, { free: true }) }); }),
      ctTemas: [['auto', 'Sistema', '#EDEEED', '#fff', 'linear-gradient(90deg,#F4F4F2 50%,#1C1C1E 50%)'], ['light', 'Claro', '#D9D9D6', '#fff', '#F4F4F2'], ['dark', 'Escuro', '#3A3A3C', '#2C2C2E', '#1C1C1E']]
        .map(([id, nome, c1, c2, bg]) => { const on = (s.theme || 'auto') === id; return { nome, c1, c2, bg, on, peso: on ? 600 : 400, ring: on ? '0 0 0 2.5px #0A84FF' : 'inset 0 0 0 1px var(--line)', onClick: () => this.setTema(id) }; }),
      ctTutorial: () => { this.setState({ modal: null, ct: null }); this.startTour(); },
      ctSegs: SEGS.map(g => { const on = c.segmento === g[0]; return { nome: g[1], onClick: () => this.setState(x => ({ ct: { ...x.ct, segmento: g[0] } })), border: on ? '#1E2F5E' : 'var(--line)', bg: on ? 'var(--brBg)' : 'var(--surf)', color: on ? 'var(--brFg)' : 'var(--ink)' }; }),
      ctDestinos: [['perguntar', 'Perguntar o destino', 'Abre a janela para manter no interno ou liberar'], ['manter', 'Manter no estoque interno', 'Libera depois, pela aba Produtos'], ['liberar', 'Liberar automaticamente', 'Abate a fila e o excedente vai para vendas']]
        .map(([id, label, sub]) => { const on = c.destino === id; return { label, sub, radio: on ? '#0A84FF' : 'var(--line3)', dot: on ? '#0A84FF' : 'transparent', onClick: () => this.setState(x => ({ ct: { ...x.ct, destino: id } })) }; }),
      ctVerPlanos: () => this.setState({ modal: null, ct: null, plansOpen: true }),
      ctCobrancas: (s.plan.cobrancas || []).map(x => { const pl = PLANS.find(y => y.id === x.plano) || { nome: x.plano }; const est = x.status === 'estornada'; return {
        titulo: `Plano ${pl.nome} · ${x.ciclo}`, sub: `${quando(x.pago || x.criado)}${x.metodo ? ' · ' + (metodoTxt[x.metodo] || x.metodo) : ''}`, valor: brl(x.valor / 100),
        status: est ? 'Estornado' : 'Pago', chipBg: est ? 'var(--orBg)' : 'var(--grBg)', chipColor: est ? 'var(--orFg)' : 'var(--grFg)' }; }),
      ctRecursos: [
        medidor('Usuários', uso.usuarios || 1, lim.usuarios),
        medidor('Itens de matéria-prima', uso.materiais || 0, lim.materiais),
        medidor('Produtos', uso.produtos || 0, lim.produtos),
        lim.lojas === 0 ? { label: 'Lojas conectadas', v: '', cor: '', barra: '', barraCor: '', lock: lockTxt('lojas') } : medidor('Lojas conectadas', uso.lojas || 0, lim.lojas),
        { label: 'Histórico de produção', v: R.historicoDias === null ? 'Completo' : `Últimos ${R.historicoDias} dias`, cor: 'var(--ink2)', barra: '', barraCor: '', lock: '' },
        recurso('Margem mínima e preço sugerido', R.margem, 'margem'),
        recurso('API própria', R.api, 'api'),
        recurso('Avisos por e-mail', R.avisosEmail, 'avisosEmail'),
        recurso('Relatórios em planilha', R.relatorios, 'relatorios'),
      ],
      ctPerdas: perdas,
      ctRelatorios: [['pedidos', 'Pedidos', 'Todos os pedidos com cliente, itens, valores e situação'], ['producao', 'Produção', 'Cada produção registrada, com quantidade e custo'], ['estoque', 'Estoque', 'Matéria-prima e produtos com saldo e valor']]
        .map(([tipo, label, sub]) => ({ label, sub, op: R.relatorios ? 1 : 0.5, onClick: () => R.relatorios ? this.baixarRelatorio(tipo) : this.setState({ modal: null, ct: null, plansOpen: true }) })),
    };
  }

  // ---- Checkout ----
  iniciarPollCob(id) {
    clearInterval(this._ckPoll);
    let n = 0;
    this._ckPoll = setInterval(() => {
      const co = this.state.co;
      if (!co || co.fase !== 'aguardando' || ++n > 400) return clearInterval(this._ckPoll);
      this.call('GET', `/plano/cobrancas/${id}`, undefined, r => this.atualizarCob(r.cobranca), { free: true, silent: true });
    }, 3000);
  }
  atualizarCob(cob) {
    if (!cob || !this.state.co) return;
    if (cob.status === 'paga') { clearInterval(this._ckPoll); this.setState(x => ({ co: { ...x.co, cob, fase: 'sucesso' } })); return; }
    if (cob.status === 'expirada' || cob.status === 'cancelada') {
      clearInterval(this._ckPoll);
      this.setState(x => ({ co: { ...x.co, cob: null, fase: 'form' } }));
      return this.pushToast('info', cob.status === 'expirada' ? 'O Pix expirou' : 'Pagamento cancelado', 'Gere um novo código para pagar.');
    }
    this.setState(x => ({ co: { ...x.co, cob } }));
  }
  fecharCheckout = () => { clearInterval(this._ckPoll); this.setState({ co: null }); };

  checkoutVals(s) {
    const co = s.co;
    const vazio = { checkoutOpen: false, ckMain: false, ckSucesso: false, ckForm: false, ckPix: false, ck: {}, ckCiclos: [], ckMetodos: [], ckFeatures: [], ckPassos: [], ckRecibo: [], setCo: {}, ckF: {} };
    if (!co || s.loggedOut) return vazio;
    const p = PLANS.find(x => x.id === co.planId);
    const anual = co.ciclo === 'anual', fase = co.fase || 'form', cob = co.cob;
    const total = anual ? p.mensal * 10 : p.mensal, cheio = anual ? p.mensal * 12 : p.mensal;
    const teste = (s.plan.pagamento || 'abacatepay') === 'simulado' || !!(cob && cob.teste);
    const pix = co.metodo === 'pix', bloqueado = fase !== 'form';
    const fmt = v => brl(v);
    const fields = {}; ['nome', 'email', 'cpfCnpj', 'celular'].forEach(k => { fields[k] = e => { const val = e.target.value; this.setState(x => ({ co: { ...x.co, f: { ...x.co.f, [k]: val } } })); }; });
    const ate = (cob && cob.planoAte) || s.plan.ate;
    const ateTxt = ate ? new Date(ate).toLocaleDateString('pt-BR') : '';
    const expira = cob && cob.pix && cob.pix.expiraEm ? new Date(cob.pix.expiraEm) : null;
    return {
      checkoutOpen: true, ckSucesso: fase === 'sucesso', ckMain: fase !== 'sucesso', ckForm: fase === 'form', ckPix: fase === 'aguardando', setCo: fields, ckF: co.f || {},
      closeCheckout: this.fecharCheckout, confirmCheckout: this.confirmCheckout,
      ck: {
        nome: `Plano ${p.nome}`, pix, cartao: !pix, cicloOp: bloqueado ? 0.6 : 1,
        item: anual ? 'Assinatura anual' : 'Assinatura mensal', itemValor: fmt(cheio),
        desconto: anual ? '−' + fmt(cheio - total) : '', total: fmt(total),
        teste, docLabel: !pix && s.plan.chaveCartao ? 'CPF ou CNPJ' : 'CPF ou CNPJ (opcional)', celLabel: !pix && s.plan.chaveCartao ? 'Celular' : 'Celular (opcional)',
        cartaoNaTela: !pix && !!s.plan.chaveCartao, cartaoSimulado: !pix && s.plan.pagamento === 'simulado', centavos: Math.round(total * 100),
        btn: co.enviando ? 'Gerando pagamento…' : pix ? 'Assinar com Pix' : 'Assinar com cartão', btnOp: co.enviando ? 0.6 : 1,
        nota: pix ? 'Um código QR será exibido para você escanear e concluir sua compra.' : s.plan.chaveCartao ? 'Os dados do cartão vão direto para a AbacatePay. Nós nunca vemos nem guardamos o número.' : s.plan.pagamento === 'simulado' ? 'Cartão de exemplo, já preenchido para o teste.' : 'Você vai para a página segura da AbacatePay para digitar os dados do cartão. Nós nunca vemos nem guardamos o número.',
        termos: `A assinatura vale por ${anual ? '12 meses' : '1 mês'} a partir da confirmação e não renova sozinha: avisamos antes de vencer. Você pode cancelar quando quiser em Configurações › Plano e cobrança; ao cancelar, os recursos do plano são desligados na hora.`,
        renovacao: anual ? `Equivale a ${fmt(p.mensal * 10 / 12)} por mês. Cobrança única de ${fmt(total)} para 12 meses.` : `Cobrança de ${fmt(total)} para 1 mês de uso.`,
        pixTitulo: cob && cob.metodo === 'cartao' ? 'Pagamento com cartão' : 'Pague com Pix',
        qr: cob && cob.pix && cob.pix.imagem ? cob.pix.imagem : '', semQr: !(cob && cob.metodo === 'cartao') && !(cob && cob.pix && cob.pix.imagem),
        esperaCartao: !!(cob && cob.metodo === 'cartao'),
        cartaoTitulo: teste ? 'Pagamento de teste' : 'Cartão em análise',
        cartaoTxt: teste ? 'Nenhum valor é cobrado. Use “Simular pagamento” para confirmar.' : 'Assim que a AbacatePay confirmar o cartão, o plano é ativado.',
        semQrTxt: 'No ambiente de teste não há QR Code real. Use “Simular pagamento” para confirmar.',
        codigo: cob && cob.pix && cob.pix.codigo && !/SIMULADO/.test(cob.pix.codigo) ? cob.pix.codigo : '',
        expira: expira ? `O código vale até ${expira.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}. Esta tela atualiza sozinha quando o pagamento cair.` : 'Esta tela atualiza sozinha quando o pagamento for confirmado.',
        podeSimular: teste,
        sucessoTxt: `Seu plano ${p.nome} está ativo e todos os recursos dele já foram liberados. O recibo foi enviado para ${co.f.email}.`,
      },
      ckRecibo: [{ k: 'Plano', v: `${p.nome} · ${anual ? 'anual' : 'mensal'}` }, { k: 'Valor pago', v: fmt(total) }, { k: 'Forma de pagamento', v: cob && cob.metodo === 'cartao' ? 'Cartão' : 'Pix' }].concat(ateTxt ? [{ k: 'Válido até', v: ateTxt }] : []),
      ckCiclos: [['mensal', 'Mensal', ''], ['anual', 'Anual', '2 meses grátis']].map(([id, label, badge]) => { const on = co.ciclo === id; return {
        label, badge, bg: on ? 'var(--ink)' : 'transparent', color: on ? 'var(--bg1)' : 'var(--ink2)', shadow: 'none', cursor: bloqueado ? 'default' : 'pointer',
        onClick: () => { if (!bloqueado) this.setState(x => ({ co: { ...x.co, ciclo: id }, ciclo: id })); } }; }),
      ckMetodos: [['cartao', 'Cartão', 'Crédito, Visa e Mastercard'], ['pix', 'Pix', 'Aprovação na hora']].map(([id, label, sub]) => { const on = co.metodo === id; return {
        label, sub, pix: id === 'pix', cartao: id === 'cartao', border: on ? 'var(--ink)' : 'transparent', bg: on ? 'var(--surf)' : 'var(--soft)', op: on ? 1 : 0.85,
        onClick: () => this.setState(x => ({ co: { ...x.co, metodo: id } })) }; }),
      ckFeatures: p.features.map((t, i) => ({ t, ico: FEAT_ICO[i % FEAT_ICO.length] })),
      ckPassos: cob && cob.metodo === 'cartao' ? [{ n: 1, t: 'O cartão vai direto para a AbacatePay.' }, { n: 2, t: 'O banco confirma a compra.' }, { n: 3, t: 'O plano é ativado aqui sozinho.' }] : [{ n: 1, t: 'Abra o app do seu banco e escolha pagar com Pix.' }, { n: 2, t: 'Leia o QR Code ou cole o código copia e cola.' }, { n: 3, t: 'Confirme o pagamento. O plano é ativado aqui sozinho.' }],
      ckCopiar: () => this.copy(cob.pix.codigo, 'Código Pix'),
      ckVerificar: () => cob && this.call('GET', `/plano/cobrancas/${cob.id}`, undefined, r => { this.atualizarCob(r.cobranca); if (r.cobranca.status === 'pendente') this.pushToast('info', 'Ainda não recebemos', 'Pode levar alguns segundos depois de pagar. Esta tela atualiza sozinha.'); }),
      ckSimular: () => cob && this.call('POST', `/plano/cobrancas/${cob.id}/simular`, {}, r => this.atualizarCob(r.cobranca)),
      ckTrocar: () => { clearInterval(this._ckPoll); if (cob) this.call('DELETE', `/plano/cobrancas/${cob.id}`, undefined, null, { free: true, silent: true }); this.setState(x => ({ co: { ...x.co, fase: 'form', cob: null } })); },
      ckConcluir: () => { clearInterval(this._ckPoll); this.setState({ co: null, plansOpen: false }); },
    };
  }

  setter(key) {
    const s = this.state[key] || {};
    const out = {};
    Object.keys(s).forEach(f => { out[f] = e => { const v = e.target.value; this.setState(st => ({ [key]: { ...st[key], [f]: v } })); }; });
    return out;
  }

  renderVals() {
    const s = this.state;
    const go = t => () => this.setState({ tab: t });
    const prod = id => s.products.find(p => p.id === id);
    const filaOf = id => this.queue(s.orders, id).reduce((a, o) => a + o.qtd - o.atend, 0);
    const fila = this.queue(s.orders);
    const filaTotal = fila.reduce((a, o) => a + o.qtd - o.atend, 0);
    const internoTotal = s.products.reduce((a, p) => a + p.interno, 0);
    const liberadoTotal = s.products.reduce((a, p) => a + p.liberado, 0);
    const comprar = s.materials.filter(m => m.qtd <= m.min);
    const matValorN = s.materials.reduce((a, m) => a + m.qtd * m.custo, 0);
    const [mvMain, mvDec] = brl(matValorN).replace('R$', '').trim().split(',');

    const papel = s.profile.papel || 'admin';
    const ok = VISIVEL[papel] || VISIVEL.admin;
    const tabDefs = TABS.filter(([id]) => ok.includes(id));
    const tab = ok.includes(s.tab) ? s.tab : 'painel';
    const isAdmin = papel === 'admin', podeProduzir = papel !== 'vend', podePedido = papel !== 'prod', verCustos = !!s.visao.custos;
    const badges = { producao: filaTotal || '', materia: comprar.length || '' };

    // Shipped orders too old to be listed still count in the totals.
    const arq = s.ordersArq || { n: 0, qtd: 0, atend: 0, feitos: 0 };
    const totQ = s.orders.reduce((a, o) => a + o.qtd, arq.qtd), totA = s.orders.reduce((a, o) => a + o.atend, arq.atend);
    const g1 = totQ ? totA / totQ : 0;
    const done = s.orders.filter(o => o.atend >= o.qtd).length + arq.feitos;
    const g2 = s.orders.length + arq.n ? done / (s.orders.length + arq.n) : 0;

    const cd = s.chartDados, usaCd = !!cd;
    const valores = usaCd ? cd.valores : s.daily;
    const max = Math.max(...valores, 1);
    const days = usaCd ? cd.dias.map(x => new Date(x + 'T12:00:00')) : s.daily.map((v, i) => { const d = new Date(T0); d.setDate(d.getDate() - (s.daily.length - 1 - i)); return d; });
    const tot = valores.reduce((a, b) => a + b, 0).toLocaleString('pt-BR');
    const fmtCurto = d => d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '');
    const emHistorico = usaCd && cd.fim !== s.hoje;
    const maxDias = recursosDe(s).historicoDias ?? Infinity;
    const diasAtual = s.chartDias || 12;
    const podeVoltar = usaCd ? cd.podeVoltar : maxDias > 12;
    const podeAvancar = emHistorico;
    const chartPills = [7, 12, 30].map(n => ({ label: String(n), bg: diasAtual === n ? 'var(--surf)' : 'transparent', opacity: n <= maxDias ? 1 : 0.4, onClick: () => { if (n <= maxDias) this.chartPeriodo(n); } }));

    const prazoChip = o => {
      const d = dUntil(o.prazo);
      if (d < 0) return { chip: `Atrasado ${-d}d`, chipBg: 'var(--redBg)', chipColor: 'var(--redFg)' };
      if (d === 0) return { chip: 'Vence hoje', chipBg: 'var(--orBg)', chipColor: 'var(--orFg)' };
      if (d <= 2) return { chip: `Em ${d} dia${d > 1 ? 's' : ''}`, chipBg: 'var(--orBg)', chipColor: 'var(--orFg)' };
      return { chip: `Em ${d} dias`, chipBg: 'var(--soft)', chipColor: 'var(--ink2)' };
    };
    const filaProds = s.products.filter(p => filaOf(p.id) > 0);
    const destList = fila.filter(o => s.filaFilter === 'todos' || o.prod === s.filaFilter);

    const ex = this.extraVals(s);
    const r = {
      ...ex,
      tabs: tabDefs.map(([id, label]) => ({ id, label, badge: badges[id] || '', onClick: go(id), bg: tab === id ? 'var(--surf)' : 'var(--chip)', shadow: tab === id ? '0 1px 2px rgba(0,0,0,.06)' : 'none' })),
      ...(() => {
        const GRUPO = { painel: 'Operação', producao: 'Operação', pedidos: 'Operação', materia: 'Estoque', produtos: 'Estoque', integracoes: 'Conexões' };
        const aberto = s.sideOpen !== false;
        const CURTO = { materia: 'Insumos', integracoes: 'Lojas' };
        const teto = n => n > 99 ? '99+' : n || '';
        const badgesSide = { producao: teto(filaTotal), materia: teto(comprar.length) };
        let ultimo = null;
        const sideItems = tabDefs.map(([id, label], i) => { const g = GRUPO[id]; const item = { id, label, curto: CURTO[id] || label, grupo: g, grupoIni: g !== ultimo, sep: g !== ultimo && i > 0, badge: badgesSide[id] || '', badgeCls: id === 'materia' ? 'alerta' : '', cls: tab === id ? 'on' : '', onClick: () => { go(id)(); window.scrollTo(0, 0); }, isPainel: id === 'painel', isProducao: id === 'producao', isPedidos: id === 'pedidos', isMateria: id === 'materia', isProdutos: id === 'produtos', isIntegracoes: id === 'integracoes' }; ultimo = g; return item; });
        return { sideItems, toggleSide: this.toggleSide, sideW: aberto ? '232px' : '68px', sideCls: aberto ? '' : 'mini' };
      })(),
      isPainel: tab === 'painel', isProducao: tab === 'producao', isPedidos: tab === 'pedidos', isMateria: tab === 'materia', isProdutos: tab === 'produtos', isIntegracoes: tab === 'integracoes',
      isAdmin, podeProduzir, podePedido,
      ...this.kanbanVals(s, papel, prod),
      goProducao: go('producao'), goMateria: go('materia'), goPedidos: go('pedidos'),
      hasAlert: comprar.length > 0, alertTitle: comprar.length ? `Comprar: ${comprar.map(m => m.nome).join(', ')}` : 'Sem alertas',
      stats: s.stats, internoTotal, liberadoTotal, filaTotal,
      g1dash: `${g1 * L} ${L}`, g1pct: Math.round(g1 * 100), atendTxt: totA.toLocaleString('pt-BR'), pedidoTxt: totQ.toLocaleString('pt-BR'),
      g2dash: `${g2 * 276.46} 276.46`, g2pct: Math.round(g2 * 100), doneCount: done, pendCount: s.orders.length + arq.n - done,
      kpis: papel === 'vend' ? [
        { label: 'Liberado para venda', pre: '', main: String(liberadoTotal), sub: ' un', note: `${s.products.length} produtos`, noteColor: 'var(--ink3)', onClick: go('produtos') },
        { label: 'Prontos para envio', pre: '', main: String(s.orders.filter(o => o.atend >= o.qtd && !o.enviado).length), sub: ' pedidos', note: 'Aguardando envio', noteColor: 'var(--ink3)', onClick: go('pedidos') },
        { label: 'Unidades na fila', pre: '', main: String(filaTotal), sub: ' un', note: `${fila.length} pedidos aguardando`, noteColor: 'var(--ink3)', onClick: go('pedidos') },
      ] : [
        verCustos ? { label: 'Valor em matéria-prima', pre: 'R$ ', main: mvMain, sub: ',' + mvDec, note: `${s.materials.length} itens em estoque`, noteColor: 'var(--ink3)', onClick: go('materia') } : { label: 'Itens de matéria-prima', pre: '', main: String(s.materials.length), sub: ' itens', note: 'Cadastrados no estoque', noteColor: 'var(--ink3)', onClick: go('materia') },
        { label: 'Itens para comprar', pre: '', main: String(comprar.length), sub: ` / ${s.materials.length}`, note: comprar.map(m => m.nome).join(', ') || 'Tudo acima do mínimo', noteColor: comprar.length ? 'var(--redFg)' : 'var(--ink3)', onClick: go('materia') },
        { label: 'Unidades na fila', pre: '', main: String(filaTotal), sub: ' un', note: `${fila.length} pedidos aguardando`, noteColor: 'var(--ink3)', onClick: go('producao') },
      ],
      chartTotal: { main: tot.slice(0, 1), sub: tot.slice(1) + ' un' },
      chartPills, chartPrev: () => this.chartNavegar(-1), chartNext: () => this.chartNavegar(1),
      chartPrevOp: podeVoltar ? 1 : 0.35, chartNextOp: podeAvancar ? 1 : 0.35,
      rangeLabel: emHistorico ? `${fmtCurto(days[0])} – ${fmtCurto(days[days.length - 1])}` : `Últimos ${valores.length} dias`,
      endLabel: emHistorico ? fmtCurto(days[days.length - 1]) : 'Hoje',
      chartVazio: valores.every(v => !v), barGap: valores.length > 12 ? '1%' : '2.5%',
      bars: valores.map((v, i) => { const t = !emHistorico && i === valores.length - 1; return { v, tem: v > 0, h: (v / max * 100) + '%', bg: t ? '#1E2F5E' : '#E6E6E4', title: `${days[i].toLocaleDateString('pt-BR')} · ${v} un` }; }),
      firstDay: days[0].toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
      feed: s.movs.slice(0, 30),
      matBars: s.materials.map(m => { const cap = Math.max(m.min * 2.5, m.qtd, 1); return { nome: m.nome, qtd: fq(m.qtd), un: m.un, h: Math.min(100, m.qtd / cap * 100) + '%', minPos: (m.min / cap * 100) + '%', bg: m.qtd <= m.min ? '#E5484D' : '#1E2F5E' }; }),

      filaPedidos: fila.length, atrasados: fila.filter(o => dUntil(o.prazo) < 0).length,
      filaMini: filaProds.map(p => ({ nome: p.nome, fila: filaOf(p.id) })),
      proximo: fila[0] ? { data: fd(fila[0].prazo), cliente: `${fila[0].cliente} · ${fila[0].qtd - fila[0].atend} ${prod(fila[0].prod).nome}` } : { data: '—', cliente: 'Fila vazia' },
      faltaTotal: s.products.reduce((a, p) => a + Math.max(0, filaOf(p.id) - p.interno), 0),
      filaRows: s.products.map(p => { const f = filaOf(p.id); return { nome: p.nome, fila: f, interno: p.interno, falta: Math.max(0, f - p.interno), w: (f ? Math.min(100, p.interno / f * 100) : 100) + '%' }; }),
      filaFilters: [{ id: 'todos', label: 'Todos' }, ...filaProds.map(p => ({ id: p.id, label: p.nome }))].map(f => ({ label: f.label, onClick: () => this.setState({ filaFilter: f.id }), bg: s.filaFilter === f.id ? 'var(--surf)' : 'transparent' })),
      destRows: destList.map(o => ({ id: o.id, cliente: o.cliente, produto: prod(o.prod).nome, falta: o.qtd - o.atend, qtd: o.qtd, prazo: fd(o.prazo), ...prazoChip(o) })),
      noDest: destList.length === 0,
      histJanela: (d => d ? `últimos ${d} dias` : '')(recursosDe(s).historicoDias),
      logRows: s.prodLog.slice(0, 8).map(l => ({ ...l, produto: prod(l.prod).nome, data: fd(l.data) })),
      openProd: this.openProd,

      filters: [['fila', 'Na fila'], ['prontos', 'Prontos p/ envio'], ['enviados', 'Enviados'], ['todos', 'Todos']].map(([id, label]) => ({ label, onClick: () => this.setState({ filter: id }), bg: s.filter === id ? 'var(--surf)' : 'transparent' })),
      pedidosAntigos: arq.n && (s.filter === 'todos' || s.filter === 'enviados') ? `${arq.n} pedidos enviados mais antigos não aparecem na lista. Eles continuam guardados e saem na exportação dos dados.` : '',
      orderRows: (s.filter === 'fila' ? fila : s.orders.filter(o => s.filter === 'todos' || (s.filter === 'prontos' ? o.atend >= o.qtd && !o.enviado : !!o.enviado)).slice().reverse()).map(o => {
        const isDone = o.atend >= o.qtd;
        const st = o.enviado ? ['Enviado', 'var(--track)', 'var(--ink2)'] : isDone ? ['Pronto p/ envio', 'var(--brBg)', 'var(--brFg)'] : o.atend > 0 ? ['Parcial', 'var(--orBg)', 'var(--orFg)'] : ['Na fila', 'var(--soft)', 'var(--ink2)'];
        const late = !isDone && dUntil(o.prazo) < 0;
        return { ...o, produto: prod(o.prod).nome, canShip: isDone && !o.enviado, onShip: () => this.ship(o), canEditar: !o.enviado && podePedido, onEdit: () => this.openEditPedido(o), criadoTxt: fd(o.criado) + (o.canal ? ' · via ' + o.canal : ''), prazoTxt: fd(o.prazo), prazoColor: late ? 'var(--redFg)' : 'var(--ink)', prazoRelColor: late ? 'var(--redFg)' : 'var(--ink3)', prazoRel: o.enviado ? 'enviado' : isDone ? 'pronto' : (d => d < 0 ? `atrasado ${-d}d` : d === 0 ? 'vence hoje' : `em ${d} dia${d > 1 ? 's' : ''}`)(dUntil(o.prazo)), w: (o.atend / o.qtd * 100) + '%', status: st[0], chipBg: st[1], chipColor: st[2] };
      }),
      openPedido: this.openPedido,

      matValor: verCustos ? { main: mvMain, sub: ',' + mvDec } : { main: '—', sub: '' }, matCount: s.materials.length,
      comprarCount: comprar.length, comprarColor: comprar.length ? 'var(--redFg)' : 'var(--ink)', comprarNomes: comprar.map(m => m.nome).join(', ') || 'Tudo acima do mínimo',
      matRows: s.materials.map(m => { const low = m.qtd <= m.min; return {
        nome: m.nome, tipo: tipoOf(m.un), un: m.un, qtd: fq(m.qtd), min: m.min, custo: verCustos ? brl(m.custo) : '—', valor: verCustos ? brl(m.qtd * m.custo) : '—',
        status: low ? 'Comprar' : 'OK', chipBg: low ? 'var(--redBg)' : 'var(--brBg)', chipColor: low ? 'var(--redFg)' : 'var(--brFg)',
        onMin: e => { const v = parseFloat(e.target.value); const min = isNaN(v) || v < 0 ? 0 : v; this.setState(x => ({ materials: x.materials.map(y => y.id === m.id ? { ...y, min } : y) })); this.debounced('min-' + m.id, () => this.call('PUT', `/materiais/${m.id}/minimo`, { min }, null, { free: true })); },
        entQtd: s.entQtd[m.id] ?? (m.un === 'un' ? 60 : 10), onQtd: e => { const v = e.target.value; this.setState(x => ({ entQtd: { ...x.entQtd, [m.id]: v } })); }, onEntrada: () => this.entrada(m), onEdit: () => this.editMaterial(m),
      }; }),
      openMaterial: this.openMaterial,

      vendasTxt: brl(s.vendas),
      prodRows: s.products.map(p => ({
        nome: p.nome, preco: brl(p.preco), custo: ex.prodCost[p.id].custo, margem: ex.prodCost[p.id].margem, margemColor: ex.prodCost[p.id].color, margemAviso: ex.prodCost[p.id].aviso, onEdit: () => this.openProduto(p), interno: p.interno, liberado: p.liberado, fila: filaOf(p.id),
        canRelease: (p.disponivelInterno ?? p.interno) > 0 && podeProduzir, noRelease: !((p.disponivelInterno ?? p.interno) > 0 && podeProduzir), onRelease: () => this.openRelease(p),
        canEdit: podeProduzir, showCusto: verCustos, canSell: podePedido, noSell: !podePedido,
        saleQtd: s.saleQtd[p.id] ?? 1, onQtd: e => { const v = e.target.value; this.setState(x => ({ saleQtd: { ...x.saleQtd, [p.id]: v } })); }, onSell: () => this.sell(p),
        sellBg: p.liberado > 0 ? '#1E2F5E' : 'var(--line)', sellColor: p.liberado > 0 ? '#fff' : 'var(--ink3)',
      })),

      mProd: s.modal === 'prod' && !!s.pf, mDestino: s.modal === 'destino' && !!s.df, mPedido: s.modal === 'pedido' && !!s.of, mMaterial: s.modal === 'material' && !!s.mf,
      closeModal: () => {
        if (s.tour !== null && this.tourList()[s.tour].open) return;
        if (s.onb && s.onb.step === 'queue') {
          const rest = s.onb.queue.slice(1);
          if (rest.length) { this.setState({ onb: { ...s.onb, queue: rest }, modal: null }); setTimeout(() => this.openInteg(rest[0]), 0); }
          else { this.setState({ onb: null, modal: null }); this.tourGo(0); }
          return;
        }
        this.setState({ modal: null });
      }, stop: e => e.stopPropagation(),
      keepInterno: this.keepInterno, releaseProd: this.releaseProd, registerProd: this.registerProd, createOrder: this.createOrder, addMaterial: this.addMaterial,
      toasts: s.toasts.map(t => ({ ...t, vivo: !t.fora, ehOk: t.kind === 'ok', ehErro: t.kind === 'err', ehInfo: t.kind !== 'ok' && t.kind !== 'err', classe: 'ntf ' + (t.kind === 'err' ? 'erro' : t.kind === 'ok' ? 'ok' : 'info'), temAcao: !!t.acao, botao: t.acao ? t.acao.label : t.kind === 'err' ? 'Entendi' : t.kind === 'ok' ? 'Certo' : 'Ok', onClose: () => this.dismiss(t.id), acaoClick: () => { if (t.acao) t.acao.onClick(); this.dismiss(t.id); } })),
    };

    if (s.pf) {
      const q = parseInt(s.pf.qtd) || 0;
      const cons = this.consumo(s.pf.prod, q);
      const short = cons.filter(c => c.short);
      const f = filaOf(s.pf.prod);
      Object.assign(r, {
        pf: s.pf, setPf: this.setter('pf'), pfQtd: q,
        pfChips: s.products.map(p => ({ nome: p.nome, sub: filaOf(p.id) ? `${filaOf(p.id)} un na fila` : 'sem fila', onClick: () => this.setState(x => ({ pf: { ...x.pf, prod: p.id } })), ...seg(s.pf.prod === p.id) })),
        pfConsumo: cons.map(c => ({ nome: c.m.nome, need: fq(c.need), un: c.m.un, after: c.short ? 'insuficiente' : `${fq(c.m.qtd - c.need)} ${c.m.un}`, color: c.short ? 'var(--redFg)' : 'var(--ink)' })),
        pfShort: short.length > 0, pfShortMsg: short.map(c => `${c.m.nome}: faltam ${fq(c.need - c.m.qtd)} ${c.m.un}`).join(' · '),
        pfBtnBg: short.length || q <= 0 ? 'var(--ink3)' : '#1E2F5E',
        pfFilaInfo: f ? `${prod(s.pf.prod).nome}: ${f} un na fila em ${this.queue(s.orders, s.pf.prod).length} pedidos. Você escolhe o destino no próximo passo.` : `${prod(s.pf.prod).nome}: ninguém na fila. Ao liberar, vai para o estoque de vendas.`,
      });
    }
    if (s.df) {
      const p = prod(s.df.prod);
      const q = Math.max(0, Math.min(parseInt(s.df.qtd) || 0, p.interno));
      const { allocs, rest } = this.alloc(p.id, q);
      Object.assign(r, {
        df: s.df, dfMax: p.interno, dfRest: rest,
        setDfQtd: e => { const v = e.target.value; this.setState(x => ({ df: { ...x.df, qtd: v } })); },
        dfIntro: s.df.produced ? `${s.df.produced} un de ${p.nome} (Lote ${s.df.lote}) entraram no estoque interno. Deseja manter ou liberar para venda?` : `${p.nome} tem ${p.interno} un no estoque interno. Deseja liberar para venda?`,
        dfAllocs: allocs.map(a => ({ id: a.o.id, cliente: a.o.cliente, prazo: fd(a.o.prazo), take: a.take, depois: a.o.atend + a.take >= a.o.qtd ? 'completo' : `${a.o.atend + a.take}/${a.o.qtd}` })),
      });
    }
    if (s.of) {
      const p = prod(s.of.prod); const q = parseInt(s.of.qtd) || 0; const ja = s.of.id ? s.of.atend : 0; const take = Math.min(p.liberado, Math.max(0, q - ja));
      Object.assign(r, {
        of: s.of, setOf: this.setter('of'),
        ofTitle: s.of.id ? `Editar pedido #${s.of.id}` : 'Novo pedido', ofSub: s.of.id ? (ja ? `${ja} un já entregues · o produto não pode ser trocado.` : 'Altere os dados ou cancele o pedido.') : 'Sai primeiro do estoque liberado. O que faltar entra na fila de produção.', ofBtn: s.of.id ? 'Salvar alterações' : 'Criar pedido', ofEdit: !!s.of.id, cancelOrder: this.cancelOrder,
        ofChips: s.products.map(x => ({ nome: x.nome, sub: `${x.liberado} liberadas`, onClick: () => { if (s.of.id && ja && x.id !== s.of.prod) return this.pushToast('err', 'Produto não pode ser trocado', 'Este pedido já recebeu unidades.'); this.setState(y => ({ of: { ...y.of, prod: x.id } })); }, ...seg(s.of.prod === x.id) })),
        ofPreview: s.of.id ? (q < ja ? `Mínimo de ${ja} un (já entregues).` : `${ja} entregues · ${take} saem do estoque de vendas · ${Math.max(0, q - ja - take)} ficam na fila.`) : q <= 0 ? '' : take === q ? `${q} un saem do estoque de vendas agora.` : take ? `${take} un saem do estoque de vendas · ${q - take} entram na fila de produção.` : `Sem estoque liberado · ${q} un entram na fila de produção.`,
      });
    }
    if (s.mf) {
      Object.assign(r, {
        mf: s.mf, setMf: this.setter('mf'),
        ...(() => {
          const groups = [['Peso', [['kg', 'kg'], ['g', 'g']]], ['Volume', [['L', 'L'], ['ml', 'ml']]], ['Unidade', [['un', 'un'], ['cx', 'caixa'], ['pct', 'pacote']]], ['Medida', [['m', 'metro']]]];
          const cur = groups.find(g => g[1].some(u => u[0] === s.mf.un)) || groups[0];
          return {
            unitGroups: groups.map(g => ({ titulo: g[0], bg: g === cur ? 'var(--surf)' : 'transparent', shadow: g === cur ? '0 1px 2px rgba(0,0,0,.08)' : 'none', onClick: () => this.setState(x => ({ mf: { ...x.mf, un: g[1][0][0] } })) })),
            unitItems: cur[1].map(([u, label]) => ({ label, onClick: () => this.setState(x => ({ mf: { ...x.mf, un: u } })), ...chip(s.mf.un === u) })),
          };
        })(),
        mfTitle: s.mf.id ? 'Editar matéria-prima' : 'Novo item de matéria-prima', mfSub: s.mf.id ? 'Alterar o estoque atual registra um ajuste nas movimentações.' : 'Defina como o item é controlado e quando avisar para comprar.', mfBtn: s.mf.id ? 'Salvar alterações' : 'Adicionar item', mfEdit: !!s.mf.id, deleteMaterial: this.deleteMaterial,
        mfValor: brl((parseFloat(s.mf.qtd) || 0) * (parseFloat(s.mf.custo) || 0)),
        mfStatus: (s.mf.qtd === '' && s.mf.min === '') ? '' : (parseFloat(s.mf.qtd) || 0) <= (parseFloat(s.mf.min) || 0) ? 'Comprar' : 'OK',
        mfChipBg: (s.mf.qtd === '' && s.mf.min === '') ? 'transparent' : (parseFloat(s.mf.qtd) || 0) <= (parseFloat(s.mf.min) || 0) ? 'var(--redBg)' : 'var(--brBg)', mfChipColor: (s.mf.qtd === '' && s.mf.min === '') ? 'var(--ink3)' : (parseFloat(s.mf.qtd) || 0) <= (parseFloat(s.mf.min) || 0) ? 'var(--redFg)' : 'var(--brFg)',
      });
    }
    [['orderRows', 'pgPedidos', 'pedidos', 5, 'pedidos'], ['matRows', 'pgMat', 'mat', 5, 'itens'], ['prodRows', 'pgProd', 'prod', 5, 'produtos'], ['destRows', 'pgFila', 'fila', 5, 'pedidos'], ['logRows', 'pgLog', 'log', 4, 'lotes']].forEach(([lk, pk, key, size, noun]) => { const p = this.pag(key, r[lk], size, noun); r[lk] = p.items; r[pk] = p.pg; });
    return r;
  }
}
