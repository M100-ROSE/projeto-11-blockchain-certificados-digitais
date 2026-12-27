# Frontend — Projeto 11: Blockchain Certificados Digitais

Front-end em React + Next.js (App Pages Router) com Tailwind CSS.

## Estrutura

```
frontend/
├── pages/
│   ├── index.tsx            # Home com listagem de usuários + botão "Cadastrar"
│   ├── login.tsx            # Login/cadastro (e-mail + senha)
│   ├── _app.tsx             # Injeção do CSS global do Tailwind
│   ├── certificados/[id].tsx   # Verificação pública de certificado por código
│   ├── produtos/[id].tsx   # Detalhe do produto com botão "Comprar"
│   └── projetos.tsx         # Lista estática de projetos
├── styles/
│   └── globals.css          # @tailwind base/components/utilities
├── tailwind.config.js       # Tema dark/light
├── postcss.config.js        # Tailwind + Autoprefixer
├── next.config.mjs          # Config Next.js
├── Dockerfile               # Node 18-alpine
├── .gitignore               # node_modules, .next, .env
├── package.json
└── README.md
```

## API consumida

Todos os endpoints apontam para `http://localhost:8000/api` (backend rodando na porta 8000).

Endpoints usados:
- `POST   /api/usuarios` — cadastro de usuário
- `GET    /api/usuarios` — listagem de usuários
- `POST   /api/usuarios/{user_id}/certificados` — emissão de certificado
- `GET    /api/certificados/verificar/{codigo}` — verificação por código
- `GET    /api/produtos` — listagem de produtos
- `GET    /api/projetos`   — listagem de projetos

## Fallback (API fora do ar)

Se qualquer chamada à API falhar, o front exibe um aviso local (banner/alerta) e carrega dados de fallback mock (lista fixa de 3 usuários e 2 produtos).

## Rodar localmente

Backend (porta 8000 — desenvolvido pela asta):
```bash
cd ../backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

Front-end (porta 3001):
```bash
cd frontend
npm install          # opcional: não executado nesta tarefa
npx next dev -p 3001
```

Acesse `http://localhost:3001` para visualizar as páginas.

## Testar a API (curl / Postman)

Exemplos com `curl`:

```bash
# Health check
curl http://localhost:8000/api/health

# Cadastro de usuário
curl -X POST http://localhost:8000/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Ana","email":"ana@email.com","senha":"123456"}'

# Listar usuários
curl http://localhost:8000/api/usuarios

# Emitir certificado (substitua <user_id>)
curl -X POST http://localhost:8000/api/usuarios/<user_id>/certificados \
  -H "Content-Type: application/json" \
  -d '{"cursoId":"curso-1","concluidoEm":"2026-12-27"}'

# Verificar certificado (substitua <codigo>)
curl http://localhost:8000/api/certificados/verificar/<codigo>

# Listar produtos
curl http://localhost:8000/api/produtos

# Listar projetos
curl http://localhost:8000/api/projetos
```

## JWT

O front armazena um token simulado em `localStorage` (chave `jwt_token`) durante o login/cadastro. O backend atual é um mock e não implementa validação real de JWT; isso será implementado pela equipe de backend.

## Não executado nesta tarefa

- `npm install`
- `npm run dev` / `npx next dev`
- `next build`
- Git / commits
- Alterações no backend
