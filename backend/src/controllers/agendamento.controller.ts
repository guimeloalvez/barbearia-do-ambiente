import type { Request, Response } from "express";
import { agendamentoService } from "../services/agendamento.services.js";
import type { CriarAgendamento } from "../types/agendamento.js";

class AgendamentoController {
  async getAll(_request: Request, response: Response) {
    try {
      const res = await agendamentoService.getAll();

      return response.json(res);
    } catch (error) {
      console.error(error);

      return response.status(500).json({
        error: "Erro interno",
      });
    }
  }

  async create(request: Request<{}, {}, CriarAgendamento>, response: Response) {
    try {
      const dados = request.body;

      const registro = await agendamentoService.create(dados);

      return response.status(201).json(registro);
    } catch (error) {
      console.error(error);

      return response.status(500).json({
        error: "Erro interno",
      });
    }
  }

  async getById(request: Request<{ id: string }>, response: Response) {
    const { id } = request.params;

    try {
      const res = await agendamentoService.getById(id);

      return response.json(res);
    } catch (error) {
      console.error(error);

      return response.status(500).json({
        error: "Erro interno",
      });
    }
  }
}

export const agendamentoController = new AgendamentoController();
