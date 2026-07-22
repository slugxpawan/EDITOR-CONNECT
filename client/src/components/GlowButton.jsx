import { motion } from "framer-motion";

function GlowButton({
  children,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      type={type}
      onClick={onClick}
      className={`px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-semibold shadow-lg shadow-orange-500/30 ${className}`}
    >
      {children}
    </motion.button>
  );
}

export default GlowButton;