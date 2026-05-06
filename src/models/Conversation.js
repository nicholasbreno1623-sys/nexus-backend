const db = require("../config/database");

class Conversation {
  static async listByEmpresa(empresa_id) {
    const [rows] = await db.execute(
      "SELECT c.*, u.nome as criado_por_nome, r.nome as responsavel_nome " +
      "FROM conversas c " +
      "LEFT JOIN usuarios u ON c.criado_por = u.id " +
      "LEFT JOIN usuarios r ON c.responsavel_id = r.id " +
      "WHERE c.empresa_id = ? ORDER BY c.last_message_at DESC",
      [empresa_id]
    );
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.execute("SELECT * FROM conversas WHERE id = ?", [id]);
    return rows[0];
  }

  static async create({ empresa_id, tipo, status, criado_por }) {
    const [result] = await db.execute(
      "INSERT INTO conversas (empresa_id, tipo, status, criado_por, last_message_at) VALUES (?, ?, ?, ?, NOW())",
      [empresa_id, tipo || 'chat', status || 'aberto', criado_por]
    );
    return result.insertId;
  }

  static async updateLastMessage(id) {
    await db.execute("UPDATE conversas SET last_message_at = NOW() WHERE id = ?", [id]);
  }

  static async assign(id, funcionario_id) {
    await db.execute("UPDATE conversas SET responsavel_id = ? WHERE id = ?", [funcionario_id, id]);
  }
}

module.exports = Conversation;
