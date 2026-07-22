const { getIO } = require("../socket/socket");
const Application = require("../models/Application");
const Job = require("../models/Job");
const Notification = require("../models/Notification");

// Apply for a Job
const applyJob = async (req, res) => {
  try {
    const { jobId, coverLetter, proposedPrice } = req.body;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const alreadyApplied = await Application.findOne({
      job: jobId,
      editor: req.user._id,
    });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message: "Already Applied",
      });
    }

    const application = await Application.create({
      job: jobId,
      editor: req.user._id,
      coverLetter,
      proposedPrice,
    });

    // Notify Client
    await Notification.create({
      user: job.client,
      message: `${req.user.name} applied for your job "${job.title}".`,
    });

    res.status(201).json({
      success: true,
      message: "Applied Successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Applications for a Job
const getApplicationsByJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    if (job.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    const applications = await Application.find({
      job: req.params.jobId,
    })
      .populate("editor", "name email bio skills experience")
      .populate("job", "title budget");

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Accept / Reject Application
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const application = await Application.findById(req.params.id).populate({
      path: "job",
      select: "client title",
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    if (
      application.job.client.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Access Denied",
      });
    }

    application.status = status;
await application.save();

const io = getIO();

io.to(application.editor.toString()).emit("application-status", {
  message: `Your application has been ${status}`,
  status,
  jobId: application.job._id,
});

    // Notify Editor
    await Notification.create({
      user: application.editor,
      message:
        status === "accepted"
          ? `🎉 Your application for "${application.job.title}" has been accepted.`
          : `❌ Your application for "${application.job.title}" has been rejected.`,
    });

    res.status(200).json({
      success: true,
      message: `Application ${status}`,
      application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Logged-in Editor Applications
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      editor: req.user._id,
    }).populate({
      path: "job",
      populate: {
        path: "client",
        select: "name email",
      },
    });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  applyJob,
  getApplicationsByJob,
  updateApplicationStatus,
  getMyApplications,
};
