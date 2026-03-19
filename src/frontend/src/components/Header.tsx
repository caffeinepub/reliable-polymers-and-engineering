import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Materials", href: "#materials" },
  { label: "Industries", href: "#industries" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = [
        "home",
        "services",
        "materials",
        "industries",
        "contact",
      ];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContact = () => {
    setMobileOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 bg-white ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-3 group"
            data-ocid="nav.link"
          >
            <div className="w-10 h-10 bg-navy rounded flex items-center justify-center flex-shrink-0">
              <span className="text-white font-black text-sm tracking-tight">
                RPE
              </span>
            </div>
            <div className="hidden sm:block">
              <div className="text-navy font-bold text-base leading-tight">
                Reliable Polymers
              </div>
              <div className="text-muted-foreground text-xs leading-tight">
                &amp; Engineering
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                  activeSection === link.href.replace("#", "")
                    ? "text-orange"
                    : "text-foreground hover:text-navy"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <a href="#contact" className="hidden lg:block">
              <Button
                data-ocid="nav.primary_button"
                className="bg-orange hover:bg-orange-dark text-white font-semibold px-5 py-2 rounded-full text-sm transition-colors"
              >
                REQUEST A QUOTE
              </Button>
            </a>
            <button
              type="button"
              className="lg:hidden p-2 rounded text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-ocid="nav.toggle"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border px-4 py-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid="nav.link"
              className="block px-3 py-2 text-sm font-medium text-foreground hover:text-orange"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3">
            <Button
              type="button"
              data-ocid="nav.primary_button"
              onClick={scrollToContact}
              className="w-full bg-orange hover:bg-orange-dark text-white font-semibold rounded-full"
            >
              REQUEST A QUOTE
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
