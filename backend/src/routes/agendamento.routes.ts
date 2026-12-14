import { Router } from "express";
import { agendamentoController } from "../controllers/agendamento.controller.js";

export const agendamentoRouter = Router();

agendamentoRouter.get("/", agendamentoController.getAll);
agendamentoRouter.post("/", agendamentoController.create);
agendamentoRouter.get("/:id", agendamentoController.getById);
