import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import socket from "../services/socket";
import toast from "react-hot-toast";
import API from "../services/api";

import {
  Home,
  Briefcase,
  Heart,
  LayoutDashboard,
  User,
  PlusCircle,
  LogOut,
  Bell,
} from "lucide-react";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [unreadCount, setUnreadCount] = useState(0);

  // Real-time notification listener
  useEffect(() => {
    const handleApplicationStatus = (data) => {
      toast.success(data.message);

      setUnreadCount((prev) => prev + 1);
    };

    socket.on("application-status", handleApplicationStatus);

    return () => {
      socket.off("application-status", handleApplicationStatus);
    };
  }, []);

  // Fetch unread notifications on login
  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/notifications/my");

      const unread = res.data.notifications.filter(
        (notification) => !notification.isRead
      );

      setUnreadCount(unread.length);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItem = {
    whileHover: { y: -2, scale: 1.05 },
    transition: { duration: 0.2 },
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/30 border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent"
        >
          EditorConnect
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">

          <motion.div {...navItem}>
            <Link
              to="/"
              className="flex items-center gap-2 hover:text-amber-400"
            >
              <Home size={18} />
              Home
            </Link>
          </motion.div>

          <motion.div {...navItem}>
            <Link
              to="/jobs"
              className="flex items-center gap-2 hover:text-amber-400"
            >
              <Briefcase size={18} />
              Jobs
            </Link>
          </motion.div>

          {user?.role === "editor" && (
            <motion.div {...navItem}>
              <Link
                to="/saved-jobs"
                className="flex items-center gap-2 hover:text-amber-400"
              >
                <Heart size={18} />
                Saved
              </Link>
            </motion.div>
          )}

          {user && (
            <motion.div {...navItem}>
              <Link
                to="/dashboard"
                className="flex items-center gap-2 hover:text-amber-400"
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>
            </motion.div>
          )}

          {user?.role === "client" && (
            <motion.div {...navItem}>
              <Link
                to="/post-job"
                className="flex items-center gap-2 hover:text-amber-400"
              >
                <PlusCircle size={18} />
                Post Job
              </Link>
            </motion.div>
          )}

          {user && (
            <motion.div {...navItem}>
              <Link
                to="/profile"
                className="flex items-center gap-2 hover:text-amber-400"
              >
                <User size={18} />
                Profile
              </Link>
            </motion.div>
          )}

          {/* Notifications */}
          {user && (
            <motion.div {...navItem}>
              <Link
                to="/notifications"
                className="relative flex items-center hover:text-amber-400"
              >
                <Bell size={22} />

                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-[20px] h-5 px-1 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </Link>
            </motion.div>
          )}

          {user ? (
            <>
              {/* User Info */}
              <div className="hidden md:flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full">

                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 flex items-center justify-center text-black font-bold">
                  {user.name?.charAt(0).toUpperCase()}
                </div>

                <span className="font-medium">
                  {user.name}
                </span>

              </div>

              {/* Logout */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-xl font-semibold"
              >
                <LogOut size={18} />
                Logout
              </motion.button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-amber-400"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-gradient-to-r from-amber-400 to-orange-500 text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
              >
                Register
              </Link>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;




          
