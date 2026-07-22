const express = require("express");

const router = express.Router();

const { applyJob, getApplicationsByJob,getMyApplications,updateApplicationStatus } = require("../controllers/applicationController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get(
    "/my",
    protect,
    authorizeRoles("editor"),
    getMyApplications
);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("client"),
  updateApplicationStatus
);

router.get("/:jobId",
    protect,
    authorizeRoles("client"),
    getApplicationsByJob
);

router.post(
    "/",
    protect,
    authorizeRoles("editor"),
    applyJob
);

module.exports = router;