const express = require("express");
const router = express.Router();
const ChatController = require("../controllers/ChatController");
const verifyToken = require("../middlewares/auth");

router.use(verifyToken);

router.get("/conversations", ChatController.listConversations);
router.get("/conversations/:id/messages", ChatController.getMessages);
router.post("/messages", ChatController.sendMessage);
router.post("/conversations", ChatController.createConversation);

module.exports = router;
