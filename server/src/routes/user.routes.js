const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/auth.middleware");

const UserController = require("../controllers/user.controller");

router.get("/profile", verifyToken, UserController.getProfile);
router.get("/all",verifyToken,UserController.getAllUsers);

module.exports = router;