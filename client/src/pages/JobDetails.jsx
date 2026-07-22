import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  IndianRupee,
  CalendarDays,
  User,
  Mail,
} from "lucide-react";
import API from "../services/api";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const [coverLetter, setCoverLetter] = useState("");
  const [proposedPrice, setProposedPrice] = useState("");

  useEffect(() => {
    fetchJob();
  }, []);

  const fetchJob = async () => {
    try {
      const res = await API.get(`/jobs/${id}`);
      setJob(res.data.job);
    } catch (error) {
      toast.error("Failed to load job");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/applications",
        {
          jobId: id,
          coverLetter,
          proposedPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.message);

      setCoverLetter("");
      setProposedPrice("");

      navigate("/jobs");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Application Failed"
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-2xl">
        Loading...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-2xl">
        Job Not Found
      </div>
    );
  }

  // Safe skills handling
  let skills = [];

  if (Array.isArray(job.skills)) {
    skills = job.skills;
  } else if (typeof job.skills === "string") {
    skills = job.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
  }

  return (
    <div className="min-h-screen text-white px-6 py-12">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10">

          <h1 className="text-5xl font-bold">
            {job.title}
          </h1>

          <p className="mt-6 text-zinc-300 leading-8">
            {job.description}
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

            <IndianRupee className="text-amber-400" />

            <p className="mt-4 text-zinc-400">
              Budget
            </p>

            <h2 className="text-3xl font-bold">
              ₹{job.budget}
            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

            <CalendarDays className="text-amber-400" />

            <p className="mt-4 text-zinc-400">
              Deadline
            </p>

            <h2 className="text-2xl font-bold">
              {new Date(job.deadline).toLocaleDateString()}
            </h2>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">

            <User className="text-amber-400" />

            <p className="mt-4 text-zinc-400">
              Client
            </p>

            <h2 className="text-2xl font-bold">
              {job.client?.name}
            </h2>

            <div className="flex items-center gap-2 mt-2 text-zinc-400">
              <Mail size={16} />
              {job.client?.email}
            </div>

          </div>

        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-10">

          <h2 className="text-3xl font-bold mb-6">
            Required Skills
          </h2>

          <div className="flex flex-wrap gap-4">

            {skills.length > 0 ? (
              skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-5 py-3 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300"
                >
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-zinc-400">
                No skills added.
              </p>
            )}

          </div>

        </div>

        {user?.role === "editor" && (

          <motion.form
            onSubmit={handleApply}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-10"
          >

            <h2 className="text-3xl font-bold mb-8">
              Apply For This Job
            </h2>

            <textarea
              rows="6"
              placeholder="Write your cover letter..."
              value={coverLetter}
              onChange={(e) =>
                setCoverLetter(e.target.value)
              }
              className="w-full bg-black/20 border border-white/10 rounded-2xl p-4 outline-none focus:border-amber-400"
              required
            />

            <input
              type="number"
              placeholder="Proposed Price"
              value={proposedPrice}
              onChange={(e) =>
                setProposedPrice(e.target.value)
              }
              className="w-full mt-5 bg-black/20 border border-white/10 rounded-2xl p-4 outline-none focus:border-amber-400"
              required
            />

            <button
              type="submit"
              className="w-full mt-8 bg-amber-500 hover:bg-amber-400 text-black font-bold py-4 rounded-2xl transition"
            >
              Apply Now
            </button>

          </motion.form>

        )}

      </motion.div>

    </div>
  );
}

export default JobDetails;

