import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Users,
} from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "editor",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  // Name Validation
  if (!formData.name.trim()) {
    return toast.error("Name is required");
  }

  if (formData.name.trim().length < 3) {
    return toast.error("Name must be at least 3 characters");
  }

  // Email Validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(formData.email)) {
    return toast.error("Please enter a valid email address");
  }

  // Password Validation
  if (formData.password.length < 6) {
    return toast.error("Password must be at least 6 characters");
  }

  // Role Validation
  if (!["editor", "client"].includes(formData.role)) {
    return toast.error("Please select a valid role");
  }

  try {
    const response = await API.post(
      "/api/auth/register",
      formData
    );

    toast.success(response.data.message);

    navigate("/login");

  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Registration Failed"
    );
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-8"
      >
        <div className="text-center">

          <h1 className="text-4xl font-bold text-white">
            EditorConnect
          </h1>

          <p className="text-zinc-400 mt-2">
            Join the future of freelance editing
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 mt-8"
        >

          {/* Name */}

          <div className="relative">

            <User
              size={20}
              className="absolute left-4 top-4 text-amber-400"
            />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder-zinc-400 outline-none focus:ring-2 focus:ring-amber-400"
            />

          </div>

          {/* Email */}

          <div className="relative">

            <Mail
              size={20}
              className="absolute left-4 top-4 text-amber-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder-zinc-400 outline-none focus:ring-2 focus:ring-amber-400"
            />

          </div>

          {/* Password */}

          <div className="relative">

            <Lock
              size={20}
              className="absolute left-4 top-4 text-amber-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full pl-12 pr-12 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder-zinc-400 outline-none focus:ring-2 focus:ring-amber-400"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-4 text-zinc-400 hover:text-white"
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

          </div>

          {/* Role */}

          <div className="relative">

            <Users
              size={20}
              className="absolute left-4 top-4 text-amber-400"
            />

            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/10 border border-white/10 text-white outline-none focus:ring-2 focus:ring-amber-400 appearance-none"
            >
              <option className="bg-zinc-900" value="editor">
                Editor
              </option>

              <option className="bg-zinc-900" value="client">
                Client
              </option>
            </select>

          </div>

          {/* Button */}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-500 text-black shadow-lg hover:shadow-amber-500/30 transition"
          >
            Create Account
          </motion.button>

        </form>

        <p className="text-center text-zinc-400 mt-8">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-amber-400 hover:text-amber-300 font-semibold"
          >
            Login
          </Link>
        </p>

      </motion.div>
    </div>
  );
}

export default Register;
