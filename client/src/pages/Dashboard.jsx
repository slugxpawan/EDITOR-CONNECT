import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  FileText,
  CheckCircle,
  Clock,
  XCircle,
  Heart,
} from "lucide-react";
import API from "../services/api";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

function Dashboard() {
  const { user } = useAuth();

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard");

      setDashboard(res.data.dashboard);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load dashboard"
      );
    }
  };

  if (!dashboard) {
  return <Loader />;
}

  return (
    <div className="min-h-screen text-white px-8 py-10">

      <div className="max-w-7xl mx-auto">

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-2"
        >
          Welcome, {user.name} 👋
        </motion.h1>

        <p className="text-zinc-400 mb-10">
          Here's your dashboard overview.
        </p>

        {/* ================= STATS ================= */}

        {user.role === "client" ? (

          <div className="grid md:grid-cols-4 gap-6">

            <Card
              title="Jobs Posted"
              value={dashboard.totalJobs}
              icon={<Briefcase size={30} />}
            />

            <Card
              title="Applications"
              value={dashboard.totalApplications}
              icon={<FileText size={30} />}
            />

            <Card
              title="Open Jobs"
              value={dashboard.openJobs}
              icon={<Clock size={30} />}
            />

            <Card
              title="Completed"
              value={dashboard.completedJobs}
              icon={<CheckCircle size={30} />}
            />

          </div>

        ) : (

          <div className="grid md:grid-cols-5 gap-6">

            <Card
              title="Applications"
              value={dashboard.totalApplications}
              icon={<FileText size={30} />}
            />

            <Card
              title="Accepted"
              value={dashboard.accepted}
              icon={<CheckCircle size={30} />}
            />

            <Card
              title="Pending"
              value={dashboard.pending}
              icon={<Clock size={30} />}
            />

            <Card
              title="Rejected"
              value={dashboard.rejected}
              icon={<XCircle size={30} />}
            />

            <Card
              title="Saved Jobs"
              value={dashboard.savedJobs}
              icon={<Heart size={30} />}
            />

          </div>

        )}

        {/* ================= RECENT ================= */}

        <div className="mt-12">

          <h2 className="text-3xl font-bold mb-6">
            Recent Activity
          </h2>

          <div className="space-y-5">

            {user.role === "client"
              ? dashboard.recentJobs.map((job) => (

                  <motion.div
                    key={job._id}
                    whileHover={{ scale: 1.01 }}
                    className="bg-white/5 border border-white/10 rounded-2xl p-6"
                  >

                    <div className="flex justify-between">

                      <div>

                        <h3 className="text-xl font-semibold">
                          {job.title}
                        </h3>

                        <p className="text-zinc-400 mt-2">
                          ₹{job.budget}
                        </p>

                      </div>

                      <span className="text-amber-400 capitalize">
                        {job.status}
                      </span>

                    </div>

                  </motion.div>

                ))
              : dashboard.recentApplications.map((app) => (

                  <motion.div
                    key={app._id}
                    whileHover={{ scale: 1.01 }}
                    className="bg-white/5 border border-white/10 rounded-2xl p-6"
                  >

                    <div className="flex justify-between">

                      <div>

                        <h3 className="text-xl font-semibold">
                          {app.job?.title}
                        </h3>

                        <p className="text-zinc-400 mt-2">
                          ₹{app.job?.budget}
                        </p>

                      </div>

                      <span
                        className={`capitalize ${
                          app.status === "accepted"
                            ? "text-green-400"
                            : app.status === "pending"
                            ? "text-yellow-400"
                            : "text-red-400"
                        }`}
                      >
                        {app.status}
                      </span>

                    </div>

                  </motion.div>

                ))}

          </div>

        </div>

      </div>

    </div>
  );
}

function Card({ title, value, icon }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
      }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-6"
    >
      <div className="flex justify-between items-center">

        <div>

          <p className="text-zinc-400">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {value}
          </h2>

        </div>

        <div className="text-amber-400">
          {icon}
        </div>

      </div>
    </motion.div>
  );
}

export default Dashboard;
