import { Activity, Cpu } from "lucide-react";

export default function Hero() {
  return (
    <section id="overview" className="relative pt-16 min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d3d6e] via-[#1a6fb5] to-[#2d8a3e] opacity-95" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#f05a28]/20 border border-[#f05a28]/40 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#f05a28] animate-pulse" />
              <span className="text-[#f9a87c] text-sm font-semibold tracking-wide uppercase">Next-Gen Herd Intelligence</span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
              Predictive Health
              <br />
              <span className="text-[#4ab240]">for Every Animal</span>
            </h1>

            <p className="text-lg text-blue-100/80 mb-8 max-w-lg leading-relaxed">
              Transforming manual livestock management through AI-powered, real-time health monitoring. Track vitals, location, and detect diseases before they spread — saving lives and maximizing herd productivity.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3">
                <div className="w-8 h-8 bg-[#4ab240] rounded-lg flex items-center justify-center">
                  <Activity size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Real-time Vitals</div>
                  <div className="text-blue-200/60 text-xs">Continuous Monitoring</div>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3">
                <div className="w-8 h-8 bg-[#f05a28] rounded-lg flex items-center justify-center">
                  <Cpu size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">AI Risk Models</div>
                  <div className="text-blue-200/60 text-xs">Predictive Analytics</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-[#f05a28] hover:bg-[#d44e22] text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Request Demo
              </button>
              <button
                onClick={() => document.getElementById("iot-stack")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl transition-all"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-white/60 text-xs font-medium uppercase tracking-wider">Animal ID</div>
                    <div className="text-white font-bold text-lg">AS-CX-4829</div>
                  </div>
                  <div className="flex items-center gap-2 bg-[#4ab240]/20 border border-[#4ab240]/40 rounded-full px-3 py-1">
                    <span className="w-2 h-2 bg-[#4ab240] rounded-full animate-pulse" />
                    <span className="text-[#4ab240] text-xs font-semibold">Active Monitoring</span>
                  </div>
                </div>

                <div className="text-center mb-6">
                  <div className="text-white/60 text-sm mb-1">Current Status</div>
                  <div className="text-4xl font-black text-[#4ab240]">Optimal Health</div>
                  <div className="text-white/50 text-xs mt-1">Risk Level: 4%</div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  {[
                    { label: "Heart Rate", value: "68 bpm", color: "#f05a28" },
                    { label: "Temperature", value: "38.5°C", color: "#4ab240" },
                    { label: "SpO₂", value: "98%", color: "#1a6fb5" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/10 rounded-xl p-3 text-center">
                      <div className="font-bold text-white text-sm">{stat.value}</div>
                      <div className="text-white/50 text-xs mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-white/5 rounded-xl p-3">
                  <div className="text-white/60 text-xs mb-2">24h Risk Score Trend</div>
                  <svg viewBox="0 0 300 80" className="w-full h-16">
                    <defs>
                      <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4ab240" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#4ab240" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,60 L50,55 L100,40 L150,25 L200,30 L250,20 L300,15"
                      fill="none"
                      stroke="#4ab240"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M0,60 L50,55 L100,40 L150,25 L200,30 L250,20 L300,15 L300,80 L0,80 Z"
                      fill="url(#lineGrad)"
                    />
                  </svg>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#4ab240]/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-28 h-28 bg-[#f05a28]/15 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
