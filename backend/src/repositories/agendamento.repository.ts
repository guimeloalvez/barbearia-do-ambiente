import { db } from "../databse/knex.js";
import type { Agendamento, CriarAgendamento } from "../types/agendamento.js";

class AgendamentoRepository {
  async getAll(): Promise<Agendamento[]> {
    return await db("agendamentos").select("*");
  }

  async getById(id: string): Promise<Agendamento[]> {
    return await db("agendamentos").where({ id }).select("*");
  }

  async create(dados: CriarAgendamento): Promise<Agendamento> {
    const [registro] = await db("agendamentos").insert({ data: dados.data, id_cliente: dados.id_cliente, id_barbeiro: dados.id_barbeiro, id_servico: dados.id_servico }).returning("*");
    if (!registro) throw new Error("Erro ao cadastrar registro");
    return registro;
  }
}

export const agendamentoRepository = new AgendamentoRepository();
