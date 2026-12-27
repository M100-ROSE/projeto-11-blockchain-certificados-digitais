import { useEffect, useState } from "react";
import { useRouter } from "next/router";

const PRODUTOS_FALLBACK = [
  {
    id: "prod-1",
    nome: "Certificado de Conclusão de Curso",
    descricao: "Certificado digital verificável em blockchain.",
    preco: "R$ 20,00",
  },
  {
    id: "prod-2",
    nome: "Diploma Técnico",
    descricao: "Emissão e validação de diplomas.",
    preco: "R$ 15,00",
  },
];

interface Produto {
  id: string;
  nome: string;
  descricao: string;
  preco: string;
}

export default function Produto() {
  const router = useRouter();
  const { id } = router.query as { id?: string };
  const [produto, setProduto] = useState<Produto | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const fetchProduto = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/produtos`);
        if (!res.ok) throw new Error("Falha ao carregar produtos");
        const data = await res.json();
        if (!cancelled) {
          const found = data.find((p: Produto) => p.id === id) || null;
          if (found) {
            setProduto(found);
            setApiError(null);
          } else {
            // Produto não encontrado na API: usa fallback
            setProduto(PRODUTOS_FALLBACK.find((p: Produto) => p.id === id) || PRODUTOS_FALLBACK[0]);
          }
        }
      } catch (e: any) {
        if (!cancelled) {
          console.warn("API failed for products, using fallback:", e.message);
          setApiError(e.message ?? "Falha ao carregar produto");
          setProduto(PRODUTOS_FALLBACK.find((p: Produto) => p.id === id) || PRODUTOS_FALLBACK[0]);
        }
      }
    };
    fetchProduto();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      {apiError && (
        <div className="mb-4 bg-red-600 text-white px-4 py-2 rounded">{apiError}</div>
      )}
      <h1 className="text-2xl font-bold mb-4">Produto</h1>
      <div className="bg-gray-800 p-4 rounded max-w-md">
        <h2 className="text-lg font-semibold mb-2">{produto?.nome}</h2>
        <p className="mb-2">{produto?.descricao}</p>
        <p className="font-bold">{produto?.preco}</p>
        <button
          onClick={() => router.push("/login")}
          className="mt-4 w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
        >
          Comprar
        </button>
      </div>
    </div>
  );
}
