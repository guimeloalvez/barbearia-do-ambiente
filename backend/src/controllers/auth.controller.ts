import type { Request, Response } from "express";
import { authService } from "../services/auth.services.js";

class AuthController {
  async login(request: Request, response: Response) {
    try {
      const { email, senha } = request.body;

      if (!email || !senha) {
        return response
          .status(400)
          .json({ error: "E-mail e senha são obrigatórios." });
      }

      const resultado = await authService.login(email, senha);
      return response.json(resultado);
    } catch (error: any) {
      console.error(error);

      if (
        error.message.includes("invalidas") ||
        error.message.includes("inválidas")
      ) {
        return response.status(401).json({ error: error.message });
      }
      return response.status(500).json({ error: "Erro interno no servidor" });
    }
  }

  async register(request: Request, response: Response) {
    try {
      const { nome, email, senha, id_cargo } = request.body;

      if (!nome || !email || !senha || !id_cargo) {
        return response
          .status(400)
          .json({ error: "Nome, e-mail, senha e cargo são obrigatórios." });
      }

      const resultado = await authService.register({
        nome,
        email,
        senha,
        id_cargo,
      });
      return response.status(201).json(resultado);
    } catch (error: any) {
      console.error(error);

      if (error.message.includes("cadastrado.")) {
        return response.status(409).json({ error: error.message });
      }
      if (error.message.includes("Cargo não encontrado")) {
        return response.status(400).json({ error: error.message });
      }
      return response.status(500).json({ error: "Erro interno no servidor" });
    }
  }
}

export const authController = new AuthController();
