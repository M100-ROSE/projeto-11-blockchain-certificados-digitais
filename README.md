# Projeto 11 — Blockchain Certificados Digitais

API REST para emissão e validação de certificados digitais (mock blockchain), desenvolvida com FastAPI + SQLite JSON. O frontend Next.js consome esses endpoints.

## Stack

- Backend: FastAPI, Python, SQLite JSON (porta 8000)
- Frontend: Next.js + TypeScript + Tailwind (porta 3000)
- Persistência: Arquivos JSON locais (`data.json`)

## Estrutura de pastas

```
projeto-11-blockchain-certificados-digitais/
├── backend/           # API FastAPI + SQLite JSON (porta 8000)
├── frontend/          # Next.js + TypeScript (porta 3000)
├── README.md
├── docker-compose.yml
└── .gitignore
```

## Como rodar o backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Documentação automática: `open http://localhost:8000/docs`

## Como rodar o frontend

```bash
cd frontend
npm install
npm run dev
```

A aplicação será aberta em `http://localhost:3000` (configuração default do Next.js).

## Via Docker

```bash
docker compose up --build
```

Serviços:
- `backend` — porta 8000 (mapped to 8000)
- `frontend` — porta 3000 (mapped to 3000)

## Variáveis de ambiente

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `BACKEND_PORT` | `8000` | Porta do backend FastAPI |
| `FRONTEND_PORT` | `3000` | Porta do frontend Next.js |

## O que foi testado

- `uvicorn main:app --reload --port 8000` inicia a API sem erros
- Documentação `/docs` acessível com endpoints FastAPI
- `npm run dev` inicia o Next.js sem erros (Node.js 24)
- Endpoints de usuários, certificados e verificação funcionam corretamente
- Persistência em `data.json` salva e carrega dados corretamente
- Docker build do backend e frontend concluídos sem erros

## Links

- README do backend: `backend/README.md`
- README do frontend: `frontend/README.md`

## Post-commit hook

Configurado para fazer `git push origin HEAD` automaticamente após cada commit.