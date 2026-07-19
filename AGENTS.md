# AGENTS.md

## Project Context

Site da Nany Rodrigues: landing page + loja (terapias e produtos). Este projeto **não depende mais do Base44** — o app foi desacoplado do backend Base44; frontend e backend agora são código próprio deste repositório.

Start with `README.md` for local setup, environment variables, and the deploy workflow (Hostinger).

## Key Files

- `src/`: frontend application source (React + Vite).
- `server/`: backend Express próprio — auth de admin (sessão + bcrypt), produtos, checkout (SumUp), pedidos, webhooks. Banco SQLite em `data/app.db` (gitignored — nunca commitar).
- `vite.config.js`: Vite config; em dev, faz proxy de `/api/*` para `http://localhost:3001` (o backend).
- `.env.local`: valores locais/segredos; nunca commitar.

## Working Notes

- Rodar localmente: `npm run server` (backend) + `npm run dev` (frontend) em terminais separados.
- Build de produção: `npm run build` gera `dist/`; `npm start` sobe o Express, que serve a API e os arquivos estáticos do `dist/`.
- Login existe só para a administradora (`/login`, painel em `/admin`); não há contas de cliente.
- Preço de checkout é sempre recalculado no servidor a partir do banco — nunca confiar em preço vindo do cliente.
- Rodar `npm run lint` e `npm run typecheck` antes de finalizar mudanças.
