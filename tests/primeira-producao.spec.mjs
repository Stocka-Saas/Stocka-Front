import { test, expect } from '@playwright/test';

test('cadastro com código, tutorial, baixa de matéria-prima e atualização do perfil', async ({ page }) => {
  await page.goto('/criar-conta');
  await page.getByLabel('Seu e-mail').fill('producao@stocka.test');
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  const codeNotice = page.getByText(/Seu código é \d{6}/);
  await expect(codeNotice).toBeVisible();
  const code = (await codeNotice.innerText()).match(/\d{6}/)[0];
  await page.getByLabel('Código', { exact: true }).fill(code);
  await page.getByRole('button', { name: 'Confirmar', exact: true }).click();
  await page.getByLabel('Seu nome').fill('Pessoa Teste');
  await page.getByLabel('Crie uma senha').fill('StockaTeste123');
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  await page.getByLabel('Nome da empresa').fill('Fábrica de teste');
  await page.getByRole('checkbox', { name: /Termos de uso/ }).check();

  const initialState = page.waitForResponse(r => r.url().endsWith('/api/estado') && r.ok());
  await page.getByRole('button', { name: 'Criar conta', exact: true }).click();
  await expect(page).toHaveURL(/\/app$/);
  const { estado } = await (await initialState).json();
  expect(estado).not.toHaveProperty('prodLog');
  expect(estado.ordersArq.n).toBe(0);
  const tour = page.locator('.tour-card');
  await expect(tour).toContainText('Sua primeira produção no Stocka');
  await expect(tour).toContainText('1 de 7');
  await page.getByRole('button', { name: 'Próximo', exact: true }).click();
  await page.getByRole('button', { name: /Novo item/ }).click();
  await expect(tour).toContainText('Salvar a matéria-prima');
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();
  await expect(tour).toContainText('Salvar a matéria-prima');
  await page.getByPlaceholder('Ex.: Leite condensado').fill('Farinha de teste');
  await page.getByLabel('Custo da matéria-prima').fill('8');
  await page.getByLabel('Estoque atual').fill('10');
  await page.getByLabel('Estoque mínimo').fill('1');
  await page.getByRole('button', { name: 'Adicionar item', exact: true }).click();

  await expect(tour).toContainText('Criar um produto');
  await page.getByRole('button', { name: /Novo produto/ }).click();
  await expect(tour).toContainText('Montar a ficha técnica');
  await page.getByPlaceholder('Ex.: Torta de limão').fill('Pão de teste');
  await page.getByLabel('Preço de venda').fill('12');
  await page.getByLabel('Quantidade de Farinha de teste por unidade').fill('0.5');
  await page.locator('[data-tour="prod-salvar"]').click();
  await expect(tour).toContainText('Registrar o primeiro lote');

  await page.locator('[data-tour="prod-registrar"]').click();
  await page.getByLabel('Quantidade produzida').fill('4');
  await expect(page.locator('[data-tour="pf-consumo"]')).toContainText('restam 8 kg');
  const produced = page.waitForResponse(r => r.url().endsWith('/api/producao') && r.request().method() === 'POST' && r.ok());
  await page.locator('[data-tour="prod-confirmar"]').click();
  expect((await (await produced).json()).estado.materials[0].qtd).toBe(8);
  await expect(tour).toBeHidden();
  await page.getByRole('button', { name: 'Manter no estoque interno', exact: true }).click();
  await expect(page.getByText('L-01', { exact: true })).toBeVisible();

  await page.locator('[data-tour="top-perfil"]').click();
  await page.getByTitle('Editar perfil', { exact: true }).click();
  await page.getByLabel('Nome', { exact: true }).fill('Perfil de teste atualizado');
  await page.getByRole('button', { name: 'Salvar perfil', exact: true }).click();
  await expect(page.getByText('Perfil atualizado', { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator('[data-tour="top-perfil"]')).toContainText('Perfil de teste atualizado');
  await expect(tour).toBeHidden();
});

test('pedidos enviados carregam por página ao abrir o histórico', async ({ page, request }) => {
  let token;
  async function post(path, data) {
    const response = await request.post('/api' + path, { data, headers: token ? { Authorization: 'Bearer ' + token } : {} });
    expect(response.ok(), path).toBeTruthy();
    return response.json();
  }
  const email = 'historico@stocka.test';
  const { codigoDev } = await post('/auth/cadastro/iniciar', { email });
  const { cadastroToken } = await post('/auth/cadastro/verificar', { email, codigo: codigoDev });
  const account = await post('/auth/registrar', { cadastroToken, nome: 'Teste', empresa: 'Histórico de teste', senha: 'StockaTeste123', aceitouTermos: true });
  token = account.token;
  const catalog = await post('/produtos', { nome: 'Produto de teste', preco: 12, liberado: 7 });
  for (let number = 1; number <= 6; number++) {
    const order = await post('/pedidos', { cliente: 'Cliente histórico ' + number, prod: catalog.estado.products[0].id, qtd: 1, prazo: account.estado.hoje });
    await post('/pedidos/' + order.estado.orders.at(-1).id + '/envio');
  }

  await page.addInitScript(value => localStorage.setItem('estoque_token', value), token);
  const seen = [];
  page.on('request', request => {
    if (request.url().includes('/pedidos/historico?')) seen.push(request.url());
  });
  await page.goto('/app');
  await page.getByRole('button', { name: 'Pedidos', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Enviados', exact: true })).toBeVisible();
  expect(seen).toEqual([]);
  await page.getByRole('button', { name: 'Enviados', exact: true }).click();
  await expect(page.getByText('1–5 de 6 pedidos')).toBeVisible();
  await expect(page.getByText('Cliente histórico 1', { exact: true })).toBeHidden();
  await page.getByTitle('Próxima', { exact: true }).click();
  await expect(page.getByText('6–6 de 6 pedidos')).toBeVisible();
  await expect(page.getByText('Cliente histórico 1', { exact: true })).toBeVisible();
});
