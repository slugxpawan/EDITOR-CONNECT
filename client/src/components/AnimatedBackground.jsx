import { motion } from "framer-motion";

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0B0B0F]">

      {/* Orange Glow */}
      <motion.div
        animate={{
          x: [0, 80, -50, 0],
          y: [0, -40, 40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
        className="absolute w-[500px] h-[500px] rounded-full bg-orange-500/25 blur-[140px] top-10 right-20"
      />

      {/* Purple Glow */}
      <motion.div
        animate={{
          x: [0, -100, 40, 0],
          y: [0, 50, -20, 0],
          scale: [1.1, 1, 1.3],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
        }}
        className="absolute w-[450px] h-[450px] rounded-full bg-purple-600/20 blur-[160px] bottom-0 left-0"
      />

      {/* Blue Glow */}
      <motion.div
        animate={{
          x: [0, 70, 0],
          y: [0, -60, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
        className="absolute w-[350px] h-[350px] rounded-full bg-cyan-500/15 blur-[120px] top-1/2 left-1/2"
      />

    </div>
  );
}

export default AnimatedBackground;