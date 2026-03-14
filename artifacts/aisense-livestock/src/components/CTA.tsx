import { CheckCircle, Mail, Phone, Globe } from "lucide-react";
import { useState } from "react";

const benefits = [
  "Reduce livestock mortality by up to 35%",
  "Real-time health monitoring 24/7",
  "AI-powered disease prediction",
  "Seamless integration with existing farm systems",
  "Dedicated veterinary support network",
  "Scalable from small farms to enterprise herds",
];

export default function CTA() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", farm: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d3d6e] via-[#1a6fb5] to-[#2d8a3e]" />
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Ready to Modernize Your
            <br />
            <span className="text-[#4ab240]">Herd Management?</span>
          </h2>
          <p className="text-xl text-blue-100/75 max-w-2xl mx-auto">
            Join leading veterinarians and farm owners using AISense Technology to reduce mortality risks and maximize productivity through digital health intelligence.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Why Choose AISense Technology?</h3>
            <div className="space-y-3 mb-10">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-[#4ab240] flex-shrink-0" />
                  <span className="text-blue-100/85 text-sm">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Get in Touch</h4>
              <div className="flex items-center gap-3 text-blue-100/70 text-sm">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Mail size={14} className="text-[#4ab240]" />
                </div>
                <span>info@aisensetechnology.com</span>
              </div>
              <div className="flex items-center gap-3 text-blue-100/70 text-sm">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Phone size={14} className="text-[#4ab240]" />
                </div>
                <span>+1 (800) AISENSE-1</span>
              </div>
              <div className="flex items-center gap-3 text-blue-100/70 text-sm">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                  <Globe size={14} className="text-[#4ab240]" />
                </div>
                <span>www.aisensetechnology.com</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle size={56} className="text-[#4ab240] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                <p className="text-blue-100/75">
                  We've received your request. Our team will reach out within 24 hours to schedule your personalized demo.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-white mb-6">Schedule a Consultation</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-blue-100/70 text-xs font-medium mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#4ab240] focus:bg-white/15 transition-all"
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-blue-100/70 text-xs font-medium mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#4ab240] focus:bg-white/15 transition-all"
                        placeholder="john@farm.com"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-blue-100/70 text-xs font-medium mb-1.5">Phone Number</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#4ab240] focus:bg-white/15 transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div>
                      <label className="block text-blue-100/70 text-xs font-medium mb-1.5">Farm / Organization</label>
                      <input
                        type="text"
                        value={form.farm}
                        onChange={(e) => setForm({ ...form, farm: e.target.value })}
                        className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#4ab240] focus:bg-white/15 transition-all"
                        placeholder="Green Valley Farm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-blue-100/70 text-xs font-medium mb-1.5">Message</label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-[#4ab240] focus:bg-white/15 transition-all resize-none"
                      placeholder="Tell us about your herd size and health monitoring needs..."
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="flex-1 bg-[#f05a28] hover:bg-[#d44e22] text-white font-semibold py-3 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                    >
                      Schedule a Consultation
                    </button>
                    <button
                      type="button"
                      className="flex-1 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold py-3 rounded-xl transition-all"
                    >
                      Technical Whitepaper
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
