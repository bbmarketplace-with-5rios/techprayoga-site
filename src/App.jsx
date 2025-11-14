import React, { useState, useEffect } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Solutions from "./components/Solutions";
import Stats from "./components/Stats";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App(){
  const [currentPage, setCurrentPage] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [showNavigation, setShowNavigation] = useState(false);

  const pages = [
    { id: "hero", component: Hero, bgColor: "bg-slate-900" },
    { id: "services", component: Services, bgColor: "bg-slate-50" },
    { id: "solutions", component: Solutions, bgColor: "bg-slate-900" },
    { id: "about", component: About, bgColor: "bg-slate-50" },
    { id: "contact", component: Contact, bgColor: "bg-slate-900" },
  ];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isScrolling) return;

      if (e.key === "ArrowDown" && currentPage < pages.length - 1) {
        e.preventDefault();
        setIsScrolling(true);
        scrollToPage(currentPage + 1);
        setTimeout(() => setIsScrolling(false), 800);
      } else if (e.key === "ArrowUp" && currentPage > 0) {
        e.preventDefault();
        setIsScrolling(true);
        scrollToPage(currentPage - 1);
        setTimeout(() => setIsScrolling(false), 800);
      }
    };

    const handleScroll = (e) => {
      if (isScrolling) return;

      // Check if scrolling on the main container
      const scrollDelta = e.deltaY || e.wheelDelta;
      
      if (Math.abs(scrollDelta) > 50) {
        setIsScrolling(true);
        
        if (scrollDelta > 0 && currentPage < pages.length - 1) {
          scrollToPage(currentPage + 1);
        } else if (scrollDelta < 0 && currentPage > 0) {
          scrollToPage(currentPage - 1);
        }

        setTimeout(() => setIsScrolling(false), 800);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("wheel", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleScroll);
    };
  }, [currentPage, isScrolling, pages.length]);

  useEffect(() => {
    setShowNavigation(currentPage > 0 || currentPage < pages.length - 1);
  }, [currentPage, pages.length]);

  const scrollToPage = (pageIndex) => {
    setCurrentPage(Math.max(0, Math.min(pageIndex, pages.length - 1)));
  };

  return (
    <div className="font-sans text-slate-800 overflow-hidden">
      <style>{`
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
        @keyframes slideOutDown {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(60px);
          }
        }
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-60px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideOutUp {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(-60px);
          }
        }
        @keyframes buttonBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes floatNav {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .page-enter {
          animation: slideInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .page-exit {
          animation: slideOutDown 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .page-enter-reverse {
          animation: slideInDown 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .page-exit-reverse {
          animation: slideOutUp 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-button-bounce {
          animation: buttonBounce 2s ease-in-out infinite;
        }
        .nav-button-float {
          animation: floatNav 3s ease-in-out infinite;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <Navbar />
      
      <main className="relative">
        {/* Page Container */}
        <div className="min-h-screen">
          {currentPage === 0 && <Hero />}
          {currentPage === 1 && <Services />}
          {currentPage === 2 && <Solutions />}
          {currentPage === 3 && <About />}
          {currentPage === 4 && <Contact />}
        </div>

        {/* Navigation Buttons */}
        <div className="fixed right-6 md:right-10 bottom-10 md:bottom-20 z-40 flex flex-col gap-4">
          {/* Up Button */}
          {currentPage > 0 && (
            <button
              onClick={() => {
                setIsScrolling(true);
                scrollToPage(currentPage - 1);
                setTimeout(() => setIsScrolling(false), 800);
              }}
              className="nav-button-float group p-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-full shadow-2xl hover:shadow-indigo-600/50 hover:scale-110 transition-all duration-300 transform active:scale-95"
              title="Previous page"
            >
              <ChevronUp className="w-6 h-6 md:w-7 md:h-7 group-hover:-translate-y-1 transition-transform" />
            </button>
          )}

          {/* Down Button */}
          {currentPage < pages.length - 1 && (
            <button
              onClick={() => {
                setIsScrolling(true);
                scrollToPage(currentPage + 1);
                setTimeout(() => setIsScrolling(false), 800);
              }}
              className="nav-button-bounce group p-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-full shadow-2xl hover:shadow-indigo-600/50 hover:scale-110 transition-all duration-300 transform active:scale-95"
              title="Next page"
            >
              <ChevronDown className="w-6 h-6 md:w-7 md:h-7 group-hover:translate-y-1 transition-transform" />
            </button>
          )}
        </div>

        {/* Progress Indicators */}
        <div className="fixed left-6 md:left-10 bottom-10 md:bottom-20 z-40 flex flex-col gap-3 hidden md:flex">
          {pages.map((page, index) => (
            <button
              key={page.id}
              onClick={() => {
                setIsScrolling(true);
                scrollToPage(index);
                setTimeout(() => setIsScrolling(false), 800);
              }}
              className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 transform hover:scale-125 ${
                index === currentPage
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 scale-125 shadow-lg"
                  : "bg-indigo-400/40 hover:bg-indigo-400/70"
              }`}
              title={page.id}
            />
          ))}
        </div>

        {/* Page Name Indicator */}
        <div className="fixed top-24 md:top-28 left-6 md:left-10 z-40 hidden md:block">
          <div className="text-indigo-400 font-bold text-sm uppercase tracking-widest opacity-75 hover:opacity-100 transition-opacity">
            {pages[currentPage].id}
          </div>
        </div>
      </main>

      {currentPage === pages.length - 1 && <Footer />}
    </div>
  );
}
