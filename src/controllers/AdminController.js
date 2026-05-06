const User = require("../models/User");
const db = require("../config/database");

class AdminController {
  static async listUsers(req, res) {
    if (req.user.tipo !== 'admin') {
      return res.status(403).json({ error: "Acesso negado" });
    }
    try {
      const users = await User.listByEmpresa(req.user.empresa_id);
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: "Erro ao listar usuários" });
    }
  }

  static async getLogs(req, res) {
    if (req.user.tipo !== 'admin') {
      return res.status(403).json({ error: "Acesso negado" });
    }
    try {
      const [logs] = await db.execute(
        "SELECT l.*, u.nome FROM logs l JOIN usuarios u ON l.usuario_id = u.id ORDER BY l.created_at DESC LIMIT 100"
      );
      res.json(logs);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar logs" });
    }
  }

  static async getSettings(req, res) {
    try {
      const [settings] = await db.execute(
        "SELECT * FROM configuracoes WHERE empresa_id = ?",
        [req.user.empresa_id]
      );
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar configurações" });
    }
  }
}

module.exports = AdminController;
