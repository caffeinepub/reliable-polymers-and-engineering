import { ArrowRight, FileText } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <div
      className="relative min-h-screen flex items-center"
      style={{
        background:
          "linear-gradient(135deg, #0A2340 0%, #0B2A4A 40%, #1a3a5c 70%, #0f2d4e 100%)",
      }}
    >
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      {/* Orange accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-orange" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-orange/20 text-orange border border-orange/30 text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-6">
              Precision Engineering Since 2009
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase leading-tight tracking-tight mb-6"
          >
            PRECISION PLASTIC
            <span className="block text-orange">MACHINING &amp;</span>
            ENGINEERING SOLUTIONS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-white/80 text-lg sm:text-xl mb-10 max-w-2xl leading-relaxed"
          >
            Custom CNC Machined Parts &nbsp;|&nbsp; 50+ Engineering Plastics
            &nbsp;|&nbsp; No Minimum Order &nbsp;|&nbsp; 24h Quote Response
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#services"
              data-ocid="hero.primary_button"
              className="inline-flex items-center gap-2 bg-orange hover:bg-orange-dark text-white font-bold uppercase tracking-wider text-sm px-8 py-3.5 rounded-full transition-colors"
            >
              EXPLORE SERVICES <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              data-ocid="hero.secondary_button"
              className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-navy font-bold uppercase tracking-wider text-sm px-8 py-3.5 rounded-full transition-colors"
            >
              GET A QUOTE <FileText size={16} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          role="presentation"
        >
          <path
            d="M0 60L1440 60L1440 20C1080 60 720 0 360 40L0 20L0 60Z"
            fill="oklch(0.97 0.005 240)"
          />
        </svg>
      </div>
    </div>
  );
}
