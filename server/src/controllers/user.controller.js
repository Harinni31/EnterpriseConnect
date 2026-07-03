const User = require("../models/user.model");

const getProfile = async (req, res) => {
    try {

        const user = await User.getProfile(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};


const getAllUsers = async (req, res) => {

    try {

        const users = await User.getAllUsers(req.user.id);

        res.json({
            success: true,
            users
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports = {
    getProfile,
    getAllUsers
};