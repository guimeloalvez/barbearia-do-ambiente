-- Necessário para o login/cadastro (rodar uma vez no banco)
ALTER TABLE clientes ADD COLUMN IF NOT EXISTS senha VARCHAR(255);
ALTER TABLE clientes ADD COLUMN IF NOT EXISTS status VARCHAR(20) DEFAULT 'ativo';
ALTER TABLE clientes ALTER COLUMN idade DROP NOT NULL;
ALTER TABLE clientes ADD CONSTRAINT clientes_email_unique UNIQUE (email);
