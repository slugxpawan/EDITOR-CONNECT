import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-12 text-center"
        >
          {/* Orange Glow */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-60 w-60 rounded-full bg-amber-500/20 blur-[120px]" />

          <h2 className="relative text-5xl font-bold">
            Ready to Hire Your
            <span className="text-amber-400"> Next Editor?</span>
          </h2>

          <p className="relative mt-6 text-zinc-400 max-w-2xl mx-auto">
            Join EditorConnect today to hire talented video editors or
            start your freelance editing career.
          </p>

          <div className="relative mt-10 flex flex-wrap justify-center gap-5">

            <Link
              to="/register"
              className="flex items-center gap-2 rounded-xl bg-amber-500 px-8 py-4 font-semibold text-black transition hover:bg-amber-400"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/jobs"
              className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 transition hover:bg-white/10"
            >
              Browse Jobs
            </Link>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default CTA;