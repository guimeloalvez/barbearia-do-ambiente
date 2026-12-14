-- Tabelas usadas pelo backend (PostgreSQL). Ajuste se o seu banco já tiver alguma.
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS cargo_func (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(80) NOT NULL
);

CREATE TABLE IF NOT EXISTS funcionarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  id_cargo UUID NOT NULL REFERENCES cargo_func(id),
  status VARCHAR(20) NOT NULL DEFAULT 'ativo'
);

CREATE TABLE IF NOT EXISTS clientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(120) NOT NULL,
  telefone VARCHAR(30),
  idade INT,
  email VARCHAR(160),
  status VARCHAR(20) NOT NULL DEFAULT 'ativo'
);

CREATE TABLE IF NOT EXISTS servicos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(80) NOT NULL,
  valor NUMERIC(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS agendamentos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  data TIMESTAMP NOT NULL,
  id_cliente UUID NOT NULL REFERENCES clientes(id),
  id_barbeiro UUID NOT NULL REFERENCES funcionarios(id),
  id_servico UUID NOT NULL REFERENCES servicos(id)
);

CREATE TABLE IF NOT EXISTS estoque (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome VARCHAR(120) NOT NULL,
  descricao TEXT,
  quantidade INT NOT NULL DEFAULT 0,
  valor NUMERIC(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS vendas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  id_item UUID NOT NULL REFERENCES estoque(id),
  id_funcionario UUID NOT NULL REFERENCES funcionarios(id),
  id_cliente UUID NOT NULL REFERENCES clientes(id),
  data TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS registro_ponto (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  data TIMESTAMP NOT NULL,
  id_funcionario UUID NOT NULL REFERENCES funcionarios(id)
);

CREATE TABLE IF NOT EXISTS logs_sistema (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  op_realizada VARCHAR(120) NOT NULL,
  descricao TEXT,
  data TIMESTAMP NOT NULL DEFAULT now(),
  id_funcionario UUID NOT NULL REFERENCES funcionarios(id)
);
