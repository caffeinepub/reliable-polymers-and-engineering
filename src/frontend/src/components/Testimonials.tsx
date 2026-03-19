import { Star } from "lucide-react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Michael Chen",
    role: "Procurement Manager",
    company: "Precision Dynamics Corp",
    quote:
      "RPE has been our go-to supplier for PEEK bushings and bearing components for 5 years. Their ±0.03mm tolerances are consistently achieved and the lead times are the best we've found anywhere in the industry.",
    stars: 5,
  },
  {
    name: "Sarah Hoffmann",
    role: "Senior Engineer",
    company: "MedTech Solutions GmbH",
    quote:
      "We needed FDA-grade UHMW-PE components for a new surgical device. RPE provided full material traceability documentation, DFM feedback that improved our design, and delivered 200 pieces in under 2 weeks. Exceptional.",
    stars: 5,
  },
  {
    name: "David Okonkwo",
    role: "Operations Director",
    company: "Orbital Aerospace Systems",
    quote:
      "The quality of their PTFE and PEEK machined parts for our fluid handling systems is outstanding. RPE's engineers understood our aerospace requirements immediately. On-time delivery to our facility in Texas every single order.",
    stars: 5,
  },
];

const starKeys = ["s1", "s2", "s3", "s4", "s5"];

export default function Testimonials() {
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
            Client Voices
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mt-2">
            What Our Clients Say
          </h2>
          <div className="w-16 h-1 bg-orange mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              data-ocid={`testimonials.item.${i + 1}`}
              className="bg-card border border-border rounded-xl p-6 shadow-sm flex flex-col"
            >
              <div className="flex gap-0.5 mb-4">
                {starKeys.slice(0, t.stars).map((k) => (
                  <Star key={k} size={15} className="text-orange fill-orange" />
                ))}
              </div>
              <blockquote className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="border-t border-border pt-4">
                <div className="font-bold text-navy text-sm">{t.name}</div>
                <div className="text-muted-foreground text-xs">{t.role}</div>
                <div className="text-orange text-xs font-medium">
                  {t.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
