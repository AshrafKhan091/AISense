import { Sun, Heart, Bell, Plug } from "lucide-react";

const technologies = [
  {
    icon: Sun,
    color: "#f05a28",
    title: "Auto-Calibration Technology",
    description:
      "Adaptive sensor brightness optimization for maximum accuracy in varying conditions.",
  },
  {
    icon: Heart,
    color: "#f05a28",
    title: "Spring-Loaded ECG Electrodes",
    description:
      "Ergonomic curved design ensures consistent contact for reliable cardiac monitoring.",
  },
  {
    icon: Bell,
    color: "#f05a28",
    title: "Emergency Alert System",
    description:
      "Integrated buzzer and LED indicators for immediate on-device risk notifications.",
  },
  {
    icon: Plug,
    color: "#f05a28",
    title: "Modular Sensor Architecture",
    description:
      "Detachable plug-and-play sensors enable multi-vital monitoring and easy maintenance.",
  },
];

export default function PatentedTechnology() {
  return (
    <section id="patented-technology" className="py-24 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#f05a28]/10 border border-[#f05a28]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#f05a28] text-sm font-semibold">Patented Technology</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
            Innovations Built for
            <br />
            <span className="text-[#1a6fb5]">Livestock Intelligence</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Proprietary breakthroughs in sensor engineering and edge AI, purpose-built for the demands of modern herd management.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto mb-8">
          {technologies.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.title}
                className="flex gap-4 bg-card border border-card-border rounded-2xl p-5 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-11 h-11 bg-[#f05a28]/15 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={20} style={{ color: tech.color }} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1.5">{tech.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{tech.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-[#f05a28]/10 border border-[#f05a28]/25 rounded-2xl px-6 py-5 flex items-start gap-4">
            <div className="w-9 h-9 bg-[#f05a28]/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="#f05a28" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div>
              <div className="text-[#f05a28] font-bold text-xs uppercase tracking-widest mb-1">
                Patent Pending Technology
              </div>
              <div className="text-foreground/70 text-sm">
                Proprietary innovations designed for enterprise-grade livestock intelligence.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
