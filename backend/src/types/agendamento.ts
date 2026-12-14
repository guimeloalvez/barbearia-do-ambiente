export interface Agendamento {
  id: string;
  data: string;
  id_cliente: string;
  id_barbeiro: string;
  id_servico: string;
}

export interface CriarAgendamento {
  data: string;
  id_cliente: string;
  id_barbeiro: string;
  id_servico: string;
}
