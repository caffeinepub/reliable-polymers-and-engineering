import {
  Building2,
  Car,
  Coffee,
  Cpu,
  FlaskConical,
  Plane,
  Stethoscope,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const industries = [
  { icon: Car, label: "Automotive & Mobility", type: "icon" },
  { icon: Stethoscope, label: "Medical Devices", type: "navy" },
  { icon: Plane, label: "Aerospace & Defense", type: "icon" },
  { icon: Cpu, label: "Electronics & Semiconductor", type: "navy" },
  { icon: Coffee, label: "Food & Beverage", type: "icon" },
  { icon: FlaskConical, label: "Chemical & Petrochemical", type: "navy" },
  { icon: Building2, label: "Construction", type: "icon" },
  { icon: Zap, label: "Renewable Energy", type: "navy" },
];

export default function Industries() {
  return (
    <div id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-orange font-semibold text-sm uppercase tracking-widest">
            Market Reach
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-2">
            Industries We Serve
          </h2>
          <div className="w-16 h-1 bg-orange mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className={`rounded-xl p-6 flex flex-col items-center justify-center text-center min-h-[140px] cursor-default transition-transform hover:-translate-y-1 ${
                ind.type === "navy"
                  ? "bg-navy text-white"
                  : "bg-card border border-border shadow-sm"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                  ind.type === "navy" ? "bg-orange/20" : "bg-orange/10"
                }`}
              >
                <ind.icon
                  size={24}
                  className={
                    ind.type === "navy" ? "text-orange" : "text-orange"
                  }
                />
              </div>
              <span
                className={`font-semibold text-sm leading-tight ${
                  ind.type === "navy" ? "text-white" : "text-navy"
                }`}
              >
                {ind.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
