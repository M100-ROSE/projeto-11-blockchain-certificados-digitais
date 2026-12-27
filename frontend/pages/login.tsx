import { useState } from "react";
import { useRouter } from "next/router";

const USERS_FALLBACK = [
  { id: "u-1", nome: "Joao", email: "joao@email.com" },
  { id: "u-2", nome: "Maria", email: "maria@email.com" },
];

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      // Simulate token storage in localStorage
      localStorage.setItem("jwt_token", "fake-jwt-" + Date.now());
      const res = await fetch(`http://localhost:8000/api/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: "", email, password }),
      });
      if (!res.ok) throw new Error("Login falhou.");
      const data = await res.json();
      router.push("/");
    } catch (err: any) {
      setError(err.message ?? "Erro no login");
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <form onSubmit={handleSubmit} className="bg-gray-800 min-h-[600px] p-4 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login / Cadastro</h2>

        {error && (
          <div className="mb-4 text-red-400 animate-pulse">{error}</div>
        )}

        <div className="space-y-4">
          <input
            type="text"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none"
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Lógica..." : "Entrar"}
          </button>
        </div>
      </form>
    </div>
  );
}
