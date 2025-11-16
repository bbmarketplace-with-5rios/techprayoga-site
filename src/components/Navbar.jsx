import React, { useState, useEffect } from "react";
import { Menu, X, Sparkles, Instagram, Linkedin, Youtube, Facebook, Twitter } from "lucide-react";
import heroImage from "../assets/tech_pragoga.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [iconClicked, setIconClicked] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideInLink {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes underlineExpand {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes pulseGlow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(99, 102, 241, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(99, 102, 241, 0.6);
          }
        }
        @keyframes menuSlideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        @keyframes menuItemSlide {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInBg {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .slide-down {
          animation: slideDown 0.5s ease-out;
        }
        .slide-in-link {
          animation: slideInLink 0.3s ease-out backwards;
        }
        .slide-in-right {
          animation: slideInRight 0.5s ease-out;
        }
        .pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        .menu-slide-in {
          animation: menuSlideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .menu-item-slide {
          animation: menuItemSlide 0.4s ease-out backwards;
        }
        .fade-in-bg {
          animation: fadeInBg 0.3s ease-out;
        }
        nav a:hover::after {
          animation: underlineExpand 0.3s ease-out forwards;
        }
      `}</style>

      {/* Main Navbar */}
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-indigo-500/30"
            : "bg-gradient-to-b from-slate-900/80 to-transparent backdrop-blur-lg border-b border-indigo-400/20"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between slide-down">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300" />
              <img
                src={heroImage}
                alt="Tech Prayoga Logo"
                className="relative w-10 h-10 object-contain rounded-full shadow-lg"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-wide bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
                Tech Prayoga
              </span>
              <span className="text-xs text-indigo-300 font-semibold -mt-1">
                IT Solutions
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {["Home", "Services", "Solutions","About","Contact"].map((item, i) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{ animationDelay: `${i * 0.1}s` }}
                className="slide-in-link group relative text-sm font-semibold text-indigo-100 hover:text-white transition duration-300"
              >
                {item}
                <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-gradient-to-r from-indigo-400 to-blue-400 transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </nav>

          {/* Social icons are mobile-only; desktop bar intentionally hidden */}

          {/* CTA Button & Mobile Menu Button */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 slide-in-right"
            >
              <Sparkles className="w-4 h-4" />
              Contact
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center text-white hover:bg-indigo-600/20 rounded-lg transition-all duration-300"
            >
              <div className="relative w-6 h-6">
                {open ? (
                  <X className="w-6 h-6 animate-spin" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {open && (
        <div
          className="fade-in-bg fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden z-30"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-full bg-gradient-to-b from-slate-900 to-slate-950 shadow-2xl transform transition-all duration-400 z-40 md:hidden ${
          open ? "translate-x-0 menu-slide-in" : "translate-x-full"
        }`}
        style={{
          borderLeft: "2px solid rgba(99, 102, 241, 0.3)",
        }}
      >
        {/* Mobile Menu Content */}
        <div className="p-6 flex flex-col gap-2 pt-20">
          {/* Mobile Links */}

           {["Home", "Services", "Solutions","About","Contact"].map(
            (item, i) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${i * 0.08}s` }}
                className="menu-item-slide px-4 py-3 rounded-lg text-white hover:bg-indigo-600/20 transition-all duration-300 font-semibold text-lg border-l-4 border-transparent hover:border-indigo-400"
              >
                {item}
              </a>
            )
          )}

          {/* Mobile Contact Button */}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            style={{ animationDelay: "0.4s" }}
            className="menu-item-slide mt-6 px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-bold text-center hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            Get in Touch
          </a>

          {/* Social Links */}
          <div
            style={{ animationDelay: "0.5s" }}
            className="menu-item-slide mt-8 pt-6 border-t border-indigo-400/20"
          >
            <p className="text-indigo-300 text-sm font-semibold mb-4">
              Connect With Us
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/techprayogaitsolutions/?igsh=MTJscWY3cWhxZ2d5Zg%3D%3D&utm_source=qr#", label: 'Instagram' },
                { Icon: Linkedin, href: "#", label: 'LinkedIn' },
                { Icon: Youtube, href: "#", label: 'YouTube' },
                { Icon: Facebook, href: "#", label: 'Facebook' },
                { Icon: Twitter, href: "#", label: 'Twitter' },
              ].map((s, i) => (
                <button
                  key={i}
                  aria-label={s.label}
                  onClick={() => {
                    setIconClicked(s.label);
                    setTimeout(() => setIconClicked(null), 350);
                    try { window.open(s.href, "_blank", "noopener,noreferrer"); } catch (e) { window.location.href = s.href; }
                  }}
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 text-white hover:shadow-xl transition-transform duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center ${iconClicked === s.label ? 'animate-pulse scale-95' : ''}`}
                >
                  <s.Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Menu Gradient Border */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-indigo-600/20 to-transparent pointer-events-none" />
      </div>
    </header>
  );
}
