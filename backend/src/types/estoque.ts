export interface Estoque {
  id: string;
  nome: string;
  descricao: string;
  quantidade: number;
  valor: number;
}

export interface CriarEstoque {
  nome: string;
  descricao: string;
  quantidade: number;
  valor: number;
}
