const express = require("express");

const router = express.Router();
const protect = require("../middleware/authMiddleware");

const { registerUser, loginUser , getProfile , updateProfile, getAllEditors,forgotPassword,resetPassword} = require("../controllers/authController");


router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.get("/editors", protect, getAllEditors);
router.post("/forgot-password", forgotPassword);
router.put("/reset-password/:token", resetPassword);
module.exports = router;