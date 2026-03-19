import { motion } from "motion/react";

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "500+", label: "Companies Served" },
  { value: "50+", label: "Materials Available" },
  { value: "20+", label: "Countries Shipped" },
];

export default function StatsBar() {
  return (
    <div className="bg-navy py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-black text-orange mb-1">
                {stat.value}
              </div>
              <div className="text-white/70 text-sm font-medium uppercase tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
