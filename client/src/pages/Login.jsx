import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
} from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  // Email Validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(formData.email)) {
    return toast.error("Please enter a valid email address");
  }

  // Password Validation
  if (!formData.password.trim()) {
    return toast.error("Password is required");
  }

  if (formData.password.length < 6) {
    return toast.error("Password must be at least 6 characters");
  }

  try {
    const response = await API.post("/api/auth/login", {
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
    });

    login(response.data.user, response.data.token);

    toast.success("Login Successful");

    navigate("/");
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Login Failed"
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

          <motion.div
            initial={{ rotate: -20 }}
            animate={{ rotate: 0 }}
            transition={{ duration: 0.4 }}
            className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-500 flex items-center justify-center"
          >
            <LogIn className="text-black" size={30} />
          </motion.div>

          <h1 className="text-4xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="text-zinc-400 mt-2">
            Login to continue using EditorConnect
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 mt-8"
        >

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

          <div className="flex justify-end">
  <Link
    to="/forgot-password"
    className="text-sm text-amber-400 hover:text-amber-300"
  >
    Forgot Password?
  </Link>
</div>

          {/* Login Button */}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-amber-400 via-orange-500 to-yellow-500 text-black shadow-lg hover:shadow-amber-500/30 transition"
          >
            Login
          </motion.button>

        </form>

        <p className="text-center text-zinc-400 mt-8">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-amber-400 hover:text-amber-300 font-semibold"
          >
            Register
          </Link>
        </p>

      </motion.div>

    </div>
  );
}

export default Login;
