-- Criação do banco de dados se não existir
CREATE DATABASE IF NOT EXISTS nicholasebreno;
USE nicholasebreno;

-- Tabela de Empresas
CREATE TABLE IF NOT EXISTS empresas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    plano VARCHAR(50) DEFAULT 'basic',
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de Usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    empresa_id INT,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    telefone VARCHAR(20) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    tipo ENUM('admin', 'atendente') DEFAULT 'atendente',
    status BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE
);

-- Tabela de Sessões (opcional para controle de JWT)
CREATE TABLE IF NOT EXISTS sessoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    token TEXT,
    expira_em DATETIME,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Inserir empresa padrão e admin para testes
-- A senha 'admin123' deve ser hasheada no código real, mas aqui está em texto para facilidade de setup inicial se o seu backend não usar bcrypt fixo
INSERT IGNORE INTO empresas (id, nome) VALUES (1, 'Nexus Default');
INSERT IGNORE INTO usuarios (empresa_id, nome, email, telefone, senha, tipo) 
VALUES (1, 'Administrador', 'admin@sistema.com', '11999999999', 'admin123', 'admin');
