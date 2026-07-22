import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  CalendarDays,
  IndianRupee,
  Heart,
  ArrowRight,
} from "lucide-react";
import API from "../services/api";
import toast from "react-hot-toast";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  

  const [search, setSearch] = useState("");
  const [budgetFilter, setBudgetFilter] = useState("all");
  const [skillFilter, setSkillFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    fetchJobs();
    fetchSavedJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs");
      setJobs(res.data.jobs);
    } catch (error) {
      toast.error("Failed to load jobs");
    }
  };

  const fetchSavedJobs = async () => {
    try {
      const res = await API.get("/saved-jobs/my");

      const ids = res.data.savedJobs.map(
        (item) => item.job._id
      );

      setSavedJobs(ids);
    } catch (error) {
      console.log(error);
    }
  };

  const toggleSaveJob = async (jobId) => {
    try {
      if (savedJobs.includes(jobId)) {
        await API.delete(`/saved-jobs/${jobId}`);

        setSavedJobs(
          savedJobs.filter((id) => id !== jobId)
        );

        toast.success("Removed from Saved Jobs");
      } else {
        await API.post(`/saved-jobs/${jobId}`);

        setSavedJobs([...savedJobs, jobId]);

        toast.success("Job Saved ❤️");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  const allSkills = [
    ...new Set(
      jobs.flatMap((job) => job.skills || [])
    ),
  ];

  const filteredJobs = jobs
    .filter((job) =>
      job.title
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((job) => {
      if (budgetFilter === "all") return true;
      if (budgetFilter === "0-5000")
        return job.budget <= 5000;
      if (budgetFilter === "5001-10000")
        return (
          job.budget > 5000 &&
          job.budget <= 10000
        );

      return job.budget > 10000;
    })
    .filter((job) =>
      skillFilter === "all"
        ? true
        : job.skills?.includes(skillFilter)
    )
    .filter((job) =>
      statusFilter === "all"
        ? true
        : job.status === statusFilter
    )
    .sort((a, b) => {
      if (sortBy === "newest")
        return (
          new Date(b.createdAt) -
          new Date(a.createdAt)
        );

      if (sortBy === "oldest")
        return (
          new Date(a.createdAt) -
          new Date(b.createdAt)
        );

      if (sortBy === "highest")
        return b.budget - a.budget;

      if (sortBy === "lowest")
        return a.budget - b.budget;

      return 0;
    });

  return (
    <div className="min-h-screen text-white py-12 px-6">

      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-bold">
            Find Your Next Project
          </h1>

          <p className="text-zinc-400 mt-3">
            Browse freelance opportunities from creators worldwide.
          </p>

        </motion.div>

        <div className="relative mt-10">

          <Search
            className="absolute left-5 top-4 text-zinc-500"
            size={20}
          />

          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl py-4 pl-14 pr-5 outline-none focus:border-amber-400"
          />

        </div>

        <div className="grid md:grid-cols-4 gap-4 mt-6">

          <select
            value={budgetFilter}
            onChange={(e) =>
              setBudgetFilter(e.target.value)
            }
            className="bg-white/5 border border-white/10 rounded-xl p-3"
          >
            <option value="all">
              All Budgets
            </option>
            <option value="0-5000">
              ₹0 - ₹5000
            </option>
            <option value="5001-10000">
              ₹5001 - ₹10000
            </option>
            <option value="10001">
              ₹10000+
            </option>
          </select>

          <select
            value={skillFilter}
            onChange={(e) =>
              setSkillFilter(e.target.value)
            }
            className="bg-white/5 border border-white/10 rounded-xl p-3"
          >
            <option value="all">
              All Skills
            </option>

            {allSkills.map((skill) => (
              <option
                key={skill}
                value={skill}
              >
                {skill}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            className="bg-white/5 border border-white/10 rounded-xl p-3"
          >
            <option value="all">
              All Status
            </option>

            <option value="open">
              Open
            </option>

            <option value="completed">
              Completed
            </option>

            <option value="closed">
              Closed
            </option>

          </select>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="bg-white/5 border border-white/10 rounded-xl p-3"
          >
            <option value="newest">
              Newest
            </option>

            <option value="oldest">
              Oldest
            </option>

            <option value="highest">
              Highest Budget
            </option>

            <option value="lowest">
              Lowest Budget
            </option>

          </select>

        </div>

        <div className="grid gap-8 mt-12">          {filteredJobs.map((job, index) => (
            <motion.div
              key={job._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{
                y: -8,
                scale: 1.01,
              }}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-amber-400 transition-all duration-300"
            >
              <div className="flex justify-between flex-wrap gap-6">

                <div className="flex-1">

                  <h2 className="text-3xl font-bold">
                    {job.title}
                  </h2>

                  <p className="text-zinc-400 mt-4 line-clamp-3">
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

                    <div
                      className={`px-4 py-2 rounded-full ${
                        job.status === "open"
                          ? "bg-green-500/20 text-green-400"
                          : job.status === "completed"
                          ? "bg-blue-500/20 text-blue-400"
                          : "bg-red-500/20 text-red-400"
                      }`}
                    >
                      {job.status}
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
                    <div className="flex items-center gap-3 mt-6">

                      <div className="w-11 h-11 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 flex items-center justify-center font-bold text-black text-lg">
                        {job.client.name?.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <p className="font-semibold">
                          {job.client.name}
                        </p>

                        <p className="text-zinc-400 text-sm">
                          {job.client.email}
                        </p>
                      </div>

                    </div>
                  )}

                </div>

                <div className="flex items-end gap-3">

                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleSaveJob(job._id)}
                    className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center hover:border-red-400 transition"
                  >
                    <Heart
                      size={22}
                      className={
                        savedJobs.includes(job._id)
                          ? "fill-red-500 text-red-500"
                          : "text-white"
                      }
                    />
                  </motion.button>

                  <Link
                    to={`/jobs/${job._id}`}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-black font-semibold px-6 py-3 rounded-xl hover:scale-105 transition"
                  >
                    View Details
                    <ArrowRight size={18} />
                  </Link>

                </div>

              </div>
            </motion.div>
          ))}

          {filteredJobs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <h2 className="text-3xl font-bold">
                No Jobs Found
              </h2>

              <p className="text-zinc-400 mt-3">
                Try changing your search or filters.
              </p>
            </motion.div>
          )}

        </div>

      </div>
    </div>
  );
}

export default Jobs;

