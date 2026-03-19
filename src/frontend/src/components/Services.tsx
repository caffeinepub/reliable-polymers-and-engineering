import {
  Cpu,
  Layers,
  Link2,
  Package,
  Printer,
  Ruler,
  Scissors,
  Sparkles,
  Wind,
} from "lucide-react";
import { motion } from "motion/react";

const services = [
  {
    icon: Cpu,
    title: "CNC Machining",
    desc: "Precision CNC turned and milled parts with \u00b10.03mm tolerance. Complex geometries, tight specs.",
  },
  {
    icon: Scissors,
    title: "Laser Cutting",
    desc: "High-precision laser cutting with \u00b10.1mm accuracy. Ideal for flat profiles, panels, and gaskets.",
  },
  {
    icon: Package,
    title: "Injection Molding",
    desc: "From prototype to mass production. Low to high volume runs with consistent quality.",
  },
  {
    icon: Layers,
    title: "3D Printing",
    desc: "Rapid prototyping with FDM, SLA, and SLS technologies for complex plastic components.",
  },
  {
    icon: Wind,
    title: "Plastic Bending & Forming",
    desc: "Thermoforming and cold bending of engineering plastics into custom shapes and profiles.",
  },
  {
    icon: Link2,
    title: "Welding & Bonding",
    desc: "Hot gas, extrusion, and ultrasonic welding plus adhesive bonding for leak-proof assemblies.",
  },
  {
    icon: Ruler,
    title: "Cut-to-Size",
    desc: "Same-day available. Sheets, rods, and tubes cut to exact dimensions from stock.",
  },
  {
    icon: Printer,
    title: "UV Printing & Coating",
    desc: "Full-color UV printing directly on plastic parts. Protective coatings and surface treatments.",
  },
  {
    icon: Sparkles,
    title: "Polishing & Finishing",
    desc: "Optical clarity polishing, bead blasting, anodizing alternatives, and surface finishing.",
  },
];

export default function Services() {
  return (
    <div className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-orange font-semibold text-sm uppercase tracking-widest">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-2">
            Our Manufacturing Services
          </h2>
          <div className="w-16 h-1 bg-orange mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={svc.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md hover:border-orange/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-orange/10 flex items-center justify-center mb-4 group-hover:bg-orange/20 transition-colors">
                <svc.icon className="text-orange" size={22} />
              </div>
              <h3 className="font-bold text-navy text-base mb-2">
                {svc.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
