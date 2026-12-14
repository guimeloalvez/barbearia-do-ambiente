import { useAuth } from "../../auth";

export default function DashboardPage() {
  const { session, signOut } = useAuth();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h2 className="text-2xl text-dark font-bold">Olá, {session?.nome}!</h2>
      <p className="text-gray-dark">{session?.cargo.nome}</p>

      <button
        onClick={signOut}
        className="bg-dark text-white font-semibold rounded-full py-2 px-8 cursor-pointer"
      >
        Sair
      </button>
    </div>
  );
}
