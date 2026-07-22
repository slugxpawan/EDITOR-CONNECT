import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Users } from "lucide-react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-14 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400">
            🎬 Freelance Marketplace for Video Editors
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mt-8">
            Find The
            <br />
            <span className="text-amber-400">
              Perfect Editor
            </span>
            <br />
            For Your Project.
          </h1>

          <p className="text-zinc-400 text-lg mt-8 max-w-xl leading-8">
            Hire talented video editors or discover amazing freelance
            opportunities. Fast, secure and built for creators.
          </p>

          <div className="flex gap-5 mt-10 flex-wrap">

            <Link
              to="/jobs"
              className="bg-amber-500 hover:bg-amber-400 text-black px-7 py-4 rounded-2xl flex items-center gap-2 font-semibold transition"
            >
              Browse Jobs
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/register"
              className="border border-white/10 bg-white/5 backdrop-blur-xl px-7 py-4 rounded-2xl hover:bg-white/10 transition"
            >
              Get Started
            </Link>

          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[32px] p-8 shadow-2xl">

            <div className="flex justify-between items-center">
              <div>
                <p className="text-zinc-500">
                  Available Editors
                </p>

                <h2 className="text-5xl font-bold mt-2">
                  500+
                </h2>
              </div>

              <Users className="text-amber-400" size={45} />
            </div>

            <div className="h-px bg-white/10 my-8"></div>

            <div className="flex justify-between items-center">

              <div>
                <p className="text-zinc-500">
                  Projects Completed
                </p>

                <h2 className="text-5xl font-bold mt-2">
                  1200+
                </h2>
              </div>

              <Briefcase className="text-amber-400" size={45} />
            </div>

            <div className="mt-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 p-5">

              <p className="text-amber-300 text-lg font-semibold">
                ⭐ Trusted by Creators
              </p>

              <p className="text-zinc-400 mt-3">
                Hire editors for YouTube, Instagram, Ads,
                Shorts and Commercial videos.
              </p>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;