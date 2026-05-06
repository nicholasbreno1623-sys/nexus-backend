const express = require("express");
const router = express.Router();

const authRoutes = require('./auth');
const chatRoutes = require('./chat');
const adminRoutes = require('./admin');

router.use('/auth', authRoutes);
router.use('/chat', chatRoutes);
router.use('/admin', adminRoutes);

router.get("/", (req, res) => {
  res.send("API Nexus rodando!");
});

module.exports = router;
