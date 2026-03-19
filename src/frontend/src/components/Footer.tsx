import { Mail, MapPin, Phone } from "lucide-react";

const services = [
  "CNC Machining",
  "Laser Cutting",
  "Injection Molding",
  "3D Printing",
  "Cut-to-Size",
  "UV Printing",
];

const materials = [
  "PEEK",
  "Nylon (PA)",
  "POM / Acetal",
  "PTFE",
  "UHMW-PE",
  "Polycarbonate",
];

const company = [
  "About Us",
  "Our Process",
  "Quality Control",
  "Certifications",
  "Careers",
  "News",
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="bg-navy-dark"
      style={{ background: "oklch(0.20 0.062 240)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-orange rounded flex items-center justify-center flex-shrink-0">
                <span className="text-white font-black text-sm">RPE</span>
              </div>
              <div>
                <div className="text-white font-bold">Reliable Polymers</div>
                <div className="text-white/60 text-xs">&amp; Engineering</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Your trusted partner for precision plastic solutions. Custom CNC
              machined parts, engineering plastics supply, and advanced
              manufacturing services worldwide.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-white/70">
                <Mail size={14} className="text-orange flex-shrink-0" />
                info@reliablepolymers.com
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <Phone size={14} className="text-orange flex-shrink-0" />
                +1 (800) RPE-PLST
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <MapPin size={14} className="text-orange flex-shrink-0" />
                Global Shipping • 20+ Countries
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/60 hover:text-orange text-sm transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Materials */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Materials
            </h3>
            <ul className="space-y-2">
              {materials.map((m) => (
                <li key={m}>
                  <a
                    href="#materials"
                    className="text-white/60 hover:text-orange text-sm transition-colors"
                  >
                    {m}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              {company.map((c) => (
                <li key={c}>
                  <a
                    href="#about"
                    className="text-white/60 hover:text-orange text-sm transition-colors"
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            © {year} Reliable Polymers &amp; Engineering. All rights reserved.
          </p>
          <p className="text-white/40 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
