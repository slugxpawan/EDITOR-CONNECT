import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function MyApplications() {

    const [applications, setApplications] = useState([]);

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await API.get(
                "/applications/my",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setApplications(res.data.applications);

        } catch {

            toast.error("Failed to load applications");

        }

    };

    return (

        <div className="min-h-screen text-white px-6 py-12">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-5xl font-bold mb-10">
                    My Applications
                </h1>

                <div className="space-y-6">

                    {applications.map((app) => (

                        <div
                            key={app._id}
                            className="bg-white/5 border border-white/10 rounded-3xl p-8"
                        >

                            <h2 className="text-3xl font-bold">
                                {app.job.title}
                            </h2>

                            <p className="text-zinc-400 mt-3">
                                Client : {app.job.client.name}
                            </p>

                            <p className="mt-5">
                                Status :
                                <span className="text-amber-400 ml-2">
                                    {app.status}
                                </span>
                            </p>

                            <p className="mt-2">
                                Proposed Price :
                                ₹{app.proposedPrice}
                            </p>

                            <Link
                                to={`/jobs/${app.job._id}`}
                                className="inline-block mt-6 bg-amber-500 text-black px-5 py-3 rounded-xl"
                            >
                                View Job
                            </Link>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

}

export default MyApplications;