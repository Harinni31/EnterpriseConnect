const db = require("../config/database");

const saveMessage = async (senderId, receiverId, message) => {
    const [result] = await db.execute(
        `INSERT INTO messages (sender_id, receiver_id, message)
         VALUES (?, ?, ?)`,
        [senderId, receiverId, message]
    );

    return result.insertId;
};

const getConversation = async (user1, user2) => {
    const [rows] = await db.execute(
        `SELECT *
         FROM messages
         WHERE (sender_id = ? AND receiver_id = ?)
            OR (sender_id = ? AND receiver_id = ?)
         ORDER BY created_at ASC`,
        [user1, user2, user2, user1]
    );

    return rows;
};

module.exports = {
    saveMessage,
    getConversation
};