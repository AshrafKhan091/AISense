import { TrendingUp, Activity, Bell, AlertTriangle } from "lucide-react";

const alerts = [
  {
    animal: "AS-7291",
    type: "Temperature spike",
    time: "2 min ago",
    level: "warning",
  },
  {
    animal: "AS-4103",
    type: "Gait anomaly detected",
    time: "18 min ago",
    level: "info",
  },
  {
    animal: "AS-8847",
    type: "Geofence breach",
    time: "1 hr ago",
    level: "critical",
  },
];

export default function HealthIntelligence() {
  const riskPath =
    "M0,70 L40,65 L80,50 L120,35 L160,45 L200,28 L240,20 L280,15 L320,18 L360,12";
  const heartPath =
    "M0,50 L40,48 L80,52 L120,46 L160,49 L200,44 L240,47 L280,43 L320,46 L360,41";

  return (
    <section id="analytics" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#4ab240]/10 border border-[#4ab240]/20 rounded-full px-4 py-1.5 mb-6">
              <TrendingUp size={14} className="text-[#4ab240]" />
              <span className="text-[#4ab240] text-sm font-semibold">
                Actionable Health Intelligence
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-6 leading-tight">
              Your Herd's
              <br />
              <span className="text-[#1a6fb5]">Digital Health Hub</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              The AISense dashboard transforms vitals telemetry into a
              comprehensive health profile for every individual animal in your
              herd. Make data-driven decisions instantly.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: TrendingUp,
                  color: "#f05a28",
                  label: "Risk Score Evolution Graph",
                  desc: "7-day predictive risk timeline per animal",
                },
                {
                  icon: Activity,
                  color: "#1a6fb5",
                  label: "Real-time Vitals Display",
                  desc: "Live biometric data streaming from wearables",
                },
                {
                  icon: Bell,
                  color: "#4ab240",
                  label: "Automated Alert History",
                  desc: "Full audit trail of health events and responses",
                },
              ].map(({ icon: Icon, color, label, desc }) => (
                <div key={label} className="flex gap-4 items-start">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${color}15` }}
                  >
                    <Icon size={16} style={{ color }} />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">
                      {label}
                    </div>
                    <div className="text-muted-foreground text-xs mt-0.5">
                      {desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-card border border-card-border rounded-2xl p-6 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs text-muted-foreground font-medium">
                    Animal ID
                  </div>
                  <div className="font-bold text-foreground">AS-CX-4829</div>
                </div>
                <div className="flex items-center gap-2 bg-[#4ab240]/10 border border-[#4ab240]/30 rounded-full px-3 py-1">
                  <span className="w-2 h-2 bg-[#4ab240] rounded-full animate-pulse" />
                  <span className="text-[#4ab240] text-xs font-semibold">
                    Active Monitoring
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    24h Vital Trends & Risk Analysis
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Risk: 4%
                  </span>
                </div>
                <svg viewBox="0 0 360 90" className="w-full h-20">
                  <defs>
                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f05a28" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#f05a28" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="heartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="#1a6fb5"
                        stopOpacity="0.15"
                      />
                      <stop offset="100%" stopColor="#1a6fb5" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d={heartPath}
                    fill="none"
                    stroke="#1a6fb5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  <path
                    d={`${heartPath} L360,90 L0,90 Z`}
                    fill="url(#heartGrad)"
                  />
                  <path
                    d={riskPath}
                    fill="none"
                    stroke="#f05a28"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d={`${riskPath} L360,90 L0,90 Z`}
                    fill="url(#riskGrad)"
                  />
                  {[0, 72, 144, 216, 288, 360].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="75"
                      x2={x}
                      y2="80"
                      stroke="#e5e7eb"
                      strokeWidth="1"
                    />
                  ))}
                </svg>
                <div className="flex items-center gap-4 mt-1">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-[#f05a28] rounded" />
                    <span className="text-xs text-muted-foreground">
                      Risk Score (%)
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-0.5 bg-[#1a6fb5] rounded" />
                    <span className="text-xs text-muted-foreground">
                      Heart Rate (BPM)
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: "HR", value: "68 bpm", color: "#f05a28" },
                  { label: "SpO₂", value: "98%", color: "#1a6fb5" },
                  { label: "Temp", value: "38.5°C", color: "#4ab240" },
                  { label: "Steps", value: "2.4k", color: "#f05a28" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-muted rounded-xl p-2 text-center"
                  >
                    <div
                      className="font-bold text-sm"
                      style={{ color: s.color }}
                    >
                      {s.value}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-card-border rounded-2xl p-5 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-foreground text-sm flex items-center gap-2">
                  <Bell size={14} className="text-[#f05a28]" />
                  Recent Alerts
                </h4>
                <span className="text-xs text-muted-foreground">Last 24h</span>
              </div>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div
                    key={alert.animal}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{
                          backgroundColor:
                            alert.level === "critical"
                              ? "#f05a28"
                              : alert.level === "warning"
                                ? "#f59e0b"
                                : "#1a6fb5",
                        }}
                      />
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {alert.animal}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {alert.type}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {alert.level === "critical" && (
                        <AlertTriangle size={12} className="text-[#f05a28]" />
                      )}
                      <span className="text-xs text-muted-foreground whitespace-nowrap">
                        {alert.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
