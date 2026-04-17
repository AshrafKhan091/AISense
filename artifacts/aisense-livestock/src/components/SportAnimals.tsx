import { CheckCircle, Wifi, Zap, Radio, Cloud } from "lucide-react";

const camelBullets = [
  "Heart rate & temperature",
  "Race performance scoring",
  "Hydration monitoring",
  "Gait & stride analysis",
  "Post-race recovery insights",
  "Trainer mobile alerts",
];

const horseBullets = [
  "Vital sign monitoring",
  "Training load tracking",
  "Vet reporting dashboard",
  "Lameness & gait detection",
  "Injury risk prediction",
  "Competition day readiness",
];

const stats = [
  { icon: Wifi, label: "Real-time", sub: "Biometric data streaming" },
  { icon: Zap, label: "AI-powered", sub: "Anomaly detection & alerts" },
  { icon: Radio, label: "Track-ready", sub: "Ruggedised wearable sensors" },
  { icon: Cloud, label: "Cloud & app", sub: "Trainer & vet dashboards" },
];

export default function SportAnimals() {
  return (
    <section id="sports-animal" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-[#1a6fb5]/10 border border-[#1a6fb5]/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-[#1a6fb5] text-sm font-semibold tracking-wide uppercase">
              Sport Animals
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4 leading-tight">
            Performance Monitoring for
            <br />
            <span className="text-[#f05a28]">Elite Sport Animals</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            AI Sense Technologies brings precision health and performance
            intelligence to the world of competitive animal sport — from desert
            race tracks to equestrian arenas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* CamelX Card */}
          <div className="bg-card border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="relative h-52 overflow-hidden">
              <img
                src="/Camel.png"
                alt="Racing camels on track"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="w-2 h-2 bg-[#4ab240] rounded-full animate-pulse" />
                <span className="text-white text-xs font-semibold">LIVE</span>
              </div>
            </div>
            <div className="p-6">
              <div className="inline-flex items-center bg-[#f05a28]/10 border border-[#f05a28]/20 rounded-full px-3 py-1 mb-3">
                <span className="text-[#f05a28] text-xs font-bold tracking-wide">
                  CamelX
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Camel health & race performance
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                CamelX delivers real-time biometric monitoring for racing camels
                — tracking vitals, gait, hydration and recovery to give trainers
                a competitive edge on race day.
              </p>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-5">
                {camelBullets.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle
                      size={13}
                      className="text-[#f05a28] flex-shrink-0"
                    />
                    <span className="text-sm text-foreground/75">{item}</span>
                  </div>
                ))}
              </div>
              <button className="text-sm font-semibold text-[#1a6fb5] hover:text-[#1460a0] border border-[#1a6fb5]/30 hover:border-[#1a6fb5] rounded-lg px-4 py-2 transition-all">
                Learn about CamelX →
              </button>
            </div>
          </div>

          {/* HorseX Card */}
          <div className="bg-card border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="relative h-52 overflow-hidden">
              <img
                src="/Horse.png"
                alt="Horse race competition"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="w-2 h-2 bg-[#4ab240] rounded-full animate-pulse" />
                <span className="text-white text-xs font-semibold">LIVE</span>
              </div>
            </div>
            <div className="p-6">
              <div className="inline-flex items-center bg-[#1a6fb5]/10 border border-[#1a6fb5]/20 rounded-full px-3 py-1 mb-3">
                <span className="text-[#1a6fb5] text-xs font-bold tracking-wide">
                  HorseX
                </span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                Horse health & equestrian performance
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                Continuous health surveillance and performance analytics for
                sport horses — helping trainers and vets detect early stress
                signals and optimise peak performance.
              </p>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-5">
                {horseBullets.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle
                      size={13}
                      className="text-[#1a6fb5] flex-shrink-0"
                    />
                    <span className="text-sm text-foreground/75">{item}</span>
                  </div>
                ))}
              </div>
              <button className="text-sm font-semibold text-[#1a6fb5] hover:text-[#1460a0] border border-[#1a6fb5]/30 hover:border-[#1a6fb5] rounded-lg px-4 py-2 transition-all">
                Learn about HorseX →
              </button>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center p-5 bg-muted/50 rounded-2xl border border-border"
            >
              <div className="w-10 h-10 bg-[#1a6fb5]/10 rounded-xl flex items-center justify-center mb-3">
                <Icon size={18} className="text-[#1a6fb5]" />
              </div>
              <div className="font-bold text-foreground text-sm mb-0.5">
                {label}
              </div>
              <div className="text-xs text-muted-foreground leading-snug">
                {sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
