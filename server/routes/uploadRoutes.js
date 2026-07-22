const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const User = require("../models/User");

router.post(
  "/profile-photo",
  protect,
  upload.single("image"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No image uploaded",
        });
      }

      const user = await User.findById(req.user._id);

      user.profilePhoto = req.file.path;

      await user.save();

      res.status(200).json({
        success: true,
        message: "Profile photo uploaded successfully",
        profilePhoto: user.profilePhoto,
        user,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
);

module.exports = router;