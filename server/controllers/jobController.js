const Job = require("../models/Job");

const createJob = async (req, res) => {

    try {

        const {
            title,
            description,
            budget,
            deadline,
            skills
        } = req.body;

        if (
            !title ||
            !description ||
            !budget ||
            !deadline
        ) {

            return res.status(400).json({
                success:false,
                message:"Please fill all required fields"
            });

        }

        const job = await Job.create({

            title,
            description,
            budget,
            deadline,
            skills,

            client:req.user._id

        });

        res.status(201).json({

            success:true,

            message:"Job Created Successfully",

            job

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};
const getAllJobs = async (req, res) => {
    try {

        const jobs = await Job.find()
            .populate("client", "name email");

        res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({
      client: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getJobById = async (req, res) => {

    try {

        const job = await Job.findById(req.params.id)
            .populate("client", "name email");

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        res.status(200).json({
            success: true,
            job
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};
const updateJob = async (req, res) => {
    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        // Ownership Check
        if (job.client.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You can update only your own jobs"
            });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            success: true,
            message: "Job updated successfully",
            job: updatedJob
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
const deleteJob = async (req, res) => {
    try {

        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        if (job.client.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You can delete only your own jobs"
            });
        }

        await job.deleteOne();

        res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
module.exports = {
    createJob,getAllJobs,getJobById,updateJob,deleteJob,getMyJobs
};