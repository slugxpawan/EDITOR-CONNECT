import { motion } from "framer-motion";

const stats = [
  {
    number: "500+",
    label: "Professional Editors",
  },
  {
    number: "1200+",
    label: "Projects Completed",
  },
  {
    number: "99%",
    label: "Client Satisfaction",
  },
  {
    number: "24/7",
    label: "Support",
  },
];

function Stats() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.05,
              }}
              className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-10 text-center"
            >
              <h2 className="text-5xl font-bold text-amber-400">
                {item.number}
              </h2>

              <p className="text-zinc-400 mt-4">
                {item.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

export default Stats;