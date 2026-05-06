const Conversation = require("../models/Conversation");
const Message = require("../models/Message");

class ChatController {
  static async listConversations(req, res) {
    try {
      const conversations = await Conversation.listByEmpresa(req.user.empresa_id);
      res.json(conversations);
    } catch (error) {
      res.status(500).json({ error: "Erro ao listar conversas" });
    }
  }

  static async getMessages(req, res) {
    const { id } = req.params;
    try {
      const messages = await Message.listByConversation(id);
      // Opcional: marcar como lida
      await Message.markAsRead(id, req.user.id);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Erro ao buscar mensagens" });
    }
  }

  static async sendMessage(req, res) {
    const { conversa_id, conteudo, tipo } = req.body;
    try {
      const messageId = await Message.create({
        conversa_id,
        usuario_id: req.user.id,
        conteudo,
        tipo
      });

      await Conversation.updateLastMessage(conversa_id);

      res.status(201).json({ id: messageId, status: "Mensagem enviada" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao enviar mensagem" });
    }
  }

  static async createConversation(req, res) {
    const { tipo } = req.body;
    try {
      const conversationId = await Conversation.create({
        empresa_id: req.user.empresa_id,
        tipo,
        status: 'aberto',
        criado_por: req.user.id
      });
      res.status(201).json({ id: conversationId });
    } catch (error) {
      res.status(500).json({ error: "Erro ao criar conversa" });
    }
  }
}

module.exports = ChatController;
