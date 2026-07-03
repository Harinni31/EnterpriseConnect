const Message = require("../models/message.model");

const sendMessage = async (req, res) => {
    try {

        const senderId = req.user.id;
        const { receiverId, message } = req.body;

        if (!receiverId || !message) {
            return res.status(400).json({
                success: false,
                message: "Receiver ID and message are required"
            });
        }

        const messageId = await Message.saveMessage(
            senderId,
            receiverId,
            message
        );

        res.status(201).json({
            success: true,
            message: "Message sent successfully",
            messageId
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};

const getConversation = async (req, res) => {

    try {

        const userId = req.user.id;
        const otherUser = req.params.userId;

        const messages = await Message.getConversation(
            userId,
            otherUser
        );

        res.status(200).json({
            success: true,
            messages
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports = {
    sendMessage,
    getConversation
};