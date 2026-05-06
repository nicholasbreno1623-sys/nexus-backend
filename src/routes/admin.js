const express = require("express");
const router = express.Router();
const AdminController = require("../controllers/AdminController");
const verifyToken = require("../middlewares/auth");

router.use(verifyToken);

router.get("/users", AdminController.listUsers);
router.get("/logs", AdminController.getLogs);
router.get("/settings", AdminController.getSettings);

module.exports = router;
