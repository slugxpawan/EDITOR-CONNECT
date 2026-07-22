const express = require("express");

const router = express.Router();

const { createJob, getAllJobs , getJobById, updateJob, deleteJob,getMyJobs} = require("../controllers/jobController");

const protect = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

router.delete("/:id",
    protect,
    authorizeRoles("client"),
    deleteJob
);

router.put("/:id",
    protect,
    authorizeRoles("client"),
    updateJob
);

router.get(
  "/my",
  protect,
  authorizeRoles("client"),
  getMyJobs
);

router.get("/:id", getJobById);

router.get("/", getAllJobs);




router.post(
    "/",
    protect,
    authorizeRoles("client"),
    createJob
);

module.exports = router;
