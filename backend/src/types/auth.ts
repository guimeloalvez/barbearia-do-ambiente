export interface CadastroCliente {
  nome: string;
  telefone: string;
  email: string;
  senha: string;
}

export interface ClienteAuth {
  id: string;
  nome: string;
  email: string;
  senha: string;
  status?: string;
}

export interface RespostaAuth {
  nome: string;
  email: string;
  token: string;
}
