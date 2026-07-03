const db = require("../config/database");

const createUser = async (user) => {
    const { name, username, email, password } = user;

    const [result] = await db.execute(
        `INSERT INTO users(name, username, email, password)
         VALUES (?, ?, ?, ?)`,
        [name, username, email, password]
    );

    return result;
};

const findUserByEmail = async (email) => {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows[0];
};

module.exports = {
    createUser,
    findUserByEmail
};