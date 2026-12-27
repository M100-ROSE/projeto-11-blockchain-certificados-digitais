import { useState, useEffect } from "react";
import { useRouter } from "next/router";

const USERS_FALLBACK = [
  { id: "u-1", nome: "Joao", email: "joao@email.com" },
  { id: "u-2", nome: "Maria", email: "maria@email.com" },
  { id: "u-3", nome: "Pedro", email: "pedro@email.com" },
];

interface User {
  id: string;
  nome: string;
  email: string;
}

export default function Home() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [apiError, setApiError] = useState<string | null>(null);
  const [showToast, setShowToast] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    const fetchUsers = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/usuarios?search=${searchTerm}`);
        if (!res.ok) {
          const errMsg = await res.text().catch(() => "Erro desconhecido");
          throw new Error(errMsg);
        }
        const data: User[] = await res.json();
        if (!cancelled) {
          setUsers(data);
          setApiError(null);
        }
      } catch (e: any) {
        if (!cancelled) {
          console.warn("API failed for users, using fallback:", e.message);
          setApiError(e.message ?? "Falha ao carregar usuários");
          setShowToast(true);
          setUsers(USERS_FALLBACK);
        }
      }
    };
    fetchUsers();
    const interval = setInterval(fetchUsers, 120000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [searchTerm]);

  const toast = (
    <div
      className={`fixed top-4 right-4 bg-red-600 text-white px-6 py-3 rounded shadow ${showToast ? "animate-bounce" : ""}`}
      role="alert"
    >
      API não disponível. Carregando dados de fallback.
    </div>
  );

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold mb-4">Certificados Digitais</h1>
        <button
          onClick={() => router.push("/login")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Cadastrar
        </button>
      </header>

      {apiError && showToast && toast}

      <section className="mb-6">
        <div className="flex mb-3">
          <input
            type="text"
            placeholder="Buscar usuário..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="border rounded p-2 flex-1 focus:outline-none"
          />
          <button
            onClick={() => setSearchTerm("")}
            className="ml-2 bg-gray-700 text-white px-3 py-2 rounded hover:bg-gray-600 transition"
          >
            Limpar
          </button>
        </div>

        <ul className="mt-4 space-y-2">
          {users.map((user: User) => (
            <li key={user.id} className="flex items-center justify-between border-b py-2">
              <span>{user.nome}</span>
              <button
                onClick={() => router.push(`/login`)}
                className="text-blue-400 hover:underline"
              >
                Cadastrar
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
