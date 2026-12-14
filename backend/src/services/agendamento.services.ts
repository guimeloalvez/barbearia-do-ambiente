import { agendamentoRepository } from "../repositories/agendamento.repository.js";
import type { CriarAgendamento } from "../types/agendamento.js";

class AgendamentoService {
  async getAll() {
    return await agendamentoRepository.getAll();
  }

  async getById(id: string) {
    return await agendamentoRepository.getById(id);
  }

  async create(dados: CriarAgendamento) {
    return await agendamentoRepository.create(dados);
  }
}

export const agendamentoService = new AgendamentoService();
