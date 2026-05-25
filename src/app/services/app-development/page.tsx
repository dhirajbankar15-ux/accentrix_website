"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Smartphone, ArrowRight, CheckCircle2, Apple, Layers, Cpu, Globe, Shield, Menu, X } from "lucide-react";

export default function AppDevelopmentPage() {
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

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-3 bg-zinc-900/80 rounded-xl text-[#00e5bc]">
                <Smartphone size={24} />
              </div>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Mobile Solutions</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">
              App Development
            </h1>
            <p className="text-xl text-zinc-400 font-light max-w-3xl mx-auto">
              Native and cross-platform mobile applications built for performance and user experience
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-6 mb-16"
          >
            <div className="p-8 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
              <Apple className="text-[#00e5bc]" size={28} />
              <h3 className="text-lg font-bold uppercase tracking-wider">iOS Development</h3>
              <p className="text-zinc-400 text-sm font-light leading-relaxed">Native iOS apps with Swift and SwiftUI for optimal performance on Apple devices.</p>
            </div>
            <div className="p-8 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
              <Smartphone className="text-[#00e5bc]" size={28} />
              <h3 className="text-lg font-bold uppercase tracking-wider">Android Development</h3>
              <p className="text-zinc-400 text-sm font-light leading-relaxed">Native Android apps with Kotlin and Jetpack Compose for the best Android experience.</p>
            </div>
            <div className="p-8 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
              <Layers className="text-[#00e5bc]" size={28} />
              <h3 className="text-lg font-bold uppercase tracking-wider">Cross-Platform</h3>
              <p className="text-zinc-400 text-sm font-light leading-relaxed">React Native and Flutter for cost-effective multi-platform solutions.</p>
            </div>
          </motion.div>

          {/* Services List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-black uppercase tracking-tight mb-8 text-center">Development Services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
                <Cpu className="text-[#00e5bc]" size={24} />
                <h3 className="text-base font-bold uppercase tracking-wider">Custom App Development</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">Bespoke mobile applications tailored to your specific business requirements.</p>
              </div>
              <div className="p-6 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
                <Globe className="text-[#00e5bc]" size={24} />
                <h3 className="text-base font-bold uppercase tracking-wider">API Integration</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">Seamless integration with third-party services and backend systems.</p>
              </div>
              <div className="p-6 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
                <Shield className="text-[#00e5bc]" size={24} />
                <h3 className="text-base font-bold uppercase tracking-wider">App Security</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">Enterprise-grade security with encryption and secure authentication.</p>
              </div>
              <div className="p-6 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
                <Smartphone className="text-[#00e5bc]" size={24} />
                <h3 className="text-base font-bold uppercase tracking-wider">UI/UX Design</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">Intuitive and beautiful interfaces designed for optimal user engagement.</p>
              </div>
            </div>
          </motion.div>

          {/* Benefits Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-black uppercase tracking-tight mb-8 text-center">Why Choose Us</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Native performance with modern frameworks",
                "Cross-platform expertise for cost efficiency",
                "App Store and Play Store deployment",
                "Continuous updates and maintenance support",
                "Real-time analytics and crash reporting",
                "Scalable architecture for future growth"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-black/40 border border-white/5">
                  <CheckCircle2 className="text-[#00e5bc]" size={20} />
                  <span className="text-sm font-light">{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center"
          >
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00e5bc] text-black font-black uppercase tracking-widest text-sm rounded-lg hover:bg-[#00d4a8] transition-colors"
            >
              Build Your App <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
