import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  User,
  MapPin,
  Briefcase,
  IndianRupee,
  Link as LinkIcon,
  FileText,
  Save,
} from "lucide-react";

function Profile() {
  const { user, login } = useAuth();

  const [formData, setFormData] = useState({
    bio: user?.bio || "",
    skills: user?.skills || "",
    experience: user?.experience || "",
    hourlyRate: user?.hourlyRate || "",
    location: user?.location || "",
    portfolio: user?.portfolio || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.bio.trim().length > 0 &&
      formData.bio.trim().length < 20
    ) {
      return toast.error(
        "Bio must be at least 20 characters"
      );
    }

    if (
      formData.hourlyRate &&
      (isNaN(formData.hourlyRate) ||
        Number(formData.hourlyRate) < 0)
    ) {
      return toast.error(
        "Hourly rate cannot be negative"
      );
    }

    if (
      formData.experience &&
      (isNaN(formData.experience) ||
        Number(formData.experience) < 0)
    ) {
      return toast.error(
        "Experience cannot be negative"
      );
    }

    if (
      formData.portfolio &&
      !/^https?:\/\/.+/.test(formData.portfolio)
    ) {
      return toast.error(
        "Portfolio must start with http:// or https://"
      );
    }

    try {
      const token = localStorage.getItem("token");

      const res = await API.put(
        "/api/auth/profile",
        {
          ...formData,
          bio: formData.bio.trim(),
          skills: formData.skills.trim(),
          location: formData.location.trim(),
          portfolio: formData.portfolio.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      login(res.data.user, token);

      toast.success(res.data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Profile Update Failed"
      );
    }
  };

  return (
    <div className="min-h-screen px-6 py-12 text-white">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl mx-auto bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden"
      >

        {/* Header */}

        <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 h-44 relative">

          <div className="absolute -bottom-14 left-10">

            <div className="w-28 h-28 rounded-full bg-black border-4 border-white flex items-center justify-center text-4xl font-bold">

              {user?.name
                ?.split(" ")
                .map((word) => word[0])
                .join("")
                .toUpperCase()}

            </div>

          </div>

        </div>

        <div className="pt-20 px-10 pb-10">

          <h1 className="text-4xl font-bold">
            {user?.name}
          </h1>

          <span className="inline-block mt-3 px-4 py-1 rounded-full bg-amber-500/20 text-amber-300 capitalize">
            {user?.role}
          </span>

          <p className="text-zinc-400 mt-3">
            {user?.email}
          </p>

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-6 mt-10"
          >

            {/* Bio */}

            <div className="md:col-span-2">

              <label className="flex items-center gap-2 mb-2 text-zinc-300">
                <FileText size={18} />
                Bio
              </label>

              <textarea
                name="bio"
                rows="5"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell everyone about yourself..."
                className="w-full bg-white/10 border border-white/10 rounded-xl p-4 outline-none focus:ring-2 focus:ring-amber-400"
              />

            </div>

            {/* Skills */}

            <div>

              <label className="flex items-center gap-2 mb-2 text-zinc-300">
                <User size={18} />
                Skills
              </label>

              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="React, Premiere Pro..."
                className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-400"
              />

            </div>

            {/* Experience */}

            <div>

              <label className="flex items-center gap-2 mb-2 text-zinc-300">
                <Briefcase size={18} />
                Experience
              </label>

              <input
                type="number"
                min="0"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="2"
                className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-400"
              />

            </div>

            {/* Hourly Rate */}

            <div>

              <label className="flex items-center gap-2 mb-2 text-zinc-300">
                <IndianRupee size={18} />
                Hourly Rate
              </label>

              <input
                type="number"
                min="0"
                name="hourlyRate"
                value={formData.hourlyRate}
                onChange={handleChange}
                placeholder="500"
                className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-400"
              />

            </div>
                        {/* Location */}

            <div>

              <label className="flex items-center gap-2 mb-2 text-zinc-300">
                <MapPin size={18} />
                Location
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Jaipur"
                className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-400"
              />

            </div>

            {/* Portfolio */}

            <div className="md:col-span-2">

              <label className="flex items-center gap-2 mb-2 text-zinc-300">
                <LinkIcon size={18} />
                Portfolio
              </label>

              <input
                type="url"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                placeholder="https://yourportfolio.com"
                className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none focus:ring-2 focus:ring-amber-400"
              />

            </div>

            {/* Profile Summary */}

            <div className="md:col-span-2">

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

                <h2 className="text-xl font-bold mb-4">
                  Profile Summary
                </h2>

                <div className="grid md:grid-cols-2 gap-4">

                  <div>
                    <p className="text-zinc-400 text-sm">
                      Experience
                    </p>

                    <p className="font-semibold">
                      {formData.experience || "Not Added"}
                    </p>
                  </div>

                  <div>
                    <p className="text-zinc-400 text-sm">
                      Hourly Rate
                    </p>

                    <p className="font-semibold">
                      {formData.hourlyRate
                        ? `₹${formData.hourlyRate}/hr`
                        : "Not Added"}
                    </p>
                  </div>

                  <div>
                    <p className="text-zinc-400 text-sm">
                      Location
                    </p>

                    <p className="font-semibold">
                      {formData.location || "Not Added"}
                    </p>
                  </div>

                  <div>
                    <p className="text-zinc-400 text-sm">
                      Skills
                    </p>

                    <p className="font-semibold break-words">
                      {formData.skills || "Not Added"}
                    </p>
                  </div>

                </div>

              </div>

            </div>

            {/* Save Button */}

            <div className="md:col-span-2">

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-500 text-black font-bold py-4 rounded-xl shadow-lg hover:shadow-amber-500/30 transition"
              >

                <Save size={20} />

                Save Profile

              </motion.button>

            </div>

          </form>

        </div>

      </motion.div>

    </div>
  );
}

export default Profile;
