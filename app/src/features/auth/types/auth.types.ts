export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface RegisterData {
  nome: string;
  email: string;
  senha: string;
  id_cargo: string;
}

export interface Cargo {
  id: string;
  nome: string;
}

export interface Session {
  nome: string;
  email: string;
  cargo: Cargo;
  token: string;
}
