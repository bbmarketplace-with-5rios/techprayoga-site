import React from "react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-950 border-t border-indigo-700/10">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-indigo-200 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="text-center md:text-left">
          © {new Date().getFullYear()} Tech Prayoga IT Solutions
        </div>
        <div className="text-center md:text-right text-xs text-indigo-300">
          Built with ❤️ · <a href="#" className="text-indigo-200 hover:underline">Privacy</a> · <a href="#" className="text-indigo-200 hover:underline">Terms</a>
        </div>
      </div>
    </footer>
  );
}
