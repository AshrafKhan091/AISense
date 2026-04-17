import {
  Heart,
  Activity,
  MapPin,
  Thermometer,
  Bell,
  BarChart2,
} from "lucide-react";

const features = [
  {
    icon: Heart,
    color: "#f05a28",
    bgColor: "bg-[#f05a28]/10",
    title: "Biometric Telemetry",
    description:
      "Optical PPG sensors capture heart rate and SpO₂ levels with medical-grade precision directly from the wearable device, streamed continuously to the cloud.",
  },
  {
    icon: Activity,
    color: "#1a6fb5",
    bgColor: "bg-[#1a6fb5]/10",
    title: "Gait & Motion Analysis",
    description:
      "9-axis IMU sensors track posture, movement patterns, and activity levels to detect lameness or behavioral changes before they become critical.",
  },
  {
    icon: MapPin,
    color: "#4ab240",
    bgColor: "bg-[#4ab240]/10",
    title: "Precision Geofencing",
    description:
      "Integrated GPS and LTE connectivity ensure real-time location tracking and instant alerts for boundary breaches, protecting your entire herd.",
  },
  {
    icon: Thermometer,
    color: "#f05a28",
    bgColor: "bg-[#f05a28]/10",
    title: "Temperature Monitoring",
    description:
      "Continuous core body temperature sensing detects early signs of fever, heat stress, and infection, triggering automated veterinary alerts.",
  },
  {
    icon: Bell,
    color: "#1a6fb5",
    bgColor: "bg-[#1a6fb5]/10",
    title: "Automated Alerts",
    description:
      "AI-powered alert system instantly notifies farmers and veterinarians when anomalies are detected, enabling rapid response and reducing mortality rates.",
  },
  {
    icon: BarChart2,
    color: "#4ab240",
    bgColor: "bg-[#4ab240]/10",
    title: "Predictive Analytics",
    description:
      "Long-term longitudinal analysis powered by machine learning models builds individual animal health profiles to forecast disease risk up to 7 days in advance.",
  },
];

export default function Features() {
  return (
    <section id="intelligence" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-[#1a6fb5]/10 border border-[#1a6fb5]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#1a6fb5] text-sm font-semibold">
              Continuous Digital Vigilance
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
            Solving the Gap Between Observation and Care
          </h2>
          <p className="text-lg text-muted-foreground">
            Bridging manual observation and proactive veterinary care through
            Medical grade wearable sensors and artificial intelligence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-card border border-card-border rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div
                  className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <Icon size={22} style={{ color: feature.color }} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
