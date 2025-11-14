import React from "react";

export default function Footer(){
  return (
    <footer className="bg-white border-t mt-12">
      <center>
      <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-slate-600">© {new Date().getFullYear()} Tech Prayoga IT Solutions </div>
      </center>
    </footer>
  );
}
