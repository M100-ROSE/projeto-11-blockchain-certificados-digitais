# Projeto 11 — Blockchain Certificados Digitais (Backend)

Backend REST em **FastAPI** com persistência JSON local (`data.json`), sem necessidade de instalar bibliotecas externas além de `fastapi`, `uvicorn` e `pydantic`.

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | Status da API |
| POST | `/api/usuarios` | Cria usuário `{nome, email}` |
| GET | `/api/usuarios/{id}` | Busca usuário por id |
| POST | `/api/usuarios/{id}/certificados` | Emite certificado `{cursoId, concluidoEm}` |
| GET | `/api/certificados/verificar/{codigo}` | Validação pública por código único |
| GET | `/api/produtos?categoria=...` | Lista produtos (opcional filtro por categoria) |
| GET | `/api/projetos` | Lista projetos |

## Como rodar

```bash
# 1. Instale as dependências
pip install -r requirements.txt

# 2. Inicie o servidor (desenvolvimento)
uvicorn main:app --reload --port 8000

# 3. Acesse a documentação automática
open http://localhost:8000/docs
```

## Docker

Construa a imagem:

```bash
docker build -t projeto-11-backend .
```

Execute:

```bash
docker run -p 8000:8000 projeto-11-backend
```

## Estrutura de persistência

Os dados são salvos localmente em `data.json` (formato JSON puro), no mesmo diretório do `main.py`.

- `users`: `{ id: {name, email, created_at} }`
- `certificados`: `{ id: {user_id, cursoId, concluidoEm, codigo, emitidoEm} }`
