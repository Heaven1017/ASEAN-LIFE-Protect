import React from "react";
import { ShieldCheck, HeartHandshake, Globe2, Phone, Mail, MapPin, CheckCircle2, Users, Plane, Home } from "lucide-react";
import { motion } from "framer-motion";

export default function ASEANLifeProtectThailand() {
  const services = [
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Life Protection",
      text: "Insurance support designed to help secure your family’s future while you work abroad.",
    },
    {
      icon: <HeartHandshake className="w-8 h-8" />,
      title: "OFW Assistance",
      text: "Friendly guidance for Filipinos in Thailand who want simple and reliable protection.",
    },
    {
      icon: <Plane className="w-8 h-8" />,
      title: "Travel & Accident Cover",
      text: "Protection for unexpected situations while living, working, or traveling across ASEAN.",
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Family Security",
      text: "Plans focused on peace of mind for your loved ones back home and abroad.",
    },
  ];

  const benefits = [
    "OFW-focused insurance guidance",
    "Friendly Tagalog and English support",
    "Simple explanation of plans and benefits",
    "Thailand and ASEAN-minded protection",
    "Family-centered financial security",
    "Free consultation for interested clients",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-blue-900 flex items-center justify-center text-yellow-400 shadow-md">
              <Globe2 className="w-7 h-7" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-wide">ASEAN LIFE PROTECT</h1>
              <p className="text-xs text-slate-500">Thailand OFW Insurance</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
            <a href="#services" className="hover:text-blue-900">Services</a>
            <a href="#about" className="hover:text-blue-900">About</a>
            <a href="#benefits" className="hover:text-blue-900">Benefits</a>
            <a href="#contact" className="hover:text-blue-900">Contact</a>
          </nav>
          <a href="#contact" className="hidden sm:inline-flex bg-blue-900 text-white px-5 py-2.5 rounded-full font-semibold shadow hover:bg-blue-800 transition">
            Free Consultation
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#facc15,_transparent_30%),radial-gradient(circle_at_bottom_left,_#38bdf8,_transparent_25%)]" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm mb-6">
              <ShieldCheck className="w-4 h-4 text-yellow-300" /> OFW-Focused Protection in Thailand
            </p>
            <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Protecting Every <span className="text-yellow-300">OFW Dream</span>
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
              ASEAN Life Protect Thailand helps Filipino workers and families find trusted insurance solutions with care, clarity, and compassion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-yellow-400 text-blue-950 px-7 py-4 rounded-full font-bold shadow-lg hover:bg-yellow-300 transition text-center">
                Message Us Today
              </a>
              <a href="#services" className="bg-white/10 border border-white/30 px-7 py-4 rounded-full font-bold hover:bg-white/20 transition text-center">
                View Services
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="bg-white/10 border border-white/20 rounded-[2rem] p-8 shadow-2xl backdrop-blur">
            <div className="bg-white text-slate-900 rounded-[1.5rem] p-8 shadow-xl">
              <div className="w-20 h-20 rounded-full bg-blue-900 text-yellow-400 flex items-center justify-center mb-6">
                <Users className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Kasama Mo Kahit Malayo Ka</h3>
              <p className="text-slate-600 mb-6">
                For every hardworking kabayan in Thailand, we provide guidance that helps protect what matters most: life, family, and future.
              </p>
              <div className="space-y-3">
                {benefits.slice(0, 4).map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-blue-800" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-blue-900 font-bold uppercase tracking-wider text-sm">Our Services</p>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-3 mb-5">Simple protection for OFWs and families</h2>
          <p className="text-slate-600 text-lg">We make insurance easier to understand for Filipinos living and working in Thailand.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.title} className="bg-white rounded-3xl p-7 shadow-sm border border-slate-200 hover:shadow-xl transition">
              <div className="w-14 h-14 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center mb-5">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-[2rem] bg-gradient-to-br from-blue-900 to-slate-900 text-white p-10 shadow-xl">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-5">Global Protection, Filipino Heart</h2>
            <p className="text-blue-100 leading-relaxed mb-6">
              ASEAN Life Protect Thailand is built for kabayans who work hard abroad and want peace of mind for themselves and their families.
            </p>
            <p className="text-blue-100 leading-relaxed">
              Our goal is to guide you with clear, friendly, and honest insurance information so you can choose protection with confidence.
            </p>
          </div>
          <div>
            <p className="text-blue-900 font-bold uppercase tracking-wider text-sm">Why Choose Us</p>
            <h2 className="text-3xl md:text-5xl font-extrabold mt-3 mb-6">Care beyond borders</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              We understand the heart of every OFW: working far from home, sacrificing for family, and building a better tomorrow.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((item) => (
                <div key={item} className="flex items-start gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-blue-900 mt-0.5" />
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-yellow-400 rounded-[2rem] p-8 md:p-14 grid md:grid-cols-3 gap-8 items-center shadow-xl">
          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-5xl font-extrabold text-blue-950 mb-4">Ready to protect your future?</h2>
            <p className="text-blue-950/80 text-lg leading-relaxed">
              Start with a free consultation. Ask questions, compare options, and understand what protection is right for you and your family.
            </p>
          </div>
          <div className="md:text-right">
            <a href="#contact" className="inline-flex bg-blue-950 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-blue-900 transition">
              Get Started
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-yellow-300 font-bold uppercase tracking-wider text-sm">Our Promise</p>
          <h2 className="text-3xl md:text-5xl font-extrabold mt-3 mb-6">Secure Ka, Panatag ang Pamilya</h2>
          <p className="max-w-3xl mx-auto text-slate-300 text-lg leading-relaxed">
            We believe every Filipino abroad deserves guidance, protection, and peace of mind. Your sacrifice deserves a safer future.
          </p>
        </div>
      </section>

      <section id="contact" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-blue-900 font-bold uppercase tracking-wider text-sm">Contact Us</p>
            <h2 className="text-3xl md:text-5xl font-extrabold mt-3 mb-6">Message us for a free consultation</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              We are ready to help kabayans in Thailand understand insurance options for life, accident, family protection, and future planning.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center"><Phone className="w-6 h-6" /></div>
                <div>
                  <p className="font-bold">Phone / WhatsApp</p>
                  <p className="text-slate-600">+66 XX XXX XXXX</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center"><Mail className="w-6 h-6" /></div>
                <div>
                  <p className="font-bold">Email</p>
                  <p className="text-slate-600">aseanlifeprotect@email.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-900 text-yellow-400 flex items-center justify-center"><MapPin className="w-6 h-6" /></div>
                <div>
                  <p className="font-bold">Location</p>
                  <p className="text-slate-600">Thailand & ASEAN</p>
                </div>
              </div>
            </div>
          </div>

          <form className="bg-slate-50 rounded-[2rem] p-8 border border-slate-200 shadow-sm">
            <label className="block mb-4">
              <span className="block font-semibold mb-2">Full Name</span>
              <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900" placeholder="Your name" />
            </label>
            <label className="block mb-4">
              <span className="block font-semibold mb-2">Contact Number</span>
              <input className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900" placeholder="Phone / WhatsApp" />
            </label>
            <label className="block mb-4">
              <span className="block font-semibold mb-2">Service Interested In</span>
              <select className="w-full rounded-2xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-900">
                <option>Life Protection</option>
                <option>Accident Insurance</option>
                <option>Family Protection</option>
                <option>OFW Assistance</option>
              </select>
            </label>
            <label className="block mb-6">
              <span className="block font-semibold mb-2">Message</span>
              <textarea className="w-full rounded-2xl border border-slate-300 px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-900" placeholder="How can we help you?" />
            </label>
            <button type="button" className="w-full bg-blue-900 text-white rounded-full px-6 py-4 font-bold shadow-lg hover:bg-blue-800 transition">
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-blue-950 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-bold">ASEAN LIFE PROTECT Thailand</p>
          <p className="text-blue-200 text-sm">Protecting Every OFW Dream</p>
        </div>
      </footer>
    </div>
  );
}
