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
    <section id="services" className="relative w-full min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-900 px-3 sm:px-4 md:px-6 lg:px-8 py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Floating Blobs */}
      <div className="absolute top-20 right-10 w-40 h-40 sm:w-60 sm:h-60 md:w-80 md:h-80 bg-indigo-600/20 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-10 left-10 w-40 h-40 sm:w-60 sm:h-60 md:w-80 md:h-80 bg-blue-600/20 rounded-full blur-3xl animate-float-slow-2" />

      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes floatSlow2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(30px); }
        }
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
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .animate-float-slow-2 {
          animation: floatSlow2 8s ease-in-out infinite;
        }
        .float-icon {
          animation: floatIcon 3s ease-in-out infinite;
        }
        .slide-in-up {
          animation: slideInUp 0.6s ease-out;
        }
        .feature-enter {
          animation: slideInDown 0.4s ease-out forwards;
        }
      `}</style>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16 slide-in-up">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent mb-3 sm:mb-4 leading-tight">
            Our Services
          </h2>
          <p className="text-xs sm:text-sm md:text-lg text-indigo-200 max-w-2xl mx-auto px-2 leading-relaxed">
            Comprehensive solutions to drive your digital transformation and achieve business excellence
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-10 sm:mb-12 md:mb-16 auto-rows-max sm:auto-rows-fr">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isHovered = hoveredId === service.id;

            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{ animationDelay: `${index * 0.1}s` }}
                className="slide-in-up group relative h-full"
              >
                {/* Main Card */}
                <div className={`relative h-full p-3 sm:p-4 md:p-8 bg-white/10 backdrop-blur-xl rounded-lg sm:rounded-xl md:rounded-2xl border border-indigo-400/30 shadow-lg transition-all duration-300 overflow-hidden flex flex-col ${
                  isHovered ? "shadow-2xl shadow-indigo-600/50 border-indigo-400/60 bg-white/15" : ""
                }`}>
                  {/* Animated Background */}
                  <div
                    className={`absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-gradient-to-br ${service.color} opacity-0 rounded-full blur-2xl transition-all duration-300 ${
                      isHovered ? "opacity-20 scale-150" : "scale-100"
                    }`}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Icon Container */}
                    <div className={`inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl bg-gradient-to-br ${service.color} shadow-lg mb-2 sm:mb-3 md:mb-4 float-icon transition-transform duration-300 ${
                      isHovered ? "scale-110" : ""
                    }`}>
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
                    </div>

                    {/* Title - Always Visible */}
                    <h3 className="text-sm sm:text-base md:text-xl font-bold text-indigo-100 mb-1.5 sm:mb-2 md:mb-3 mt-1 sm:mt-2 md:mt-4 line-clamp-2 leading-snug transition-all duration-300">
                      {service.title}
                    </h3>

                    {/* Description - Always Visible */}
                    <p className={`text-xs sm:text-xs md:text-sm text-indigo-300 leading-relaxed transition-all duration-300 ${
                      isHovered ? "line-clamp-none" : "line-clamp-2"
                    } mb-2 sm:mb-3 md:mb-4`}>
                      {service.desc}
                    </p>

                    {/* Features List Container - Fixed height */}
                    <div className={`transition-all duration-300 overflow-hidden flex-1 min-h-0 ${
                      isHovered ? "opacity-100" : "opacity-0 max-h-0"
                    }`}>
                      <div className="space-y-1.5 sm:space-y-2">
                        {service.features.map((feature, i) => (
                          <div 
                            key={i} 
                            className="flex items-start gap-1.5 sm:gap-2 text-xs sm:text-xs md:text-sm text-indigo-200 feature-enter"
                            style={{ animationDelay: `${i * 0.08}s` }}
                          >
                            <Zap className="w-3 h-3 md:w-4 md:h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        {/* <div className="text-center slide-in-up px-2" style={{ animationDelay: "0.4s" }}>
          <div className="inline-block p-4 sm:p-6 md:p-8 bg-gradient-to-r from-indigo-600/20 to-blue-600/20 rounded-lg sm:rounded-xl md:rounded-2xl border border-indigo-400/50 backdrop-blur-sm max-w-2xl">
            <h3 className="text-base sm:text-lg md:text-2xl font-bold text-indigo-100 mb-2 sm:mb-3 leading-snug">Ready to Transform?</h3>
            <p className="text-xs sm:text-sm md:text-base text-indigo-300 mb-3 sm:mb-4 md:mb-6 max-w-xl mx-auto px-1 leading-relaxed">
              Let's discuss how our services can help you achieve your goals
            </p>
            <button className="px-4 sm:px-6 md:px-8 py-2 sm:py-2.5 md:py-3 rounded-lg md:rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold text-xs sm:text-sm md:text-base hover:shadow-lg hover:shadow-indigo-600/50 transition-all duration-300 transform hover:scale-105 active:scale-95 whitespace-nowrap">
              Get Started Today
            </button>
          </div>
        </div> */}
      </div>
    </section>
  );
}
