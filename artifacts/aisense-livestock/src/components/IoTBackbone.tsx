import { Wifi, Cloud, Database, Zap, Shield, Server } from "lucide-react";

const layers = [
  {
    icon: Wifi,
    color: "#f05a28",
    label: "Edge Processing",
    sublabel: "ESP32-S3",
    description: "On-device data filtering and signal validation ensures only high-quality telemetry reaches the cloud.",
  },
  {
    icon: Shield,
    color: "#1a6fb5",
    label: "Azure IoT Integration",
    sublabel: "MQTT / TLS",
    description: "Secure MQTT over TLS connection with Azure IoT Hub for enterprise-grade device authentication.",
  },
  {
    icon: Database,
    color: "#4ab240",
    label: "Structured Storage",
    sublabel: "PostgreSQL",
    description: "Long-term longitudinal analysis powered by PostgreSQL for deep historical health insights.",
  },
];

const architectureNodes = [
  { label: "WEARABLE\n(PPG)", color: "#f05a28" },
  { label: "MLBRAIN (AI)", color: "#1a6fb5" },
  { label: "GNOMIX (IoT)", color: "#4ab240" },
];

export default function IoTBackbone() {
  return (
    <section id="ai-systems-platform" className="py-24 bg-[#0d1f35] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1a6fb5]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#4ab240]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#1a6fb5]/20 border border-[#1a6fb5]/40 rounded-full px-4 py-1.5 mb-6">
              <Server size={14} className="text-[#4ab9f7]" />
              <span className="text-[#4ab9f7] text-sm font-semibold">AI Systems Platform</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight">
              Enterprise-Grade
              <br />
              <span className="text-[#4ab240]">AI Systems Platform</span>
            </h2>
            <p className="text-blue-100/70 text-lg mb-10 leading-relaxed">
              A robust three-tier architecture that processes, secures, and stores every health data point — from the field to your dashboard.
            </p>

            <div className="space-y-6">
              {layers.map((layer) => {
                const Icon = layer.icon;
                return (
                  <div key={layer.label} className="flex gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: `${layer.color}25`, border: `1px solid ${layer.color}40` }}
                    >
                      <Icon size={18} style={{ color: layer.color }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white">{layer.label}</span>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-mono"
                          style={{ backgroundColor: `${layer.color}20`, color: layer.color }}
                        >
                          {layer.sublabel}
                        </span>
                      </div>
                      <p className="text-blue-100/60 text-sm leading-relaxed">{layer.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center">
            <div className="bg-[#0a1628] border border-[#1a6fb5]/30 rounded-2xl p-8 w-full max-w-sm">
              <div className="flex justify-between mb-6">
                {architectureNodes.map((node) => (
                  <div key={node.label} className="text-center">
                    <div
                      className="text-xs font-bold px-3 py-1.5 rounded-lg font-mono mb-1 whitespace-pre-line text-center leading-tight"
                      style={{ backgroundColor: `${node.color}25`, color: node.color, border: `1px solid ${node.color}40` }}
                    >
                      {node.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center mb-4">
                <div className="flex flex-col gap-1">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="flex gap-1">
                      <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: i === 0 ? "#1a6fb5" : "#1a3a5e" }} />
                      <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: i === 1 ? "#4ab240" : "#1a3a5e" }} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#1a6fb5]/20 border border-[#1a6fb5]/40 rounded-xl p-4 mb-5 text-center">
                <div className="text-[#4ab9f7] font-bold text-sm font-mono">ESP32-S3 CORE</div>
                <div className="text-blue-100/50 text-xs mt-1">Edge AI Processing Unit</div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Azure IoT Hub", color: "#1a6fb5", icon: Cloud },
                  { label: "Serverless Fn", color: "#f05a28", icon: Zap },
                  { label: "PostgreSQL", color: "#4ab240", icon: Database },
                ].map(({ label, color, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl p-3 text-center"
                    style={{ backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
                  >
                    <Icon size={16} className="mx-auto mb-1" style={{ color }} />
                    <div className="text-xs font-medium text-white/60 leading-tight">{label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/30">
                <div className="w-2 h-2 bg-[#4ab240] rounded-full animate-pulse" />
                <span>Live data pipeline active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
