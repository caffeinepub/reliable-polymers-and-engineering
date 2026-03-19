import { motion } from "motion/react";

const materials = [
  {
    name: "PEEK",
    prop: "High temperature",
    color: "bg-amber-50 border-amber-200",
  },
  {
    name: "Nylon (PA)",
    prop: "Wear resistant",
    color: "bg-blue-50 border-blue-200",
  },
  {
    name: "POM (Delrin)",
    prop: "Low friction",
    color: "bg-green-50 border-green-200",
  },
  {
    name: "PTFE (Teflon)",
    prop: "Chemical resistant",
    color: "bg-purple-50 border-purple-200",
  },
  {
    name: "UHMW-PE",
    prop: "Impact resistant",
    color: "bg-cyan-50 border-cyan-200",
  },
  {
    name: "Polycarbonate (PC)",
    prop: "Optical clarity",
    color: "bg-sky-50 border-sky-200",
  },
  {
    name: "ABS",
    prop: "Tough & rigid",
    color: "bg-orange-50 border-orange-200",
  },
  { name: "PVC", prop: "Flame retardant", color: "bg-gray-50 border-gray-200" },
  { name: "HDPE", prop: "Food safe", color: "bg-lime-50 border-lime-200" },
  { name: "PP", prop: "Lightweight", color: "bg-teal-50 border-teal-200" },
  { name: "PET", prop: "Transparent", color: "bg-indigo-50 border-indigo-200" },
  {
    name: "Polyurethane (PU)",
    prop: "Flexible",
    color: "bg-pink-50 border-pink-200",
  },
  { name: "PVDF", prop: "UV stable", color: "bg-violet-50 border-violet-200" },
  {
    name: "FR4/G10",
    prop: "Electrical insulator",
    color: "bg-yellow-50 border-yellow-200",
  },
  {
    name: "Bakelite/Phenolic",
    prop: "Heat stable",
    color: "bg-red-50 border-red-200",
  },
  {
    name: "Acrylic (PMMA)",
    prop: "Crystal clear",
    color: "bg-emerald-50 border-emerald-200",
  },
];

export default function Materials() {
  return (
    <div className="py-20 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-orange font-semibold text-sm uppercase tracking-widest">
            Material Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Engineering Plastics We Machine
          </h2>
          <div className="w-16 h-1 bg-orange mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {materials.map((mat, i) => (
            <motion.div
              key={mat.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className={`${mat.color} border rounded-lg p-4 hover:shadow-md transition-shadow`}
            >
              <div className="font-bold text-navy text-sm mb-1">{mat.name}</div>
              <div className="text-muted-foreground text-xs">{mat.prop}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
