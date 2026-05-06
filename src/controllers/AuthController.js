const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/database");

class AuthController {
  static async login(req, res) {
    const { telefone, senha } = req.body;

    try {
      const user = await User.findByTelefone(telefone);
      if (!user) {
        return res.status(401).json({ error: "Telefone ou senha incorretos" });
      }

      const isMatch = await bcrypt.compare(senha, user.senha_hash);
      if (!isMatch) {
        return res.status(401).json({ error: "Telefone ou senha incorretos" });
      }

      const token = jwt.sign(
        { id: user.id, empresa_id: user.empresa_id, tipo: user.tipo },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        token,
        user: {
          id: user.id,
          nome: user.nome,
          tipo: user.tipo,
          empresa_id: user.empresa_id
        }
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erro no servidor" });
    }
  }

  static async register(req, res) {
    const { nome, email, telefone, senha } = req.body;

    try {
      const existingUser = await User.findByTelefone(telefone);
      if (existingUser) {
        return res.status(400).json({ error: "Este telefone já está cadastrado" });
      }

      const salt = await bcrypt.genSalt(10);
      const senha_hash = await bcrypt.hash(senha, salt);

      // Cria uma empresa padrão para o novo usuário
      const [empresaResult] = await db.execute(
        "INSERT INTO empresas (nome) VALUES (?)",
        [`Empresa de ${nome}`]
      );
      const empresa_id = empresaResult.insertId;

      await User.create({
        empresa_id,
        nome,
        telefone,
        senha_hash,
        tipo: 'admin'
      });

      res.status(201).json({ message: "Usuário cadastrado com sucesso" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Erro ao realizar cadastro" });
    }
  }

  static async me(req, res) {
    try {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
      
      res.json({
        id: user.id,
        nome: user.nome,
        tipo: user.tipo,
        empresa_id: user.empresa_id
      });
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar usuário" });
    }
  }
}

module.exports = AuthController;
