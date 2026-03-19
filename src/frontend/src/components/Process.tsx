import { CheckSquare, Factory, FileInput, Search, Truck } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    num: 1,
    icon: FileInput,
    title: "Submit Specifications",
    desc: "Upload drawings, DXF/STEP files or describe your requirements. Quantities, tolerances, and material needs.",
  },
  {
    num: 2,
    icon: Search,
    title: "DFM Analysis & Quote",
    desc: "Our engineers review your design for manufacturability and provide a detailed quote within 24 hours.",
  },
  {
    num: 3,
    icon: CheckSquare,
    title: "Confirm & Schedule",
    desc: "Approve the quote, confirm materials, and we schedule your job into production immediately.",
  },
  {
    num: 4,
    icon: Factory,
    title: "Production & QC",
    desc: "Precision machining with in-process and final quality control checks. Dimensional reports available.",
  },
  {
    num: 5,
    icon: Truck,
    title: "Global Delivery",
    desc: "Secure packaging and express worldwide shipping. Track your order every step of the way.",
  },
];

export default function Process() {
  return (
    <div className="py-20 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-orange font-semibold text-sm uppercase tracking-widest">
            Our Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-2">
            How We Work
          </h2>
          <div className="w-16 h-1 bg-orange mx-auto mt-4" />
        </motion.div>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative">
          <div className="absolute top-10 left-[10%] right-[10%] h-0.5 bg-border" />
          <div className="grid grid-cols-5 gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="relative z-10 w-20 h-20 rounded-full bg-navy flex flex-col items-center justify-center mb-5 border-4 border-background shadow-md">
                  <step.icon className="text-orange" size={24} />
                  <span className="text-orange text-xs font-bold mt-0.5">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-bold text-navy text-sm mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile steps */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 items-start"
            >
              <div className="w-12 h-12 rounded-full bg-navy flex-shrink-0 flex items-center justify-center">
                <step.icon className="text-orange" size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-orange text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {step.num}
                  </span>
                  <h3 className="font-bold text-navy text-sm">{step.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
