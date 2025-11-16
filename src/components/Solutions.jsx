import React from "react";
import { Award, Trophy, CheckCircle } from "lucide-react";

export default function Solutions() {

  const certificates = [
    {
      id: 1,
      name: "Hemanth G",
      course: "Advanced Web Development",
      fromDate: new Date(2024, 0, 15),
      toDate: new Date(2024, 5, 30),
      certId: `TECH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      grade: "A+",
      skills: [
        "React.js",
        "Node.js",
        "Database Design",
        ".NET Core",
        "Web API",
        "Entity Framework",
        "AngularJS",
        "Microservices",
        "Azure Cloud Services",
      ],
    },
    {
      id: 2,
      name: "Rajesh Kumar",
      course: "Full Stack Development",
      fromDate: new Date(2023, 6, 10),
      toDate: new Date(2024, 3, 15),
      certId: `TECH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      grade: "A",
      skills: ["Frontend", "Backend", "Deployment"],
    },
    {
      id: 3,
      name: "Priya Singh",
      course: "AI & Machine Learning",
      fromDate: new Date(2024, 2, 1),
      toDate: new Date(2024, 7, 30),
      certId: `TECH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      grade: "A+",
      skills: ["Python", "TensorFlow", "Data Analysis"],
    },
    {
      id: 4,
      name: "Arun Patel",
      course: "Mobile App Development",
      fromDate: new Date(2023, 11, 1),
      toDate: new Date(2024, 5, 30),
      certId: `TECH-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      grade: "A",
      skills: ["React Native", "iOS", "Android"],
    },
  ];

  const currentCert = certificates[0];

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section id="solutions" className="min-h-screen w-full bg-gradient-to-br from-blue-950 via-indigo-900 to-slate-950 py-20 px-4 md:px-8 overflow-hidden">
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
        @keyframes shimmer {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.7); }
          70% { box-shadow: 0 0 0 20px rgba(99, 102, 241, 0); }
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .animate-float-slow-2 {
          animation: floatSlow2 8s ease-in-out infinite;
        }
        .slide-in-down {
          animation: slideInDown 0.6s ease-out;
        }
        .slide-in-up {
          animation: slideInUp 0.6s ease-out;
        }
        .slide-in-left {
          animation: slideInLeft 0.6s ease-out;
        }
        .slide-in-right {
          animation: slideInRight 0.6s ease-out;
        }
        .border-glow {
          animation: borderGlow 3s ease-in-out infinite;
        }
        .rotate-badge {
          animation: rotateBadge 4s ease-in-out infinite;
        }
        .pulse-glow {
          animation: pulseGlow 2s infinite;
        }
        .cert-card:hover {
          transform: translateY(-5px);
        }
      `}</style>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16 slide-in-down">
          <div className="inline-flex items-center gap-2 md:gap-3 mb-3 md:mb-6">
            <Award className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 rotate-badge" />
            <span className="text-yellow-400 font-semibold text-xs md:text-lg">Certifications</span>
          </div>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent mb-3 sm:mb-4 leading-tight">
            Professional Certificates
          </h2>
          <p className="text-xs sm:text-sm md:text-lg text-indigo-200 max-w-2xl mx-auto px-2 leading-relaxed">
            Recognized certifications from Tech Prayoga validating professional expertise and industry-standard skills
          </p>
        </div>

        {/* Main Certificate Display */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:gap-8 mb-10 sm:mb-12 md:mb-16">
          {/* Certificate Card */}
          <div className="slide-in-left">
            <div className="relative h-full">
              {/* Animated Border Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600 rounded-2xl md:rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 border-glow" />

              {/* Certificate Content */}
              <div className="relative p-4 sm:p-6 md:p-10 rounded-2xl md:rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 shadow-2xl">
                {/* Decorative Corners */}
                <div className="absolute top-3 left-3 md:top-6 md:left-6 w-6 h-6 md:w-10 md:h-10 border-t-2 md:border-t-3 border-l-2 md:border-l-3 border-amber-700/40" />
                <div className="absolute top-3 right-3 md:top-6 md:right-6 w-6 h-6 md:w-10 md:h-10 border-t-2 md:border-t-3 border-r-2 md:border-r-3 border-amber-700/40" />
                <div className="absolute bottom-3 left-3 md:bottom-6 md:left-6 w-6 h-6 md:w-10 md:h-10 border-b-2 md:border-b-3 border-l-2 md:border-l-3 border-amber-700/40" />
                <div className="absolute bottom-3 right-3 md:bottom-6 md:right-6 w-6 h-6 md:w-10 md:h-10 border-b-2 md:border-b-3 border-r-2 md:border-r-3 border-amber-700/40" />

                {/* Content */}
                <div className="relative z-10 text-center space-y-4 sm:space-y-6 md:space-y-8">
                  {/* Header */}
                  <div>
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto mb-2 md:mb-4 flex items-center justify-center shadow-lg pulse-glow">
                      <Award className="w-6 h-6 md:w-8 md:h-8 text-white" />
                    </div>
                    <h1 className="text-base sm:text-xl md:text-3xl lg:text-4xl font-bold text-amber-900 tracking-wide">
                      Certificate of Completion
                    </h1>
                    <div className="h-0.5 md:h-1 w-16 md:w-24 bg-gradient-to-r from-indigo-600 to-blue-600 mx-auto rounded-full mt-3" />
                  </div>

                  {/* Main Content */}
                  <div className="space-y-2 sm:space-y-3 md:space-y-4">
                    <p className="text-xs md:text-base text-slate-700 font-semibold">This certifies that</p>
                    <h2 className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-bold text-slate-900 underline decoration-amber-700/30 decoration-1 md:decoration-2 underline-offset-2 md:underline-offset-4">
                      {currentCert.name}
                    </h2>
                    <p className="text-xs md:text-sm text-slate-700">has successfully completed the course</p>
                    <p className="text-sm sm:text-base md:text-xl lg:text-2xl font-bold text-indigo-700 italic">
                      {currentCert.course}
                    </p>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-3 gap-2 md:gap-4 border-t-2 border-b-2 border-amber-700/20 py-3 md:py-6">
                    <div>
                      <p className="text-xs text-slate-600 font-semibold mb-1 md:mb-2">FROM</p>
                      <p className="text-xs md:text-sm font-bold text-slate-900">
                        {formatDate(currentCert.fromDate)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 font-semibold mb-1 md:mb-2">GRADE</p>
                      <p className="text-xs md:text-sm font-bold text-indigo-600 bg-indigo-100/50 px-2 py-1 rounded inline-block">
                        {currentCert.grade}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 font-semibold mb-1 md:mb-2">TO</p>
                      <p className="text-xs md:text-sm font-bold text-slate-900">
                        {formatDate(currentCert.toDate)}
                      </p>
                    </div>
                  </div>

                  {/* Certificate ID */}
                  <div>
                    <p className="text-xs text-slate-600 font-semibold mb-1 md:mb-2">Certificate ID</p>
                    <p className="text-xs md:text-sm font-mono text-indigo-600 bg-indigo-100/50 px-3 py-2 rounded inline-block">
                      {currentCert.certId}
                    </p>
                  </div>

                  {/* Signature */}
                  <div className="pt-2 md:pt-4">
                    <p className="text-slate-600 text-xs md:text-sm mb-2 md:mb-3">Authorized by</p>
                    <p className="text-base md:text-xl font-bold text-indigo-700">Tech Prayoga</p>
                    <div className="h-0.5 md:h-1 w-24 md:w-32 bg-slate-400 mx-auto mt-1 md:mt-2" />
                    <p className="text-xs text-slate-600 mt-1 md:mt-2">Professional Development Institute</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Display */}
        <div className="mb-10 sm:mb-12 md:mb-16 slide-in-up">
          <h3 className="text-base md:text-xl font-bold text-indigo-100 mb-4">Key Skills Acquired</h3>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {currentCert.skills.map((skill, i) => (
              <div
                key={i}
                className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-indigo-600/20 to-blue-600/20 border border-indigo-400/50 text-xs sm:text-sm text-indigo-200 font-semibold hover:border-indigo-400 transition-all"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {[
            { icon: Award, label: "Certificates Issued", value: "5+", color: "from-yellow-600 to-amber-600" },
            { icon: Trophy, label: "Success Rate", value: "98.5%", color: "from-green-600 to-emerald-600" },
            { icon: CheckCircle, label: "Active Participants", value: "10+", color: "from-indigo-600 to-blue-600" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                style={{ animationDelay: `${i * 0.1}s` }}
                className="slide-in-up text-center p-4 sm:p-6 rounded-lg md:rounded-xl bg-white/10 border border-indigo-400/30 hover:border-indigo-400/80 transition-all duration-300 hover:bg-white/20"
              >
                <div className={`inline-block p-2 md:p-3 rounded-lg bg-gradient-to-r ${stat.color} mb-2 md:mb-3`}>
                  <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <p className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold text-indigo-300 mb-1 md:mb-2">{stat.value}</p>
                <p className="text-xs sm:text-sm text-indigo-200">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
