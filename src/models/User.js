const db = require("../config/database");

class User {
  static async findByTelefone(telefone) {
    const [rows] = await db.execute("SELECT * FROM usuarios WHERE telefone = ?", [telefone]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await db.execute("SELECT * FROM usuarios WHERE id = ?", [id]);
    return rows[0];
  }

  static async create({ empresa_id, nome, telefone, senha_hash, tipo, status }) {
    const [result] = await db.execute(
      "INSERT INTO usuarios (empresa_id, nome, telefone, senha_hash, tipo, status) VALUES (?, ?, ?, ?, ?, ?)",
      [empresa_id, nome, telefone, senha_hash, tipo || 'funcionario', status || 'ativo']
    );
    return result.insertId;
  }

  static async listByEmpresa(empresa_id) {
    const [rows] = await db.execute("SELECT id, nome, telefone, email, tipo, status FROM usuarios WHERE empresa_id = ?", [empresa_id]);
    return rows;
  }
}

module.exports = User;
