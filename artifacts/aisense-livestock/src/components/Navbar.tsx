import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    "Overview",
    "Intelligence",
    "Sports Animal",
    "AI Systems Platform",
    "Analytics",
    "Patented Technology",
    "Contact",
  ];

  const toId = (label: string) => label.toLowerCase().replace(/\s+/g, "-");

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/AISense_Logo_no_bg.png"
              alt="AISense Technology"
              className="h-12 w-auto"
            />
          </div>

          <div className="hidden md:flex items-center gap-4">
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(toId(item))}
                className="text-xs font-medium text-foreground/70 hover:text-[#1a6fb5] transition-colors whitespace-nowrap"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="hidden md:block flex-shrink-0">
            <button
              onClick={() => scrollTo("contact")}
              className="bg-[#f05a28] hover:bg-[#d44e22] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors shadow-sm whitespace-nowrap"
            >
              Request Demo
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-md text-foreground/70"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(toId(item))}
              className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium text-foreground/70 hover:bg-muted hover:text-[#1a6fb5] transition-colors"
            >
              {item}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            className="w-full mt-2 bg-[#f05a28] hover:bg-[#d44e22] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            Request Demo
          </button>
        </div>
      )}
    </nav>
  );
}
