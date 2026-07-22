const Job = require("../models/Job");
const Application = require("../models/Application");
const SavedJob = require("../models/SavedJob");

const getDashboard = async (req, res) => {
  try {
    // ================= CLIENT DASHBOARD =================

    if (req.user.role === "client") {
      const jobs = await Job.find({ client: req.user._id })
        .sort({ createdAt: -1 });

      const jobIds = jobs.map((job) => job._id);

      const applications = await Application.find({
        job: { $in: jobIds },
      });

      const recentJobs = jobs.slice(0, 5);

      return res.status(200).json({
        success: true,
        dashboard: {
          totalJobs: jobs.length,
          totalApplications: applications.length,
          openJobs: jobs.filter((job) => job.status === "open").length,
          completedJobs: jobs.filter(
            (job) => job.status === "completed"
          ).length,
          recentJobs,
        },
      });
    }

    // ================= EDITOR DASHBOARD =================

    const applications = await Application.find({
      editor: req.user._id,
    })
      .populate({
        path: "job",
        select: "title budget deadline",
      })
      .sort({ createdAt: -1 });

    const savedJobs = await SavedJob.countDocuments({
      user: req.user._id,
    });

    res.status(200).json({
      success: true,
      dashboard: {
        totalApplications: applications.length,
        accepted: applications.filter(
          (a) => a.status === "accepted"
        ).length,
        rejected: applications.filter(
          (a) => a.status === "rejected"
        ).length,
        pending: applications.filter(
          (a) => a.status === "pending"
        ).length,
        savedJobs,
        recentApplications: applications.slice(0, 5),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};

