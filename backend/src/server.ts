import express, { type Request, type Response } from "express";
import { authRouter } from "./routes/auth.routes.js";
import { clienteRouter } from "./routes/client.routes.js";
import { funcionarioRouter } from "./routes/funcionarios.routes.js";
import { cargoFuncRouter } from "./routes/cargo_func.routes.js";
import { servicoRouter } from "./routes/servico.routes.js";
import { agendamentoRouter } from "./routes/agendamento.routes.js";
import { estoqueRouter } from "./routes/estoque.routes.js";
import { vendaRouter } from "./routes/venda.routes.js";
import { registroPontoRouter } from "./routes/registro_ponto.routes.js";
import { logSistemaRouter } from "./routes/log_sistema.routes.js";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/health", (_request: Request, response: Response) => {
  return response.json({
    status: "ok",
  });
});

app.use("/auth", authRouter);

app.use("/cliente", clienteRouter);

app.use("/funcionarios", funcionarioRouter);

app.use("/cargo-func", cargoFuncRouter);

app.use("/servico", servicoRouter);

app.use("/agendamento", agendamentoRouter);

app.use("/estoque", estoqueRouter);

app.use("/venda", vendaRouter);

app.use("/registro-ponto", registroPontoRouter);

app.use("/log-sistema", logSistemaRouter);

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});
