import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { RxScissors } from "react-icons/rx";

import { useCargos } from "../hooks/use-cargos";
import { useRegister } from "../hooks/use-register";

export default function CadastroPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [idCargo, setIdCargo] = useState("");

  const { data: cargos, isLoading: carregandoCargos } = useCargos();
  const { mutate: register, isPending, error } = useRegister();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    register({ nome, email, senha, id_cargo: idCargo });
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
        <p className="text-dark text-3xl font-bold mb-4">Criar sua conta</p>
        <p className="text-gray-dark mb-10">Leva menos de um minuto</p>
      </div>

      <form onSubmit={handleSubmit} className="w-100 flex flex-col gap-4">
        <div className="flex-1">
          <p className="text-dark mb-1 font-medium text-sm">Nome</p>
          <input
            type="text"
            required
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            placeholder="Seu nome"
            className="bg-bg-primary border-b border-gray-light pb-3 w-full text-sm font-medium outline-none"
          />
        </div>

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
            minLength={6}
            value={senha}
            onChange={(event) => setSenha(event.target.value)}
            placeholder="Mínimo de 6 caracteres"
            className="bg-bg-primary border-b border-gray-light pb-3 w-full text-sm font-medium outline-none"
          />
        </div>

        <div className="flex-1">
          <p className="text-dark mb-1 font-medium text-sm">Cargo</p>
          <select
            required
            value={idCargo}
            onChange={(event) => setIdCargo(event.target.value)}
            className="bg-bg-primary border-b border-gray-light pb-3 w-full text-sm font-medium outline-none"
          >
            <option value="" disabled>
              {carregandoCargos ? "Carregando cargos..." : "Selecione o cargo"}
            </option>
            {Array.isArray(cargos) &&
              cargos.map((cargo) => (
                <option key={cargo.id} value={cargo.id}>
                  {cargo.nome}
                </option>
              ))}
          </select>
        </div>

        {error && (
          <p className="text-red-primary text-sm font-medium">
            Não foi possível criar a conta.
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="bg-dark mt-6 text-white cursor-pointer shadow-brand transition-all duration-200 hover:-translate-y-0.5 font-semibold rounded-full py-3 w-full disabled:opacity-60"
        >
          {isPending ? "Criando conta..." : "Criar conta"}
        </button>
      </form>

      <div className="flex items-center gap-1 mt-6 text-sm">
        <p className="text-gray-dark">Já tem conta?</p>
        <Link to="/login" className="text-dark underline font-medium">
          Entrar
        </Link>
      </div>
    </div>
  );
}
