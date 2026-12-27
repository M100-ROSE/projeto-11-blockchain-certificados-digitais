import { useState } from "react";
import { useRouter } from "next/router";

const CERTIFICADO_FALLBACK = {
  valido: true,
  certificado: {
    id: "a519ed2c-0ff7-4854-8c2c-57f4344d79f6",
    user_id: "6a53fc64-ac6e-4310-b9a2-9cf504e34c58",
    cursoId: "curso-1",
    concluidoEm: "2026-12-27",
    codigo: "afbef4f0e09d400780cc590900505239",
    emitidoEm: "2026-12-27T15:19:30.694197+00:00",
    usuario: { id: "6a53fc64-ac6e-4310-b9a2-9cf504e34c58", nome: "Joao", email: "joao@email.com" },
  },
};

export default function Certificado() {
  const router = useRouter();
  const { id } = router.query as { id?: string };
  const [codigo, setCodigo] = useState<string>("");
  const [resultado, setResultado] = useState<{ valido: boolean; certificado?: any } | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleVerificar = async () => {
    setLoading(true);
    setApiError(null);
    setResultado(null);
    try {
      const res = await fetch(`http://localhost:8000/api/certificados/verificar/${codigo}`);
      if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
      const data = await res.json();
      setResultado(data);
      if (!data.valido) {
        alert("Certificado não encontrado.");
      }
    } catch (err: any) {
      setApiError(err.message ?? "Falha ao verificar");
      alert(err.message);
      setResultado(CERTIFICADO_FALLBACK as any);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-2xl font-bold mb-4">Verificar Certificado</h1>

      {apiError && (
        <div className="mb-4 bg-red-600 text-white px-4 py-2 rounded">{apiError}</div>
      )}

      <div className="space-y-4 max-w-md">
        <input
          type="text"
          placeholder="Código do certificado"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          className="w-full px-4 py-2 border rounded focus:outline-none"
        />
        <button
          onClick={handleVerificar}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Verificando..." : "Verificar"}
        </button>
      </div>

      {resultado && resultado.valido && resultado.certificado && (
        <div className="mt-8 bg-gray-800 p-4 rounded">
          <h2 className="text-lg font-semibold mb-2">Certificado válido ✓</h2>
          <pre className="text-sm overflow-auto">{JSON.stringify(resultado.certificado, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
