const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");

const MessageController = require("../controllers/message.controller");

router.post(
    "/send",
    verifyToken,
    MessageController.sendMessage
);

router.get(
    "/conversation/:userId",
    verifyToken,
    MessageController.getConversation
);

module.exports = router;