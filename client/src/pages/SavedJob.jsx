import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, CalendarDays, IndianRupee, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import API from "../services/api";

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSavedJobs();
  }, []);

  const fetchSavedJobs = async () => {
    try {
      const res = await API.get("/saved-jobs/my");
      setSavedJobs(res.data.savedJobs);
    } catch (error) {
      toast.error("Failed to load saved jobs");
    } finally {
      setLoading(false);
    }
  };

  const removeSavedJob = async (jobId) => {
    try {
      await API.delete(`/saved-jobs/${jobId}`);

      setSavedJobs((prev) =>
        prev.filter((item) => item.job._id !== jobId)
      );

      toast.success("Removed from saved jobs");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-2xl">
        Loading Saved Jobs...
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white px-6 py-12">
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-bold flex items-center gap-3">
            <Heart className="fill-red-500 text-red-500" />
            Saved Jobs
          </h1>

          <p className="text-zinc-400 mt-3">
            Your favorite freelance opportunities.
          </p>
        </motion.div>

        {savedJobs.length === 0 ? (
          <div className="text-center text-zinc-400 py-24 text-xl">
            ❤️ No saved jobs yet.
          </div>
        ) : (
          <div className="grid gap-8 mt-12">

            {savedJobs.map((item, index) => {
              const job = item.job;

              return (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{
                    y: -6,
                    scale: 1.01,
                  }}
                  className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-amber-400 transition-all"
                >

                  <div className="flex justify-between flex-wrap gap-6">

                    <div className="flex-1">

                      <h2 className="text-3xl font-bold">
                        {job.title}
                      </h2>

                      <p className="text-zinc-400 mt-4">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-4 mt-6">

                        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full">
                          <IndianRupee size={16} />
                          ₹{job.budget}
                        </div>

                        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full">
                          <CalendarDays size={16} />
                          {new Date(job.deadline).toLocaleDateString()}
                        </div>

                      </div>

                      {job.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-5">

                          {job.skills.map((skill, i) => (
                            <span
                              key={i}
                              className="bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-sm"
                            >
                              {skill}
                            </span>
                          ))}

                        </div>
                      )}

                      {job.client && (
                        <div className="mt-6">
                          <p className="font-semibold">
                            👤 {job.client.name}
                          </p>

                          <p className="text-zinc-400 text-sm">
                            {job.client.email}
                          </p>
                        </div>
                      )}

                    </div>

                    <div className="flex flex-col justify-end gap-3">

                      <button
                        onClick={() => removeSavedJob(job._id)}
                        className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-xl font-semibold"
                      >
                        Remove ❤️
                      </button>

                      <Link
                        to={`/jobs/${job._id}`}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-semibold px-6 py-3 rounded-xl hover:scale-105 transition"
                      >
                        View Details
                        <ArrowRight size={18} />
                      </Link>

                    </div>

                  </div>

                </motion.div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
}

export default SavedJobs;