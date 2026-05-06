-- Script para corrigir a tabela se ela já existir sem a coluna email
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS email VARCHAR(255) UNIQUE AFTER nome;

-- Garante que a coluna senha_hash exista (alguns sistemas usam apenas 'senha')
ALTER TABLE usuarios CHANGE COLUMN IF EXISTS senha senha_hash VARCHAR(255);
IF NOT EXISTS (SELECT * FROM information_schema.COLUMNS WHERE TABLE_NAME='usuarios' AND COLUMN_NAME='senha_hash') THEN
    ALTER TABLE usuarios ADD COLUMN senha_hash VARCHAR(255) AFTER telefone;
END IF;
