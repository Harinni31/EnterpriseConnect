const AuthService = require("../services/auth.service");

const register = async (req, res) => {
    try {
        const result = await AuthService.registerUser(req.body);

        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    register,
};