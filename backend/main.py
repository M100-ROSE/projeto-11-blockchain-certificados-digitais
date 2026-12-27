import json
import os
import re
import uuid
from datetime import date, datetime, timezone
from typing import Dict, List, Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="Projeto 11 — Blockchain Certificados Digitais",
    version="1.0.0",
    description="API REST para emissão e validação de certificados digitais (mock blockchain).",
)

# CORS para o frontend Next.js em desenvolvimento
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "data.json")

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


# ---------------------------------------------------------------------------
# Persistência local em JSON
# ---------------------------------------------------------------------------
def load_data() -> Dict:
    if not os.path.exists(DATA_FILE):
        return {"users": {}, "certificados": {}}
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
    except (json.JSONDecodeError, OSError):
        return {"users": {}, "certificados": {}}
    data.setdefault("users", {})
    data.setdefault("certificados", {})
    return data


def save_data(data: Dict) -> None:
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------
class UserCreate(BaseModel):
    nome: str
    email: str


class UserResponse(BaseModel):
    id: str
    nome: str
    email: str
    created_at: str


class CertificateCreate(BaseModel):
    cursoId: str
    concluidoEm: str


class CertificateResponse(BaseModel):
    id: str
    user_id: str
    cursoId: str
    concluidoEm: str
    codigo: str
    emitidoEm: str


# ---------------------------------------------------------------------------
# Dados estáticos de exemplo
# ---------------------------------------------------------------------------
PRODUTOS: List[Dict] = [
    {
        "id": "prod-1",
        "nome": "Certificado de Conclusão de Curso",
        "categoria": "certificados",
        "descricao": "Certificado digital verificável em blockchain.",
    },
    {
        "id": "prod-2",
        "nome": "Diploma Técnico",
        "categoria": "certificados",
        "descricao": "Emissão e validação de diplomas.",
    },
    {
        "id": "prod-3",
        "nome": "Badge de Participação",
        "categoria": "badges",
        "descricao": "Badge digital com prova de participação.",
    },
    {
        "id": "prod-4",
        "nome": "Plano Instituição",
        "categoria": "planos",
        "descricao": "Assinatura para escolas e empresas.",
    },
]

PROJETOS: List[Dict] = [
    {
        "id": "proj-1",
        "nome": "Projeto 11 — Blockchain Certificados Digitais",
        "descricao": "Plataforma de certificados digitais com verificação pública.",
        "status": "ativo",
    },
    {
        "id": "proj-2",
        "nome": "Validador Público de Certificados",
        "descricao": "Portal público para validar códigos únicos.",
        "status": "em-planejamento",
    },
]


# ---------------------------------------------------------------------------
# Rotas
# ---------------------------------------------------------------------------
@app.get("/api/health")
def health():
    return {"status": "ok", "timestamp": now_iso()}


@app.post("/api/usuarios", response_model=UserResponse, status_code=201)
def criar_usuario(payload: UserCreate):
    nome = payload.nome.strip()
    email = payload.email.strip().lower()

    if not nome:
        raise HTTPException(status_code=422, detail="O campo 'nome' é obrigatório.")
    if len(nome) < 2:
        raise HTTPException(status_code=422, detail="O campo 'nome' deve ter ao menos 2 caracteres.")
    if not EMAIL_REGEX.match(email):
        raise HTTPException(status_code=422, detail="O campo 'email' é inválido.")

    data = load_data()
    for usuario in data["users"].values():
        if usuario.get("email", "").lower() == email:
            raise HTTPException(status_code=409, detail="E-mail já cadastrado.")

    user_id = str(uuid.uuid4())
    registro = {"nome": nome, "email": email, "created_at": now_iso()}
    data["users"][user_id] = registro
    save_data(data)

    return {"id": user_id, **registro}


@app.get("/api/usuarios/{user_id}", response_model=UserResponse)
def obter_usuario(user_id: str):
    data = load_data()
    usuario = data["users"].get(user_id)
    if not usuario:
        raise HTTPException(status_code=404, detail="Usuário não encontrado.")
    return {"id": user_id, **usuario}


@app.post("/api/usuarios/{user_id}/certificados", response_model=CertificateResponse, status_code=201)
def emitir_certificado(user_id: str, payload: CertificateCreate):
    data = load_data()
    if user_id not in data["users"]:
        raise HTTPException(status_code=404, detail="Usuário não encontrado.")

    curso_id = payload.cursoId.strip()
    if not curso_id:
        raise HTTPException(status_code=422, detail="O campo 'cursoId' é obrigatório.")

    try:
        date.fromisoformat(payload.concluidoEm)
    except ValueError:
        raise HTTPException(
            status_code=422,
            detail="O campo 'concluidoEm' deve estar no formato ISO (YYYY-MM-DD).",
        )

    cert_id = str(uuid.uuid4())
    codigo = uuid.uuid4().hex

    certificado = {
        "id": cert_id,
        "user_id": user_id,
        "cursoId": curso_id,
        "concluidoEm": payload.concluidoEm,
        "codigo": codigo,
        "emitidoEm": now_iso(),
    }
    data["certificados"][cert_id] = certificado
    save_data(data)

    return certificado


@app.get("/api/certificados/verificar/{codigo}")
def verificar_certificado(codigo: str):
    data = load_data()

    for cert in data["certificados"].values():
        if cert.get("codigo") == codigo:
            usuario = data["users"].get(cert["user_id"], {})
            return {
                "valido": True,
                "certificado": {
                    **cert,
                    "usuario": {
                        "id": cert["user_id"],
                        "nome": usuario.get("nome"),
                        "email": usuario.get("email"),
                    },
                },
            }

    return {"valido": False, "certificado": None}


@app.get("/api/produtos")
def listar_produtos(categoria: Optional[str] = Query(default=None)):
    if categoria:
        cat = categoria.strip().lower()
        return [p for p in PRODUTOS if p["categoria"].lower() == cat]
    return PRODUTOS


@app.get("/api/projetos")
def listar_projetos():
    return PROJETOS
