import { motion } from "framer-motion";

function Loader() {
  return (
    <div className="min-h-screen flex items-center justify-center">

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
        className="w-16 h-16 rounded-full border-4 border-amber-400 border-t-transparent"
      />

    </div>
  );
}

export default Loader;