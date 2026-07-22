import { motion } from "framer-motion";
import {
  Video,
  ShieldCheck,
  Clock3,
  Star,
} from "lucide-react";

const features = [
  {
    icon: <Video size={40} />,
    title: "Professional Editors",
    description:
      "Hire experienced editors for YouTube, Instagram Reels, Ads, Podcasts, and Cinematic videos.",
  },
  {
    icon: <ShieldCheck size={40} />,
    title: "Secure Hiring",
    description:
      "Verified clients and editors with a safe and transparent hiring process.",
  },
  {
    icon: <Clock3 size={40} />,
    title: "Fast Delivery",
    description:
      "Find editors quickly and complete projects before your deadline.",
  },
  {
    icon: <Star size={40} />,
    title: "Top Quality",
    description:
      "Work with talented editors and build long-term professional relationships.",
  },
];

function Features() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-amber-400 font-semibold uppercase tracking-widest">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Everything You Need
          </h2>

          <p className="text-zinc-400 mt-5 max-w-2xl mx-auto">
            EditorConnect makes hiring and working with professional
            video editors simple, secure, and efficient.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 hover:border-amber-400/40 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-400">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mt-8">
                {feature.title}
              </h3>

              <p className="text-zinc-400 mt-5 leading-7">
                {feature.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;