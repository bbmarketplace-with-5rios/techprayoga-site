import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Solutions from "./components/Solutions";
import Stats from "./components/Stats";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App(){
  const [activeSection, setActiveSection] = useState('hero');
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const sections = ['hero','services','solutions','about','contact'];
    const updateActive = () => {
      let closest = null;
      let minDist = Infinity;
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top - window.innerHeight * 0.2);
        if (dist < minDist) {
          minDist = dist;
          closest = id;
        }
      });
      if (closest) setActiveSection(closest);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);
  return (
    <div className="font-sans text-slate-800">
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <Navbar />
      
      <main className="relative">
        {/* Normal scrollable content */}
        <Hero />
        <Services />
        <Solutions />
        <About />
        <Contact />
        <Footer />
      </main>

      {/* Fixed Move-to-Top button (bottom-right) */}
      <button
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed right-4 bottom-6 z-50 w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-lg hover:scale-105 transform transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* Section Nav - vertical on desktop, bottom row on mobile */}
      {/* Desktop: fixed left center */}
      <nav aria-label="Sections" className="hidden sm:flex fixed left-3 top-1/2 transform -translate-y-1/2 z-40 flex-col gap-2">
        {/* Show only active section by default; click to expand the full list */}
        <button
          onClick={() => setNavOpen((v) => !v)}
          className={`px-3 py-1 rounded-md ${navOpen ? 'bg-indigo-600/60 text-white' : 'bg-white/5 text-indigo-200'} text-sm font-semibold ${activeSection ? 'animate-pulse' : ''}`}
        >
          {activeSection ? activeSection.charAt(0).toUpperCase() + activeSection.slice(1) : 'Section'}
        </button>

        {navOpen && (
          <div className="mt-2 flex flex-col gap-2">
            {[
              { id: 'hero', label: 'Hero' },
              { id: 'services', label: 'Services' },
              { id: 'solutions', label: 'Certificates' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Contact' },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setNavOpen(false);
                  if (s.id === 'hero') window.scrollTo({ top: 0, behavior: 'smooth' });
                  else {
                    const el = document.getElementById(s.id);
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`px-3 py-1 rounded-md text-sm font-semibold ${activeSection === s.id ? 'bg-indigo-600 text-white' : 'bg-white/5 text-indigo-200'} hover:bg-indigo-600/40 hover:text-white`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Mobile: bottom-left row */}
      <nav aria-label="Sections mobile" className="flex sm:hidden fixed left-3 bottom-4 z-40 gap-2 items-end">
        {/* Mobile shows active label only; tap to expand */}
        <div className="relative">
          <button
            onClick={() => setNavOpen((v) => !v)}
            className="px-3 py-2 rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-md text-xs font-semibold animate-pulse"
          >
            {activeSection === 'hero' ? 'Top' : activeSection === 'solutions' ? 'Certs' : activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
          </button>

          {navOpen && (
            <div className="absolute -left-1 bottom-12 bg-slate-900/80 p-2 rounded-lg shadow-lg flex gap-2">
              {[
                { id: 'hero', label: 'Top' },
                { id: 'services', label: 'Services' },
                { id: 'solutions', label: 'Certs' },
                { id: 'about', label: 'About' },
                { id: 'contact', label: 'Contact' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setNavOpen(false);
                    if (s.id === 'hero') window.scrollTo({ top: 0, behavior: 'smooth' });
                    else {
                      const el = document.getElementById(s.id);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className={`px-2 py-1 rounded-md text-xs font-semibold ${activeSection === s.id ? 'bg-indigo-600 text-white' : 'bg-white/5 text-indigo-200'}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
