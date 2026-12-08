# Stocka — front em React

Frontend React do Stocka compilado pelo Vite. O arquivo `index.html` fornece o ponto de montagem e `src/main.jsx` carrega o componente de cada rota.

- `src/app/` — o sistema (`/app`). `App.jsx` tem o estado e a lógica (a mesma do original), `AppView.jsx` desenha a tela.
- `src/site/` — o site (`/`), um componente por seção em `secoes/`.
- `src/conta/` — entrar, criar conta e recuperar senha (`/entrar`, `/criar-conta`).
- `src/legal/` — termos e privacidade.

## Rodar

```
npm install
npm run dev
```

Abra http://localhost:5173. O Vite encaminha as chamadas da API para `http://127.0.0.1:3333`. Use a variável `BACKEND_URL` para apontar para outro servidor.

## Publicar

- Pelo backend, rode `npm run build` e aponte `FRONTEND_DIR` para `dist/` se estiver usando outro diretório de deploy.
- Na Vercel, importe este repositório e mantenha **Root Directory** na raiz. Defina `BACKEND_URL` com a origem HTTPS do backend no Render. O arquivo `vercel.ts` usa esse valor para encaminhar a API e publica `dist/`. Se tiver acesso ao repositório do backend, consulte [o guia de deploy](https://github.com/Stocka-Saas/Stocka-Back/blob/main/CONFIGURAR-ENV.md#publicar-na-vercel-com-backend-no-render).
- Sem `BACKEND_URL`, a Vercel pode publicar o site e as páginas públicas. Para ativar o login e as operações do painel, adicione a variável e faça um novo deploy.
