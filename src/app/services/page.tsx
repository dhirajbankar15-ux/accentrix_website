"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Code, TrendingUp, Smartphone, ArrowRight, Menu, X } from "lucide-react";

const services = [
  {
    id: "website-development",
    name: "Website Development",
    icon: Code,
    desc: "Custom web solutions with cutting-edge technologies",
    link: "/services/website-development"
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    icon: TrendingUp,
    desc: "Data-driven strategies to maximize your online presence",
    link: "/services/digital-marketing"
  },
  {
    id: "app-development",
    name: "App Development",
    icon: Smartphone,
    desc: "Native and cross-platform mobile applications",
    link: "/services/app-development"
  }
];

export default function ServicesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <main className="relative bg-[#020304] text-white min-h-screen font-sans overflow-x-hidden selection:bg-[#00e5bc] selection:text-black">
      {/* Global Top Operations Bar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md border-b border-white/[0.02] bg-[#020304]/30">
        <div className="flex items-center gap-2.5 cursor-pointer font-black tracking-[0.3em] uppercase text-sm">
          <div className="relative w-6 h-6">
            <Image src="/logo.png" alt="Accentrix Logo" fill className="object-contain" />
          </div>
          ACCENTRIX
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold">
          <a href="/" className="hover:text-[#00e5bc] transition-colors">Home</a>
          <a href="/products/leads-thru" className="hover:text-[#00e5bc] transition-colors">Leads Thru</a>
          <a href="/products/dial-x" className="hover:text-[#00e5bc] transition-colors">Dial X</a>
          <a href="/products/accentrix-crm" className="hover:text-[#00e5bc] transition-colors">CRM</a>
          <a href="/products/ai-voice-core" className="hover:text-[#00e5bc] transition-colors">AI Voice</a>
          <a href="/products/project-hr-matrix" className="hover:text-[#00e5bc] transition-colors">PMS/HRMS</a>
          <a href="/services" className="text-[#00e5bc]">Services</a>
          <a href="/projects" className="hover:text-[#00e5bc] transition-colors">Projects</a>
          <a href="/contact" className="hover:text-[#00e5bc] transition-colors">Contact</a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[72px] left-0 w-full z-40 bg-[#020304]/95 backdrop-blur-md border-b border-white/[0.02] md:hidden"
          >
            <div className="flex flex-col p-6 gap-4 text-[12px] font-mono uppercase tracking-widest text-zinc-400 font-bold">
              <a href="/" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="/products/leads-thru" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Leads Thru</a>
              <a href="/products/dial-x" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Dial X</a>
              <a href="/products/accentrix-crm" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>CRM</a>
              <a href="/products/ai-voice-core" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>AI Voice</a>
              <a href="/products/project-hr-matrix" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>PMS/HRMS</a>
              <a href="/services" className="text-[#00e5bc]" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="/projects" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Projects</a>
              <a href="/contact" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Services Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">
              Our Services
            </h1>
            <p className="text-xl text-zinc-400 font-light max-w-3xl mx-auto">
              Comprehensive digital solutions tailored to elevate your business
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-8"
          >
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <a key={service.id} href={service.link}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    className="p-8 rounded-2xl bg-zinc-950 border border-white/5 space-y-6 hover:border-[#00e5bc]/30 transition-all duration-300 cursor-pointer group"
                  >
                    <div className="p-4 bg-zinc-900/80 rounded-xl text-[#00e5bc] w-fit group-hover:scale-110 transition-transform">
                      <Icon size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold uppercase tracking-wider mb-2">{service.name}</h3>
                      <p className="text-zinc-400 text-sm font-light leading-relaxed">{service.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 text-[#00e5bc] text-sm font-bold uppercase tracking-wider">
                      Learn More <ArrowRight size={16} />
                    </div>
                  </motion.div>
                </a>
              );
            })}
          </motion.div>
        </div>
      </section>
    </main>
  );
}
