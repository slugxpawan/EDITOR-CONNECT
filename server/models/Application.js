const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
{
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
        required: true
    },

    editor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    coverLetter: {
        type: String,
        required: true
    },

    proposedPrice: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ["pending", "accepted", "rejected"],
        default: "pending"
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Application", applicationSchema);