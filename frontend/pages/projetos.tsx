import { useEffect, useState } from "react";
import { useRouter } from "next/router";

const PROJETOS_FALLBACK = [
  {
    id: "proj-1",
    nome: "Projeto 11 — Blockchain Certificados Digitais",
    descricao: "Plataforma de certificados digitais com verificação pública.",
    status: "ativo",
  },
  {
    id: "proj-2",
    nome: "Validador Público de Certificados",
    descricao: "Portal público para validar códigos únicos.",
    status: "em-planejamento",
  },
];

export default function Projetos() {
  const router = useRouter();
  const [projetos, setProjetos] = useState<{ id: string; nome: string; descricao: string; status: string }[]>([]);
  const [apiError, setApiError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let cancelled = false;
    const fetchProjetos = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/projetos`);
        if (!res.ok) throw new Error("Falha ao carregar projetos");
        const data = await res.json();
        if (!cancelled) {
          setProjetos(data);
          setApiError(null);
        }
      } catch (e: any) {
        if (!cancelled) {
          console.warn("API failed for projects, using fallback:", e.message);
          setApiError(e.message ?? "Falha ao carregar projetos");
          setProjetos(PROJETOS_FALLBACK);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProjetos();
    const interval = setInterval(fetchProjetos, 120000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-2xl font-bold mb-4">Projetos</h1>
      <ul className="space-y-2">
        {projetos.map((proj) => (
          <li key={proj.id} className="bg-gray-800 p-4 rounded">
            <h2 className="text-lg font-semibold">{proj.nome}</h2>
            <p className="text-gray-400">{proj.descricao}</p>
            <span className="text-sm">{proj.status}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}