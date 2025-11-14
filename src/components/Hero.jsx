import React, { useState, useEffect } from "react";
import { ArrowRight, Sparkles, Code2, Zap, Globe } from "lucide-react";
import heroImage from "../assets/tech_pragoga.png";

export default function Hero() {
  const words = [
    "Web Development",
    "App Development",
    "AI & Automation",
    "Embedded Systems",
    "IT Consulting",
  ];

  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let typingSpeed = isDeleting ? 50 : 120;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);

        if (charIndex + 1 === currentWord.length) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        setText(currentWord.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);

        if (charIndex === 0) {
          setIsDeleting(false);
          setWordIndex((wordIndex + 1) % words.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex]);

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center pt-20">
      <style>{`
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-80px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(80px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(60px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        @keyframes floatSlow2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(30px); }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 30px rgba(99, 102, 241, 0.4), 0 0 60px rgba(59, 130, 246, 0.2); }
          50% { box-shadow: 0 0 60px rgba(99, 102, 241, 0.8), 0 0 100px rgba(59, 130, 246, 0.4); }
        }
        @keyframes borderRotate {
          0% { border-image: linear-gradient(90deg, #4f46e5, #3b82f6, #4f46e5) 1; background-position: 0% 50%; }
          50% { border-image: linear-gradient(90deg, #3b82f6, #06b6d4, #3b82f6) 1; background-position: 100% 50%; }
          100% { border-image: linear-gradient(90deg, #4f46e5, #3b82f6, #4f46e5) 1; background-position: 0% 50%; }
        }
        @keyframes orbita {
          0% { transform: rotate(0deg) translateX(100px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(100px) rotate(-360deg); }
        }
        @keyframes orbitaMobile {
          0% { transform: rotate(0deg) translateX(60px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(60px) rotate(-360deg); }
        }
        @keyframes shimmer {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes textGradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .slide-in-left {
          animation: slideInLeft 0.9s ease-out;
        }
        .slide-in-right {
          animation: slideInRight 0.9s ease-out;
        }
        .slide-in-up {
          animation: slideInUp 0.8s ease-out;
        }
        .float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .float-slow-2 {
          animation: floatSlow2 8s ease-in-out infinite;
        }
        .pulse-glow {
          animation: pulseGlow 3s ease-in-out infinite;
        }
        .text-gradient {
          background: linear-gradient(90deg, #4f46e5, #3b82f6, #06b6d4, #4f46e5);
          background-size: 200% 200%;
          animation: textGradient 3s ease infinite;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .orbit-icon {
          animation: orbita 20s linear infinite;
        }
        @media (max-width: 768px) {
          .orbit-icon {
            animation: orbitaMobile 20s linear infinite;
          }
          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-40px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(40px);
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
        }
      `}
      `}</style>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900" />

        {/* Floating Blobs - Responsive sizes */}
        <div className="absolute top-20 left-10 w-40 h-40 sm:w-60 sm:h-60 md:w-80 md:h-80 bg-indigo-600/20 rounded-full blur-3xl float-slow" />
        <div className="absolute bottom-10 right-10 w-40 h-40 sm:w-60 sm:h-60 md:w-80 md:h-80 bg-blue-600/20 rounded-full blur-3xl float-slow-2" />
        <div className="hidden md:block absolute top-1/2 left-1/2 w-64 h-64 md:w-96 md:h-96 bg-purple-600/10 rounded-full blur-3xl" style={{ animationDelay: "2s" }} />

        {/* Grid Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          
          {/* Left Content */}
          <div className="slide-in-left space-y-6 sm:space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 bg-indigo-600/20 border border-indigo-400/50 rounded-full w-fit text-xs sm:text-sm">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 animate-spin flex-shrink-0" />
              <span className="text-indigo-300 font-semibold truncate">
                Welcome to Tech Prayoga
              </span>
            </div>

            {/* Main Title */}
            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight">
                Digital
                <br className="hidden sm:block" />
                <span className="text-gradient">Transformation</span>
                <br className="hidden sm:block" />
                Solutions
              </h1>
              <p className="text-base sm:text-lg text-indigo-200 max-w-xl leading-relaxed">
                Empowering businesses with innovative technology, expert solutions, and digital excellence for sustainable growth.
              </p>
            </div>

            {/* Typing Effect */}
            <div className="inline-block px-4 sm:px-6 py-3 sm:py-4 bg-gradient-to-r from-indigo-600/20 to-blue-600/20 border border-indigo-400/50 rounded-xl sm:rounded-2xl backdrop-blur-sm w-full sm:w-auto">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-white break-words">
                Specializing in{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">
                  {text}
                  <span className="animate-pulse">|</span>
                </span>
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 sm:pt-8 slide-in-up" style={{ animationDelay: "0.3s" }}>
              <a
                href="#contact"
                className="group px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold text-sm sm:text-base rounded-lg sm:rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#about"
                className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-indigo-400/50 text-white font-bold text-sm sm:text-base rounded-lg sm:rounded-xl hover:bg-indigo-600/10 transition-all duration-300 hover:border-indigo-400 text-center"
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 sm:pt-8 border-t border-indigo-400/20 slide-in-up" style={{ animationDelay: "0.5s" }}>
              {[
                { value: "500+", label: "Projects" },
                { value: "100+", label: "Team" },
                { value: "10+", label: "Years" },
              ].map((stat, i) => (
                <div key={i} className="text-center sm:text-left">
                  <p className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-indigo-300 text-xs sm:text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual Section */}
          <div className="slide-in-right relative h-64 sm:h-80 md:h-96 lg:h-full flex items-center justify-center order-first lg:order-last">
            {/* Floating Card */}
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md">
              {/* Animated Border Container */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-2xl sm:rounded-3xl p-1 pulse-glow">
                <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl h-full" />
              </div>

              {/* Main Content Card */}
              <div className="relative p-4 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-indigo-600/10 to-blue-600/10 backdrop-blur-xl border border-indigo-400/30">
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-gradient-to-br from-indigo-600 to-blue-600 opacity-20 rounded-full blur-3xl -z-10" />

                {/* Image Container */}
                <div className="relative mb-6 sm:mb-8 flex justify-center">
                  <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56">
                    {/* Orbiting Icons */}
                    <div className="absolute inset-0">
                      <div className="orbit-icon absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-indigo-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                        <Code2 className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
                      </div>
                      <div className="orbit-icon absolute bottom-0 right-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-lg" style={{ animationDelay: "-10s" }}>
                        <Zap className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
                      </div>
                      <div className="orbit-icon absolute top-1/4 -right-4 sm:-right-5 md:-right-6 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center shadow-lg" style={{ animationDelay: "-5s" }}>
                        <Globe className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
                      </div>
                    </div>

                    {/* Center Image */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <img
                        src={heroImage}
                        alt="Tech Prayoga"
                        className="w-full h-full object-contain filter drop-shadow-lg"
                        style={{
                          animation: "floatSlow 4s ease-in-out infinite",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="text-center space-y-3 sm:space-y-4">
                  <h3 className="text-lg sm:text-xl font-bold text-white">Tech Prayoga</h3>
                  <p className="text-indigo-300 text-xs sm:text-sm leading-relaxed">
                    Transforming ideas into innovative digital solutions
                  </p>
                  <div className="flex justify-center gap-2 pt-2 sm:pt-4">
                    <div className="w-2 h-2 rounded-full bg-indigo-400" />
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <div className="w-2 h-2 rounded-full bg-purple-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce justify-center">
          <div className="flex flex-col items-center gap-2 text-indigo-300">
            <span className="text-sm font-semibold">Scroll to explore</span>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
