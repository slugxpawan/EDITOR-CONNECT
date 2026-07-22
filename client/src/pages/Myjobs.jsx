import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  Briefcase,
  IndianRupee,
  CalendarDays,
  Pencil,
  Trash2,
  Eye,
  Users,
} from "lucide-react";

function MyJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const res = await API.get("/jobs/my");
      setJobs(res.data.jobs);
    } catch (error) {
      toast.error("Failed to load your jobs");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/jobs/${id}`);

      toast.success("Job deleted successfully");

      fetchMyJobs();
    } catch (error) {
      toast.error("Failed to delete job");
    }
  };

  return (
    <div className="min-h-screen px-6 py-10 text-white">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          My Posted Jobs
        </h1>

        {jobs.length === 0 ? (
          <div className="text-center mt-20">
            <Briefcase
              size={70}
              className="mx-auto text-zinc-500"
            />

            <h2 className="text-2xl mt-5">
              No Jobs Posted Yet
            </h2>

            <Link
              to="/post-job"
              className="inline-block mt-8 bg-amber-500 text-black px-6 py-3 rounded-xl font-semibold"
            >
              Post Your First Job
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {jobs.map((job) => (

              <motion.div
                key={job._id}
                whileHover={{ y: -8 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6"
              >

                <h2 className="text-2xl font-bold">
                  {job.title}
                </h2>

                <div className="flex items-center gap-2 mt-5 text-amber-400">
                  <IndianRupee size={18} />
                  ₹{job.budget}
                </div>

                <div className="flex items-center gap-2 mt-3 text-zinc-400">
                  <CalendarDays size={18} />
                  {new Date(job.deadline).toLocaleDateString()}
                </div>

                <span className="inline-block mt-5 px-4 py-2 rounded-full bg-green-500/20 text-green-400">
                  {job.status}
                </span>

                <div className="grid grid-cols-2 gap-3 mt-8">

                  <Link
                    to={`/jobs/${job._id}`}
                    className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 rounded-xl py-3"
                  >
                    <Eye size={18} />
                    View
                  </Link>

                  <Link
                    to={`/edit-job/${job._id}`}
                    className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 rounded-xl py-3 text-black"
                  >
                    <Pencil size={18} />
                    Edit
                  </Link>

                  <button
                    onClick={() => handleDelete(job._id)}
                    className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 rounded-xl py-3"
                  >
                    <Trash2 size={18} />
                    Delete
                  </button>

                  <Link
                    to={`/applications/${job._id}`}
                    className="flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 rounded-xl py-3 text-black"
                  >
                    <Users size={18} />
                    Applications
                  </Link>

                </div>

              </motion.div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default MyJobs;