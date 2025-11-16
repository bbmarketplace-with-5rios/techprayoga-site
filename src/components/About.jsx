import React from "react";
import { CheckCircle, Target, Users, Zap, Award, Lightbulb, Globe, Code } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      desc: "Empower businesses through innovative technology solutions",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "People-First",
      desc: "Build strong relationships with clients and team members",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Zap,
      title: "Innovation",
      desc: "Continuously evolve with cutting-edge technologies",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Award,
      title: "Excellence",
      desc: "Deliver quality solutions that exceed expectations",
      color: "from-orange-500 to-red-500",
    },
  ];

  const highlights = [
    { number: "500+", label: "Projects Completed" },
    { number: "100+", label: "Team Members" },
    { number: "50+", label: "Happy Clients" },
    { number: "10+", label: "Years Experience" },
  ];

  return (
    <section id="about" className="relative w-full min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-950 px-4 md:px-8 py-12 sm:py-16 overflow-hidden">
      {/* Floating decorations to match Hero theme */}
      <div className="absolute top-10 left-6 w-36 h-36 md:w-56 md:h-56 bg-indigo-600/20 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-8 right-8 w-36 h-36 md:w-56 md:h-56 bg-blue-600/20 rounded-full blur-3xl animate-float-slow-2" />
      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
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
            transform: translateY(-40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes floatIcon {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes floatSlow2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(30px); }
        }
        @keyframes countUp {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
        }
        @keyframes shimmerBg {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .slide-in-left {
          animation: slideInLeft 0.7s ease-out;
        }
        .slide-in-right {
          animation: slideInRight 0.7s ease-out;
        }
        .slide-in-up {
          animation: slideInUp 0.6s ease-out;
        }
        .slide-in-down {
          animation: slideInDown 0.6s ease-out;
        }
        .float-icon {
          animation: floatIcon 3s ease-in-out infinite;
        }
        .pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .animate-float-slow-2 {
          animation: floatSlow2 8s ease-in-out infinite;
        }
      `}</style>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 flex flex-col gap-4 md:gap-6">
        {/* Header Section */}
        <div className="text-center pt-6 md:pt-8 pb-2 md:pb-4 slide-in-down">
          <span className="inline-block px-3 md:px-4 py-1 md:py-2 bg-indigo-600/10 text-indigo-600 rounded-full text-xs md:text-sm font-semibold mb-2 md:mb-6 border border-indigo-200">
            Who We Are
          </span>
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent mb-2 md:mb-6">
            Tech Prayoga
          </h1>
          <p className="text-xs sm:text-base md:text-xl text-indigo-200 max-w-3xl mx-auto leading-relaxed px-2">
            A specialized Information Technology company committed to empowering business transformation through innovative solutions.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-center overflow-hidden">
          {/* Left Content */}
          <div className="slide-in-left space-y-3 md:space-y-4 overflow-y-auto max-h-full pr-2">
            <div className="space-y-2 md:space-y-4">
              <h2 className="text-lg sm:text-2xl md:text-4xl font-bold text-indigo-100">
                Transforming Ideas Into Reality
              </h2>
              <p className="text-xs sm:text-base md:text-lg text-indigo-200 leading-relaxed">
                With over a decade of experience in the IT industry, Tech Prayoga has established itself as a trusted partner for businesses seeking digital transformation.
              </p>
            </div>

            {/* Feature List */}
            <div className="space-y-1.5 md:space-y-3 pt-2 md:pt-6">
              {[
                "Expert team with diverse technical expertise",
                "Proven track record of successful projects",
                "Client-centric approach to solution development",
                "Continuous innovation and improvement",
                "24/7 Support and maintenance services",
              ].map((feature, i) => (
                <div
                  key={i}
                  style={{ animationDelay: `${i * 0.1}s` }}
                  className="slide-in-left flex items-start gap-2 md:gap-3"
                >
                  <CheckCircle className="w-4 h-4 md:w-6 md:h-6 text-green-400 flex-shrink-0 mt-0.5 md:mt-1" />
                  <span className="text-xs sm:text-base md:text-lg text-indigo-200 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="slide-in-right hidden md:block">
            <div className="relative h-48 md:h-64 lg:h-80 rounded-lg md:rounded-2xl overflow-hidden">
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-blue-600/20 backdrop-blur-xl rounded-lg md:rounded-2xl" />

              {/* Animated Icons Grid */}
              <div className="absolute inset-0 p-4 md:p-8 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-4 md:gap-8">
                  {[
                    { Icon: Code, delay: 0 },
                    { Icon: Lightbulb, delay: 0.2 },
                    { Icon: Globe, delay: 0.4 },
                    { Icon: Zap, delay: 0.6 },
                  ].map(({ Icon, delay }, i) => (
                    <div
                      key={i}
                      style={{ animationDelay: `${delay}s` }}
                      className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-lg md:rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center shadow-lg float-icon"
                    >
                      <Icon className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-white" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Border Glow */}
              <div className="absolute inset-0 rounded-lg md:rounded-2xl border-2 border-indigo-400/40 pulse-glow" />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="pb-4 md:pb-6">
          <div className="text-center mb-4 md:mb-6 slide-in-down">
            <h2 className="text-lg md:text-2xl lg:text-4xl font-bold text-slate-900 mb-1 md:mb-4">Our Core Values</h2>
            <p className="text-xs md:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto px-2">
              These principles guide everything we do and define our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  style={{ animationDelay: `${index * 0.1}s` }}
                  className="slide-in-up group"
                >
                  <div className="h-full p-3 md:p-6 bg-white/5 backdrop-blur-xl rounded-lg md:rounded-2xl border border-white/10 shadow-lg hover:shadow-2xl transition-transform duration-300 hover:scale-105 overflow-hidden relative">
                    {/* Gradient Background */}
                    <div
                      className={`absolute top-0 right-0 w-12 h-12 md:w-24 md:h-24 bg-gradient-to-br ${value.color} opacity-10 rounded-full blur-2xl transition-all duration-300 group-hover:scale-150`}
                    />

                    {/* Content */}
                    <div className="relative z-10">
                      <div className={`inline-flex items-center justify-center w-8 h-8 md:w-14 md:h-14 rounded-lg md:rounded-xl bg-gradient-to-br ${value.color} shadow-lg mb-2 md:mb-4 float-icon`}>
                        <Icon className="w-4 h-4 md:w-7 md:h-7 text-white" />
                      </div>
                      <h3 className="text-xs md:text-xl font-bold text-indigo-100 mb-1 md:mb-3">
                        {value.title}
                      </h3>
                        <p className="text-xs md:text-base text-indigo-200 leading-relaxed line-clamp-2">
                        {value.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Statistics Section */}
        <div className="pb-4 md:pb-6">
          <div className="bg-white/5 rounded-lg md:rounded-3xl p-3 md:p-8 lg:p-12 text-white relative overflow-hidden border border-white/10">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-48 h-48 md:w-96 md:h-96 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-48 h-48 md:w-96 md:h-96 bg-white rounded-full blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-lg md:text-4xl font-bold mb-4 md:mb-8 text-center text-indigo-100">Our Impact</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
                {highlights.map((stat, i) => (
                  <div
                    key={i}
                    style={{ animationDelay: `${i * 0.1}s` }}
                    className="slide-in-up text-center"
                  >
                    <div className="text-xl md:text-4xl lg:text-5xl font-bold mb-1 md:mb-2 text-indigo-100">
                      {stat.number}
                    </div>
                    <p className="text-xs md:text-base text-indigo-200">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center pb-4 md:pb-6 slide-in-up">
          <div className="inline-block p-3 md:p-8 lg:p-12 bg-white/5 rounded-lg md:rounded-3xl border border-white/10 backdrop-blur-sm">
            <h3 className="text-base sm:text-xl md:text-3xl lg:text-4xl font-bold text-indigo-100 mb-2 md:mb-4">
              Ready to Transform?
            </h3>
            <p className="text-xs sm:text-base md:text-lg text-indigo-200 mb-4 md:mb-8 max-w-2xl mx-auto px-2">
              Let's discuss how we can help you achieve your digital transformation goals
            </p>
            <button className="px-6 md:px-10 py-2 md:py-4 rounded-lg md:rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold text-xs md:text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95">
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
