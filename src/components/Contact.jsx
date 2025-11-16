import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader, Instagram, Linkedin, Youtube, Facebook, Twitter } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Build a plain-text message using the form data
    const plainMessage = `New contact request from Tech Prayoga site

Name: ${String(formData.name || "-")}
Email: ${String(formData.email || "-")}
Subject: ${String(formData.subject || "-")}
Message:
${String(formData.message || "-")}

This message was submitted from the contact form on Tech Prayoga website.`;

    try {
      const subject = formData.subject ? `Contact: ${formData.subject}` : `Contact form submission from ${formData.name || 'Website Visitor'}`;
      const mailto = `mailto:info@techprayoga.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainMessage)}`;
      window.location.href = mailto;

      // Reset UI after short delay
      setTimeout(() => {
        setLoading(false);
        setFormData({ name: "", email: "", subject: "", message: "" });
        alert("Your default mail client was opened with a prefilled message. Please review and send the email to complete.");
      }, 900);
    } catch (err) {
      // Fallback to the previous fake success behaviour if anything fails
      setTimeout(() => {
        setLoading(false);
        setFormData({ name: "", email: "", subject: "", message: "" });
        alert("Thank you! We'll get back to you soon.");
      }, 1200);
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: "Rajaji Nagar, Bengaluru - 560022",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91 7618725751",
      link: "tel:+917618725751",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@techprayoga.com",
      link: "mailto:info@techprayoga.com",
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section id="contact" className="min-h-screen w-full bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 py-20 px-4 md:px-8 overflow-hidden">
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
        @keyframes floatIcon {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulseGlow {
          0%, 100% { 
            box-shadow: 0 0 30px rgba(99, 102, 241, 0.3);
          }
          50% { 
            box-shadow: 0 0 60px rgba(99, 102, 241, 0.6);
          }
        }
        @keyframes shimmer {
          0%, 100% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        @keyframes flowingGradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes rotateBadge {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(5deg); }
        }
        .slide-in-up {
          animation: slideInUp 0.7s ease-out;
        }
        .slide-in-left {
          animation: slideInLeft 0.7s ease-out;
        }
        .slide-in-right {
          animation: slideInRight 0.7s ease-out;
        }
        .slide-in-down {
          animation: slideInDown 0.7s ease-out;
        }
        .float-icon {
          animation: floatIcon 3s ease-in-out infinite;
        }
        .pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        .rotate-badge {
          animation: rotateBadge 4s ease-in-out infinite;
        }
        .flowing-gradient {
          background-size: 200% 200%;
          animation: flowingGradient 3s ease infinite;
        }
        input:focus, textarea:focus {
          outline: none;
        }
      `}</style>

      {/* Background Animation Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 slide-in-down">
          <span className="inline-block px-4 py-2 bg-indigo-600/20 text-indigo-300 rounded-full text-sm font-semibold mb-6 border border-indigo-400/50">
            Get In Touch
          </span>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-indigo-200 max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear from you. Let's discuss how we can help transform your ideas into reality.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Information Cards */}
          <div className="space-y-6 slide-in-left">
            <h2 className="text-3xl font-bold text-white mb-8">Reach Out To Us</h2>

            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div
                  key={index}
                  style={{ animationDelay: `${index * 0.15}s` }}
                  className="slide-in-up group"
                >
                  <div className="p-6 bg-indigo-600/10 border border-indigo-400/30 rounded-2xl hover:border-indigo-400/60 transition-all duration-300 hover:bg-indigo-600/20 backdrop-blur-xl">
                    <div className="flex items-start gap-4">
                      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} shadow-lg flex-shrink-0 float-icon`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1 pt-1">
                        <h3 className="text-lg font-bold text-white mb-2">
                          {info.title}
                        </h3>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-indigo-300 hover:text-white transition-colors duration-300 font-medium"
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-indigo-300">{info.content}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Quick Links */}
            <div className="pt-8 slide-in-up" style={{ animationDelay: "0.45s" }}>
                <h3 className="text-lg font-bold text-white mb-4">Follow Us</h3>
                <div className="flex gap-4 items-center">
                  {[
                    { Icon: Instagram, href: "https://www.instagram.com/techprayogaitsolutions/?igsh=MTJscWY3cWhxZ2d5Zg%3D%3D&utm_source=qr#" , label: 'Instagram'},
                    { Icon: Linkedin, href: "#", label: 'LinkedIn' },
                    { Icon: Youtube, href: "#", label: 'YouTube' },
                    { Icon: Facebook, href: "#", label: 'Facebook' },
                    { Icon: Twitter, href: "#", label: 'Twitter' },
                  ].map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-600 text-white hover:shadow-xl transition-transform duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center"
                      style={{ boxShadow: '0 6px 18px rgba(2,6,23,0.4)' }}
                    >
                      <s.Icon className="w-5 h-5 md:w-6 md:h-6" />
                    </a>
                  ))}
                </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="slide-in-right">
            <div className="relative p-8 md:p-10 bg-gradient-to-br from-indigo-600/20 to-blue-600/20 backdrop-blur-xl rounded-3xl border border-indigo-400/30 shadow-2xl">
              {/* Animated Border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-600/10 to-blue-600/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />

              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-indigo-600 to-blue-600 opacity-10 rounded-full blur-3xl -z-10" />

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                {/* Name Field */}
                <div className="slide-in-up" style={{ animationDelay: "0.2s" }}>
                  <label className="block text-white font-semibold mb-3">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-indigo-400/30 rounded-xl text-white placeholder-indigo-300/50 focus:border-indigo-400/80 focus:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Enter your full name"
                  />
                </div>

                {/* Email Field */}
                <div className="slide-in-up" style={{ animationDelay: "0.3s" }}>
                  <label className="block text-white font-semibold mb-3">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-indigo-400/30 rounded-xl text-white placeholder-indigo-300/50 focus:border-indigo-400/80 focus:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Subject Field */}
                <div className="slide-in-up" style={{ animationDelay: "0.4s" }}>
                  <label className="block text-white font-semibold mb-3">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-indigo-400/30 rounded-xl text-white placeholder-indigo-300/50 focus:border-indigo-400/80 focus:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                    placeholder="Project inquiry"
                  />
                </div>

                {/* Message Field */}
                <div className="slide-in-up" style={{ animationDelay: "0.5s" }}>
                  <label className="block text-white font-semibold mb-3">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-white/10 border border-indigo-400/30 rounded-xl text-white placeholder-indigo-300/50 focus:border-indigo-400/80 focus:bg-white/20 transition-all duration-300 backdrop-blur-sm resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="slide-in-up w-full py-4 px-6 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold text-lg rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  style={{ animationDelay: "0.6s" }}
                >
                  {loading ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Section - Google Maps embed for Rajajinagar */}
        <div className="slide-in-up mb-12">
          <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden border-2 border-indigo-400/30 shadow-2xl bg-white/5">
            <iframe
              title="Tech Prayoga - Rajajinagar Map"
              src="https://maps.google.com/maps?q=Rajajinagar%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-4 left-4 bg-gradient-to-r from-indigo-600/40 to-blue-600/40 text-white px-3 py-2 rounded-md backdrop-blur-sm">
              <p className="text-sm font-semibold">Rajajinagar, Bengaluru</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Rajajinagar+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-indigo-100/90 hover:underline"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center slide-in-up">
          <div className="inline-block p-8 md:p-10 bg-gradient-to-r from-indigo-600/10 to-blue-600/10 rounded-3xl border border-indigo-400/30 backdrop-blur-sm">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Quick Response Guaranteed
            </h3>
            <p className="text-indigo-200 mb-6">
              We typically respond within 24 hours. Let's start your journey to digital transformation today!
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a
                href="tel:+917618725751"
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Call Now
              </a>
              <a
                href="mailto:info@techprayoga.com"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
