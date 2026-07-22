import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  Briefcase,
  FileText,
  IndianRupee,
  CalendarDays,
  Wrench,
} from "lucide-react";

function PostJob() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    budget: "",
    deadline: "",
    skills: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      return toast.error("Job title is required");
    }

    if (formData.title.trim().length < 5) {
      return toast.error("Job title must be at least 5 characters");
    }

    if (!formData.description.trim()) {
      return toast.error("Description is required");
    }

    if (formData.description.trim().length < 20) {
      return toast.error(
        "Description must be at least 20 characters"
      );
    }

    if (!formData.budget) {
      return toast.error("Budget is required");
    }

    if (Number(formData.budget) <= 0) {
      return toast.error("Budget must be greater than 0");
    }

    if (!formData.deadline) {
      return toast.error("Please select a deadline");
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (new Date(formData.deadline) < today) {
      return toast.error("Deadline cannot be in the past");
    }

    const skillsArray = formData.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter((skill) => skill !== "");

    if (skillsArray.length === 0) {
      return toast.error("Please enter at least one skill");
    }

    try {
      const token = localStorage.getItem("token");

      const response = await API.post(
        "/jobs",
        {
          title: formData.title.trim(),
          description: formData.description.trim(),
          budget: Number(formData.budget),
          deadline: formData.deadline,
          skills: skillsArray,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(response.data.message);

      setFormData({
        title: "",
        description: "",
        budget: "",
        deadline: "",
        skills: "",
      });

      navigate("/jobs");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to create job"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl"
      >

        <h1 className="text-4xl font-bold text-center text-white">
          Post a New Job
        </h1>

        <p className="text-center text-zinc-400 mt-2">
          Hire talented editors for your next project.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 mt-8"
        >

          <div className="relative">
            <Briefcase
              size={20}
              className="absolute left-4 top-4 text-amber-400"
            />

            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={formData.title}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder-zinc-400 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="relative">
            <FileText
              size={20}
              className="absolute left-4 top-4 text-amber-400"
            />

            <textarea
              rows="6"
              name="description"
              placeholder="Describe your project..."
              value={formData.description}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder-zinc-400 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="relative">
              <IndianRupee
                size={20}
                className="absolute left-4 top-4 text-amber-400"
              />

              <input
                type="number"
                name="budget"
                placeholder="Budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder-zinc-400 outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <div className="relative">
              <CalendarDays
                size={20}
                className="absolute left-4 top-4 text-amber-400"
              />

              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/10 text-white outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

          </div>

          <div className="relative">
            <Wrench
              size={20}
              className="absolute left-4 top-4 text-amber-400"
            />

            <input
              type="text"
              name="skills"
              placeholder="Premiere Pro, After Effects, Photoshop"
              value={formData.skills}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder-zinc-400 outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-500 text-black font-bold text-lg"
          >
            Post Job
          </motion.button>

        </form>

      </motion.div>

    </div>
  );
}

export default PostJob;



    
