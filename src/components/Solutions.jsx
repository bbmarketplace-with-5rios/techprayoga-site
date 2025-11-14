import React, { useState, useEffect } from "react";
import { Award } from "lucide-react";

export default function Solutions() {
  const certificate = {
    id: 1,
    name: "Hemanth G",
    course: "Advanced Web Development",
    fromDate: new Date(2024, 0, 15),
    toDate: new Date(2024, 5, 30),
    certId: `TECH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
  };

  useEffect(() => {
    const certificateContainer = document.getElementById("certificate-scroll");
    if (!certificateContainer) return;

    const handleWheel = (e) => {
      e.preventDefault();
      certificateContainer.scrollTop += e.deltaY;
    };

    certificateContainer.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      certificateContainer.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section id="solutions" className="h-screen w-full bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900 px-4 md:px-8 flex flex-col items-center justify-center overflow-hidden">
      <style>{`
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
        @keyframes borderGlow {
          0%, 100% { 
            box-shadow: 0 0 30px rgba(99, 102, 241, 0.3), inset 0 0 20px rgba(99, 102, 241, 0.1);
          }
          50% { 
            box-shadow: 0 0 50px rgba(99, 102, 241, 0.6), inset 0 0 30px rgba(99, 102, 241, 0.2);
          }
        }
        @keyframes rotateBadge {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(5deg); }
        }
        .slide-in-down {
          animation: slideInDown 0.6s ease-out;
        }
        .slide-in-up {
          animation: slideInUp 0.6s ease-out;
        }
        .border-glow {
          animation: borderGlow 3s ease-in-out infinite;
        }
        .rotate-badge {
          animation: rotateBadge 4s ease-in-out infinite;
        }
      `}</style>

      <div className="w-full max-w-5xl h-full flex flex-col gap-4 md:gap-6">
        {/* Header */}
        <div className="text-center pt-4 md:pt-6 slide-in-down">
          <div className="inline-flex items-center gap-2 md:gap-3 mb-3 md:mb-6">
            <Award className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 rotate-badge" />
            <span className="text-yellow-400 font-semibold text-xs md:text-lg">Certification</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-2 md:mb-4">
            Professional Certificate
          </h2>
          <p className="text-xs sm:text-base md:text-lg text-indigo-200 max-w-2xl mx-auto px-2">
            Recognized certification from Tech Prayoga validating professional expertise and skills
          </p>
        </div>

        {/* Certificate Document */}
        <div className="flex-1 flex justify-center overflow-hidden min-h-0">
          <div className="w-full max-w-3xl max-h-full overflow-hidden">
            <div
              id="certificate-scroll"
              className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 p-4 sm:p-6 md:p-8 lg:p-12 rounded-lg md:rounded-2xl shadow-2xl border-2 md:border-4 border-double border-amber-700/30 slide-in-up relative overflow-y-auto h-full flex flex-col justify-between scrollbar-hide"
            >
              {/* Decorative Background Pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-indigo-400 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-blue-400 rounded-full blur-3xl" />
              </div>

              {/* Decorative Corners */}
              <div className="absolute top-3 left-3 md:top-6 md:left-6 w-6 h-6 md:w-12 md:h-12 border-t-2 md:border-t-4 border-l-2 md:border-l-4 border-amber-700/40" />
              <div className="absolute top-3 right-3 md:top-6 md:right-6 w-6 h-6 md:w-12 md:h-12 border-t-2 md:border-t-4 border-r-2 md:border-r-4 border-amber-700/40" />
              <div className="absolute bottom-3 left-3 md:bottom-6 md:left-6 w-6 h-6 md:w-12 md:h-12 border-b-2 md:border-b-4 border-l-2 md:border-l-4 border-amber-700/40" />
              <div className="absolute bottom-3 right-3 md:bottom-6 md:right-6 w-6 h-6 md:w-12 md:h-12 border-b-2 md:border-b-4 border-r-2 md:border-r-4 border-amber-700/40" />

              {/* Content */}
              <div className="relative z-10 text-center overflow-y-auto max-h-full scrollbar-hide">
                {/* Header */}
                <div className="mb-3 md:mb-8">
                  <div className="w-12 h-12 md:w-20 md:h-20 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto mb-2 md:mb-4 flex items-center justify-center shadow-lg">
                    <Award className="w-6 h-6 md:w-10 md:h-10 text-white" />
                  </div>
                  <h1 className="text-lg sm:text-2xl md:text-4xl lg:text-5xl font-bold text-amber-900 mb-1 md:mb-2 tracking-wide">
                    Certificate of Completion
                  </h1>
                  <div className="h-0.5 md:h-1 w-20 md:w-32 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto rounded-full" />
                </div>

                {/* Main Text */}
                <div className="my-4 md:my-8">
                  <p className="text-xs md:text-lg text-slate-700 mb-2 md:mb-4 font-semibold">This certifies that</p>
                  <h2 className="text-base sm:text-2xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 md:mb-6 tracking-wide underline decoration-amber-700/30 decoration-1 md:decoration-2 underline-offset-2 md:underline-offset-4">
                    {certificate.name}
                  </h2>
                  <p className="text-xs md:text-lg text-slate-700 mb-1 md:mb-2">has successfully completed the course</p>
                  <p className="text-sm sm:text-xl md:text-2xl lg:text-3xl font-bold text-indigo-700 mb-3 md:mb-8 italic">
                    {certificate.course}
                  </p>
                </div>

                {/* Details */}
                <div className="grid grid-cols-3 gap-2 md:gap-8 my-4 md:my-8 border-t-2 border-b-2 border-amber-700/20 py-3 md:py-8">
                  <div>
                    <p className="text-xs text-slate-600 font-semibold mb-1 md:mb-2">FROM</p>
                    <p className="text-xs md:text-lg font-bold text-slate-900">
                      {formatDate(certificate.fromDate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 font-semibold mb-1 md:mb-2">CERT ID</p>
                    <p className="text-xs md:text-lg font-bold text-indigo-600 font-mono line-clamp-1">
                      {certificate.certId}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-600 font-semibold mb-1 md:mb-2">TO</p>
                    <p className="text-xs md:text-lg font-bold text-slate-900">
                      {formatDate(certificate.toDate)}
                    </p>
                  </div>
                </div>

                {/* Signature Line */}
                <div className="mt-3 md:mt-8">
                  <p className="text-slate-600 text-xs md:text-sm mb-4 md:mb-8">Authorized by</p>
                  <div className="inline-block">
                    <p className="text-lg md:text-2xl font-bold text-indigo-700 mb-1">Tech Prayoga</p>
                    <div className="h-0.5 md:h-1 w-32 md:w-48 bg-slate-400" />
                    <p className="text-xs text-slate-600 mt-1 md:mt-2">Professional Development Institute</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-3 md:mt-8 pt-2 md:pt-6 border-t border-slate-300">
                  <p className="text-xs text-slate-500">
                    This certificate is awarded in recognition of professional achievement and dedication
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-2 md:gap-4 pb-4 md:pb-6">
          {[
            { label: "Certificates Issued", value: "2,450+" },
            { label: "Active Participants", value: "1,200+" },
            { label: "Success Rate", value: "98.5%" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{ animationDelay: `${i * 0.1}s` }}
              className="slide-in-up text-center p-2 md:p-6 rounded-lg md:rounded-xl bg-indigo-600/10 border border-indigo-500/30 hover:border-indigo-400/80 transition-all duration-300"
            >
              <p className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold text-indigo-400 mb-1 md:mb-2">{stat.value}</p>
              <p className="text-xs sm:text-sm md:text-base text-indigo-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
