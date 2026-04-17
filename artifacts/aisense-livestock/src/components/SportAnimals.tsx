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

function CamelIllustration() {
  return (
    <svg viewBox="0 0 440 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="440" height="220" fill="#c8a96e" rx="0" />
      <ellipse cx="220" cy="200" rx="180" ry="18" fill="#b8955a" opacity="0.4" />
      {/* Body */}
      <ellipse cx="210" cy="155" rx="90" ry="52" fill="#d4b07a" />
      {/* Hump */}
      <ellipse cx="185" cy="115" rx="38" ry="30" fill="#c89a60" />
      <ellipse cx="240" cy="108" rx="32" ry="25" fill="#c89a60" />
      {/* Neck */}
      <path d="M280,145 Q310,120 305,90" stroke="#d4b07a" strokeWidth="28" fill="none" strokeLinecap="round" />
      {/* Head */}
      <ellipse cx="308" cy="78" rx="28" ry="22" fill="#d4b07a" />
      {/* Snout */}
      <ellipse cx="328" cy="85" rx="14" ry="10" fill="#c89a60" />
      {/* Eye */}
      <circle cx="315" cy="72" r="4" fill="#5a3a1a" />
      <circle cx="316" cy="71" r="1.5" fill="white" />
      {/* Ear */}
      <ellipse cx="300" cy="60" rx="7" ry="11" fill="#c89a60" transform="rotate(-15 300 60)" />
      {/* Legs */}
      <rect x="148" y="192" width="18" height="28" rx="8" fill="#c08040" />
      <rect x="180" y="196" width="18" height="24" rx="8" fill="#c08040" />
      <rect x="230" y="196" width="18" height="24" rx="8" fill="#c08040" />
      <rect x="262" y="192" width="18" height="28" rx="8" fill="#c08040" />
      {/* Tail */}
      <path d="M125,155 Q105,150 108,168" stroke="#c08040" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Sensor device on back */}
      <rect x="195" y="108" width="34" height="20" rx="5" fill="#1a6fb5" opacity="0.9" />
      <circle cx="202" cy="118" r="3" fill="#f05a28" className="animate-pulse" />
      <rect x="208" y="114" width="16" height="2" rx="1" fill="white" opacity="0.7" />
      <rect x="208" y="118" width="12" height="2" rx="1" fill="white" opacity="0.5" />
      <rect x="208" y="122" width="14" height="2" rx="1" fill="white" opacity="0.6" />
      {/* Signal waves */}
      <path d="M212,100 Q216,96 220,100" stroke="#4ab240" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M208,97 Q216,91 224,97" stroke="#4ab240" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M204,94 Q216,86 228,94" stroke="#4ab240" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function HorseIllustration() {
  return (
    <svg viewBox="0 0 440 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="440" height="220" fill="#2d6a7f" rx="0" />
      <ellipse cx="220" cy="200" rx="175" ry="16" fill="#1f5060" opacity="0.4" />
      {/* Body */}
      <ellipse cx="205" cy="150" rx="95" ry="50" fill="#4a9ab5" />
      {/* Neck */}
      <path d="M270,130 Q295,100 288,72" stroke="#4a9ab5" strokeWidth="34" fill="none" strokeLinecap="round" />
      {/* Head */}
      <ellipse cx="290" cy="62" rx="30" ry="22" fill="#4a9ab5" />
      {/* Snout / muzzle */}
      <ellipse cx="312" cy="72" rx="16" ry="12" fill="#3a88a0" />
      {/* Nostril */}
      <ellipse cx="317" cy="76" rx="4" ry="2.5" fill="#2d6a7f" />
      {/* Eye */}
      <circle cx="296" cy="56" r="5" fill="#1a3a50" />
      <circle cx="297" cy="55" r="2" fill="white" />
      {/* Ear */}
      <ellipse cx="278" cy="46" rx="6" ry="12" fill="#3a88a0" transform="rotate(-20 278 46)" />
      {/* Mane */}
      <path d="M278,55 Q268,75 265,100" stroke="#2d6a7f" strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M285,52 Q275,72 272,97" stroke="#1f5060" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.6" />
      {/* Legs */}
      <rect x="140" y="188" width="20" height="30" rx="8" fill="#3a88a0" />
      <rect x="172" y="192" width="20" height="26" rx="8" fill="#3a88a0" />
      <rect x="225" y="192" width="20" height="26" rx="8" fill="#3a88a0" />
      <rect x="257" y="188" width="20" height="30" rx="8" fill="#3a88a0" />
      {/* Hooves */}
      <ellipse cx="150" cy="218" rx="12" ry="4" fill="#1f5060" />
      <ellipse cx="182" cy="218" rx="12" ry="4" fill="#1f5060" />
      <ellipse cx="235" cy="218" rx="12" ry="4" fill="#1f5060" />
      <ellipse cx="267" cy="218" rx="12" ry="4" fill="#1f5060" />
      {/* Tail */}
      <path d="M115,148 Q90,155 95,175 Q98,188 108,182" stroke="#3a88a0" strokeWidth="10" fill="none" strokeLinecap="round" />
      {/* Sensor device */}
      <rect x="185" y="118" width="36" height="22" rx="5" fill="#1a6fb5" opacity="0.9" />
      <circle cx="193" cy="129" r="3.5" fill="#f05a28" className="animate-pulse" />
      <rect x="201" y="124" width="15" height="2" rx="1" fill="white" opacity="0.7" />
      <rect x="201" y="128" width="11" height="2" rx="1" fill="white" opacity="0.5" />
      <rect x="201" y="132" width="13" height="2" rx="1" fill="white" opacity="0.6" />
      {/* Signal waves */}
      <path d="M203,110 Q207,106 211,110" stroke="#4ab240" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M199,107 Q207,101 215,107" stroke="#4ab240" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M195,104 Q207,96 219,104" stroke="#4ab240" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

export default function SportAnimals() {
  return (
    <section id="sports-animal" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-[#1a6fb5]/10 border border-[#1a6fb5]/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-[#1a6fb5] text-sm font-semibold tracking-wide uppercase">Sport Animals</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4 leading-tight">
            Performance monitoring for
            <br />
            <span className="text-[#f05a28]">elite sport animals</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            AI Sense Technologies brings precision health and performance intelligence to the world of competitive animal sport — from desert race tracks to equestrian arenas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* CamelX Card */}
          <div className="bg-card border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="relative h-52 overflow-hidden">
              <CamelIllustration />
              <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="w-2 h-2 bg-[#4ab240] rounded-full animate-pulse" />
                <span className="text-white text-xs font-semibold">LIVE</span>
              </div>
            </div>
            <div className="p-6">
              <div className="inline-flex items-center bg-[#f05a28]/10 border border-[#f05a28]/20 rounded-full px-3 py-1 mb-3">
                <span className="text-[#f05a28] text-xs font-bold tracking-wide">CamelX</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Camel health & race performance</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                CamelX delivers real-time biometric monitoring for racing camels — tracking vitals, gait, hydration and recovery to give trainers a competitive edge on race day.
              </p>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-5">
                {camelBullets.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle size={13} className="text-[#f05a28] flex-shrink-0" />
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
              <HorseIllustration />
              <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1">
                <span className="w-2 h-2 bg-[#4ab240] rounded-full animate-pulse" />
                <span className="text-white text-xs font-semibold">LIVE</span>
              </div>
            </div>
            <div className="p-6">
              <div className="inline-flex items-center bg-[#1a6fb5]/10 border border-[#1a6fb5]/20 rounded-full px-3 py-1 mb-3">
                <span className="text-[#1a6fb5] text-xs font-bold tracking-wide">HorseX</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Horse health & equestrian performance</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                Continuous health surveillance and performance analytics for sport horses — helping trainers and vets detect early stress signals and optimise peak performance.
              </p>
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-5">
                {horseBullets.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle size={13} className="text-[#1a6fb5] flex-shrink-0" />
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
            <div key={label} className="flex flex-col items-center text-center p-5 bg-muted/50 rounded-2xl border border-border">
              <div className="w-10 h-10 bg-[#1a6fb5]/10 rounded-xl flex items-center justify-center mb-3">
                <Icon size={18} className="text-[#1a6fb5]" />
              </div>
              <div className="font-bold text-foreground text-sm mb-0.5">{label}</div>
              <div className="text-xs text-muted-foreground leading-snug">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
