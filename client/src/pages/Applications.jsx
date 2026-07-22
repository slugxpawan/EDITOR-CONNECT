import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";

import API from "../services/api";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

function Applications() {
  const { jobId } = useParams();

  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await API.get(`/applications/${jobId}`);
      setApplications(res.data.applications);
    } catch (error) {
      toast.error("Failed to load applications");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await API.patch(
        `/applications/${id}/status`,
        {
          status,
        }
      );

      toast.success(res.data.message);

      fetchApplications();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update status"
      );
    }
  };

  return (
    <div className="min-h-screen px-6 py-12 text-white">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Applications
        </h1>

        {applications.length === 0 ? (

          <div className="text-center text-zinc-400 mt-20">
            No Applications Yet
          </div>

        ) : (

          <div className="space-y-8">

            {applications.map((app) => (

              <motion.div
                key={app._id}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
              >

                <h2 className="text-3xl font-bold">
                  {app.editor.name}
                </h2>

                <p className="text-zinc-400 mt-2">
                  {app.editor.email}
                </p>

                <p className="mt-5">
                  <strong>Bid:</strong> ₹{app.proposedPrice}
                </p>

                <p className="mt-3">
                  <strong>Status:</strong>{" "}
                  <span className="text-amber-400">
                    {app.status}
                  </span>
                </p>

                <div className="mt-6">
                  <h3 className="font-semibold mb-2">
                    Cover Letter
                  </h3>

                  <p className="text-zinc-300">
                    {app.coverLetter}
                  </p>
                </div>

                {app.status === "pending" && (

                  <div className="flex gap-4 mt-8">

                    <button
                      onClick={() =>
                        updateStatus(
                          app._id,
                          "accepted"
                        )
                      }
                      className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-xl"
                    >
                      Accept
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          app._id,
                          "rejected"
                        )
                      }
                      className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl"
                    >
                      Reject
                    </button>

                  </div>

                )}

              </motion.div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Applications;