const db = require("../config/database");

// Create User
const createUser = async (name, username, email, password, role = "USER") => {

    const [result] = await db.execute(
        `
        INSERT INTO users (name, username, email, password, role)
        VALUES (?, ?, ?, ?, ?)
        `,
        [name, username, email, password, role]
    );

    return result.insertId;
};

// Find user by Email
const findUserByEmail = async (email) => {

    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows[0];
};

// Find user by Username
const findUserByUsername = async (username) => {

    const [rows] = await db.execute(
        "SELECT * FROM users WHERE username = ?",
        [username]
    );

    return rows[0];
};

// Get Profile
const getProfile = async (id) => {

    const [rows] = await db.execute(
        `
        SELECT
            id,
            name,
            username,
            email,
            role
        FROM users
        WHERE id = ?
        `,
        [id]
    );

    return rows[0];
};

// Get All Users
const getAllUsers = async (currentUserId) => {

    const [rows] = await db.execute(
        `
        SELECT
            id,
            name,
            username,
            email,
            role
        FROM users
        WHERE id != ?
        ORDER BY name ASC
        `,
        [currentUserId]
    );

    return rows;
};

module.exports = {
    createUser,
    findUserByEmail,
    findUserByUsername,
    getProfile,
    getAllUsers
};