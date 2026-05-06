const db = require("../config/database");

class Message {
  static async listByConversation(conversa_id) {
    const [rows] = await db.execute(
      "SELECT m.*, u.nome as usuario_nome " +
      "FROM mensagens m " +
      "LEFT JOIN usuarios u ON m.usuario_id = u.id " +
      "WHERE m.conversa_id = ? ORDER BY m.created_at ASC",
      [conversa_id]
    );
    return rows;
  }

  static async create({ conversa_id, usuario_id, conteudo, tipo }) {
    const [result] = await db.execute(
      "INSERT INTO mensagens (conversa_id, usuario_id, conteudo, tipo) VALUES (?, ?, ?, ?)",
      [conversa_id, usuario_id, conteudo, tipo || 'texto']
    );
    return result.insertId;
  }

  static async markAsRead(conversa_id, usuario_id) {
    await db.execute(
      "UPDATE mensagens SET lida = 1 WHERE conversa_id = ? AND usuario_id != ?",
      [conversa_id, usuario_id]
    );
  }
}

module.exports = Message;
