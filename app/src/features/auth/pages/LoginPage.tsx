import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { RxScissors } from "react-icons/rx";

import { useLogin } from "../hooks/use-login";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const { mutate: login, isPending, error } = useLogin();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    login({ email, senha });
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="flex items-center gap-2 font-black uppercase">
        <RxScissors size={24} color="#B3122B" />
        <h2 className="text-[20px] text-dark">barbearia</h2>
        <h2 className="text-[20px] text-red-primary">do</h2>
        <h2 className="text-[20px] text-dark">ambiente</h2>
      </div>

      <div className="text-center mt-10">
        <p className="text-dark text-3xl font-bold mb-4">Entrar na sua conta</p>
        <p className="text-gray-dark mb-10">Agende seu horário em poucos toques</p>
      </div>

      <form onSubmit={handleSubmit} className="w-100 flex flex-col gap-4">
        <div className="flex-1">
          <p className="text-dark mb-1 font-medium text-sm">E-mail</p>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@email.com"
            className="bg-bg-primary border-b border-gray-light pb-3 w-full text-sm font-medium outline-none"
          />
        </div>

        <div className="flex-1">
          <p className="text-dark mb-1 font-medium text-sm">Senha</p>
          <input
            type="password"
            required
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            placeholder="Sua senha"
            className="bg-bg-primary border-b border-gray-light pb-3 w-full text-sm font-medium outline-none"
          />
        </div>

        {error && (
          <p className="text-red-primary text-sm font-medium">
            E-mail ou senha invalidos.
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="bg-dark mt-10 text-white cursor-pointer shadow-brand transition-all duration-200 hover:-translate-y-0.5 font-semibold rounded-full py-3 w-full disabled:opacity-60"
        >
          {isPending ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <div className="flex items-center gap-1 mt-6 text-sm">
        <p className="text-gray-dark">Ainda não tem conta?</p>
        <Link to="/cadastro" className="text-dark underline font-medium">
          Cadastre-se
        </Link>
      </div>
    </div>
  );
}
