const express = require("express");
const router = express.Router();

const {
  saveJob,
  getSavedJobs,
  removeSavedJob,
} = require("../controllers/savedJobController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Save a job
router.post(
  "/:jobId",
  protect,
  authorizeRoles("editor"),
  saveJob
);

// Get all saved jobs
router.get(
  "/my",
  protect,
  authorizeRoles("editor"),
  getSavedJobs
);

// Remove a saved job
router.delete(
  "/:jobId",
  protect,
  authorizeRoles("editor"),
  removeSavedJob
);

module.exports = router;