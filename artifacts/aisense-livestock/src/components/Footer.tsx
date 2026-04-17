import { Linkedin, Twitter, Github } from "lucide-react";

const footerLinks = {
  Product: [
    "Overview",
    "Intelligence",
    "AI Systems Platform",
    "Analytics",
    "Pricing",
  ],
  Company: ["About Us", "Careers", "Press", "Partners", "Blog"],
  Resources: [
    "Documentation",
    "API Reference",
    "Case Studies",
    "Whitepaper",
    "Support",
  ],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
};

export default function Footer() {
  return (
    <footer className="bg-[#081525] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/AISense_Logo.jpeg"
                alt="AISense Technology"
                className="h-10 w-auto"
              />
            </div>
            <p className="text-blue-100/55 text-sm leading-relaxed mb-6 max-w-xs">
              AISense Technology delivers next-generation livestock health
              monitoring powered by AI and Medical Grade Wearable Sensors,
              helping farmers protect and optimize their herds.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-[#1a6fb5] rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-[#1a6fb5] rounded-lg flex items-center justify-center transition-colors"
              >
                <Twitter size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-white/10 hover:bg-[#1a6fb5] rounded-lg flex items-center justify-center transition-colors"
              >
                <Github size={16} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold text-sm mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-blue-100/50 hover:text-white text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-blue-100/40 text-sm">
            © 2025 AISense Technology. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#4ab240] rounded-full animate-pulse" />
            <span className="text-blue-100/40 text-sm">
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
