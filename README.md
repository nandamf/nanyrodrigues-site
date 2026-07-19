# Nany Rodrigues - Site

Este é o repositório do site Nany Rodrigues: landing page + loja (terapias e produtos), com checkout via SumUp e um painel simples de pedidos para a administradora.

## Arquitetura

- **Frontend**: React + Vite (`src/`).
- **Backend**: Node/Express (`server/`), com banco SQLite local (`data/app.db`). Serve a API (`/api/*`) e, em produção, também os arquivos estáticos do build (`dist/`).
- **Pagamento**: SumUp Hosted Checkout — o servidor cria o checkout e redireciona o cliente para a página de pagamento da SumUp.
- **Login**: só a administradora tem conta (login em `/login`, painel de pedidos em `/admin`). Clientes compram sem criar conta.

## Pré-requisitos

1. Clone o repositório.
2. Navegue até o diretório do projeto.
3. Instale as dependências: `npm install`.

## Variáveis de ambiente

Crie um `.env.local` na raiz do projeto (nunca commitar este arquivo — já está no `.gitignore`):

```bash
# Segredo da sessão do admin (produção: gerar um valor aleatório longo e único)
SESSION_SECRET=

# Conta de admin criada automaticamente na primeira execução, se ainda não existir nenhum admin
ADMIN_EMAIL=
ADMIN_PASSWORD=

# Credenciais da SumUp (painel SumUp > Developers / API)
SUMUP_API_KEY=
SUMUP_MERCHANT_CODE=

# URL pública do site em produção (usada no redirect pós-pagamento e no CORS)
SUMUP_REDIRECT_BASE_URL=

PORT=3001
```

## Rodando localmente

Em dois terminais:

```bash
npm run server   # backend em http://localhost:3001
npm run dev      # frontend em http://localhost:5173 (proxy de /api para o backend)
```

Abra a URL impressa pelo Vite. O login de admin fica em `/login` e o painel de pedidos em `/admin`.

### Redefinir a senha do admin

```bash
npm run admin:reset-password -- --email=admin@exemplo.com --password=SenhaForte123
```

Funciona mesmo sem e-mail configurado — cria a conta se não existir, ou atualiza a senha se já existir.

## Build e execução em produção

```bash
npm run build   # gera dist/
npm start        # sobe o servidor Express (serve a API e o dist/) — defina NODE_ENV=production
```

## Publicando na Hostinger

1. No painel da Hostinger, crie um site com **Node.js/Express Hosting** e conecte este repositório GitHub.
2. Configure o build command (`npm run build`) e o start command (`npm start`).
3. Defina as variáveis de ambiente de produção (as mesmas do `.env.local`, com `NODE_ENV=production` e `SUMUP_REDIRECT_BASE_URL` apontando para o domínio real do site).
4. Cada push no repositório conectado dispara um novo deploy automático.
5. No painel da SumUp, configure o webhook de checkout apontando para `https://SEU-DOMINIO/api/webhooks/sumup`.

## Docs

- SumUp Hosted Checkout: https://developer.sumup.com/online-payments/checkouts/hosted-checkout
- SumUp API Reference: https://developer.sumup.com/api
