const bcrypt = require("bcrypt");
const User = require("../models/user.model");

const registerUser = async (userData) => {
    const { name, username, email, password } = userData;

    // Check if email already exists
    const existingUser = await User.findUserByEmail(email);

    if (existingUser) {
        throw new Error("Email already registered");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    await User.createUser({
        name,
        username,
        email,
        password: hashedPassword,
    });

    return {
        message: "User registered successfully",
    };
};

module.exports = {
    registerUser,
};