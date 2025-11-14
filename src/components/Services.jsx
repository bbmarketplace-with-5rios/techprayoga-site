import React, { useState } from "react";
import { Smartphone, Code2, Brain, BookOpen, Zap, Users } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Web & Mobile Applications",
    desc: "Custom software solutions tailored for your business needs",
    icon: Smartphone,
    color: "from-blue-500 to-cyan-500",
    features: ["React/Vue.js", "React Native", "Cross-platform", "Responsive Design"],
  },
  {
    id: 2,
    title: "Machine Learning Applications",
    desc: "Advanced AI-powered solutions to transform your business",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    features: ["Data Analysis", "Model Training", "AI Integration", "Predictive Analytics"],
  },
  {
    id: 3,
    title: "Internship Programs",
    desc: "Career development opportunities for aspiring developers",
    icon: Users,
    color: "from-green-500 to-emerald-500",
    features: ["Hands-on Training", "Industry Mentors", "Real Projects", "Certification"],
  },
  {
    id: 4,
    title: "College Projects",
    desc: "End-to-end project development for academic excellence",
    icon: BookOpen,
    color: "from-orange-500 to-red-500",
    features: ["Full Stack", "Documentation", "Deployment", "Support"],
  },
];

export default function Services() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="services" className="h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 md:px-8 flex flex-col items-center justify-center overflow-hidden">
      <style>{`
        @keyframes floatIcon {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
        }
        @keyframes pulseGradient {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .float-icon {
          animation: floatIcon 3s ease-in-out infinite;
        }
        .slide-in-up {
          animation: slideInUp 0.6s ease-out;
        }
        .slide-in-right {
          animation: slideInRight 0.6s ease-out;
        }
        .glow-effect {
          animation: glow 2s ease-in-out infinite;
        }
        .pulse-gradient {
          animation: pulseGradient 3s ease-in-out infinite;
        }
      `}</style>

      <div className="w-full max-w-7xl h-full flex flex-col">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12 slide-in-up pt-8 md:pt-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent mb-3 md:mb-4">
            Our Services
          </h2>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto px-2">
            Comprehensive solutions to drive your digital transformation and achieve business excellence
          </p>
        </div>

        {/* Services Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8 overflow-hidden">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{ animationDelay: `${index * 0.1}s` }}
                className="slide-in-up group relative h-full"
              >
                {/* Card Background Gradient */}
                <div
                  className={`absolute inset-0 rounded-xl md:rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                {/* Main Card */}
                <div className="relative h-full p-4 md:p-8 bg-white/80 backdrop-blur-xl rounded-xl md:rounded-2xl border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
                  {/* Animated Background */}
                  <div
                    className={`absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br ${service.color} opacity-5 rounded-full blur-2xl transition-all duration-300 ${
                      hoveredId === service.id ? "scale-150" : "scale-100"
                    }`}
                  />

                  <div className="relative z-10 flex-1 flex flex-col">
                    {/* Icon Container */}
                    <div className={`inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl bg-gradient-to-br ${service.color} shadow-lg mb-2 md:mb-4 float-icon`}>
                      <Icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-base md:text-xl font-bold text-slate-900 mb-2 md:mb-3 mt-2 md:mt-4 line-clamp-2">
                      {service.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-600 mb-3 md:mb-6 leading-relaxed line-clamp-2">
                      {service.desc}
                    </p>

                    {/* Features List */}
                    <div className="mb-3 md:mb-6 space-y-1 md:space-y-2 max-h-0 overflow-hidden transition-all duration-300 group-hover:max-h-40 flex-1">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs md:text-sm text-slate-600">
                          <Zap className="w-3 h-3 md:w-4 md:h-4 text-amber-500 flex-shrink-0" />
                          <span className="line-clamp-1">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <button className="relative w-full py-2 md:py-2.5 px-3 md:px-4 rounded-lg font-semibold text-xs md:text-sm text-white bg-gradient-to-r from-indigo-600 to-blue-600 hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 mt-auto">
                      Learn More
                      <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center slide-in-up pb-8 md:pb-12" style={{ animationDelay: "0.4s" }}>
          <div className="inline-block p-4 md:p-8 bg-gradient-to-r from-indigo-600/10 to-blue-600/10 rounded-xl md:rounded-2xl border border-indigo-200/50 backdrop-blur-sm">
            <h3 className="text-lg md:text-2xl font-bold text-slate-900 mb-2 md:mb-3">Ready to Transform?</h3>
            <p className="text-xs md:text-base text-slate-600 mb-3 md:mb-6 max-w-xl mx-auto px-2">
              Let's discuss how our services can help you achieve your goals
            </p>
            <button className="px-6 md:px-8 py-2 md:py-3 rounded-lg md:rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold text-xs md:text-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
