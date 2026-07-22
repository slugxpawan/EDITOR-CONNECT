import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-6">

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <h1 className="text-8xl font-extrabold text-amber-400">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-4">
          Page Not Found
        </h2>

        <p className="text-zinc-400 mt-4 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-gradient-to-r from-amber-400 to-orange-500 text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
        >
          Go Home
        </Link>
      </motion.div>

    </div>
  );
}

export default NotFound;