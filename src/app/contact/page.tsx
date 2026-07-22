"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Phone, Mail, Building2, User, Briefcase, Zap, Menu, X } from "lucide-react";

const clientTypes = [
  { id: "enterprise", name: "Enterprise", icon: Building2, desc: "Large-scale organizations" },
  { id: "startup", name: "Startup", icon: Zap, desc: "Growing businesses" },
  { id: "individual", name: "Individual", icon: User, desc: "Personal projects" },
  { id: "agency", name: "Agency", icon: Briefcase, desc: "Marketing agencies" }
];

const LinkedInIcon = ({ className, size }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const InstagramIcon = ({ className, size }: { className?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

export default function ContactPage() {
  const [selectedClient, setSelectedClient] = useState("enterprise");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", { clientType: selectedClient, ...formData });
    alert(`Thank you! We'll call you back for ${clientTypes.find(c => c.id === selectedClient)?.name} inquiry.`);
  };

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
          <a href="/services" className="hover:text-[#00e5bc] transition-colors">Services</a>
          <a href="/projects" className="hover:text-[#00e5bc] transition-colors">Projects</a>
          <a href="/contact" className="text-[#00e5bc]">Contact</a>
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
              <a href="/services" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="/projects" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Projects</a>
              <a href="/contact" className="text-[#00e5bc]" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter uppercase mb-4">
              Request Callback
            </h1>
            <p className="text-zinc-400 text-xs sm:text-sm font-light">
              Select your client type and we'll get back to you within 24 hours
            </p>
          </motion.div>

          {/* Client Type Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {clientTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedClient(type.id)}
                    className={`p-3 sm:p-4 rounded-xl border transition-all duration-300 ${
                      selectedClient === type.id
                        ? "border-[#00e5bc] bg-[#00e5bc]/10"
                        : "border-white/10 bg-black/40 hover:border-white/20"
                    }`}
                  >
                    <Icon size={20} className={`mx-auto mb-2 ${selectedClient === type.id ? "text-[#00e5bc]" : "text-zinc-500"}`} />
                    <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-1">{type.name}</div>
                    <div className="text-[9px] sm:text-[10px] text-zinc-500">{type.desc}</div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-[#00e5bc] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-[#00e5bc] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-[#00e5bc] transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Company Name</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-[#00e5bc] transition-colors"
                    placeholder="Your Company"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Message</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-black/60 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-[#00e5bc] transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#00e5bc] text-black font-black uppercase tracking-widest text-sm rounded-lg hover:bg-[#00d4a8] transition-colors"
              >
                Request Callback
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 pt-12 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6 md:gap-8 text-center"
          >
            <div className="space-y-2">
              <Phone className="mx-auto text-[#00e5bc]" size={20} />
              <div className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-zinc-500">Phone</div>
              <div className="text-xs sm:text-sm font-bold">020-45302529</div>
            </div>
            <div className="space-y-2">
              <Mail className="mx-auto text-[#00e5bc]" size={20} />
              <div className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-zinc-500">Email</div>
              <div className="text-xs sm:text-sm font-bold break-all">info@accentrixai.com</div>
            </div>
            <div className="space-y-2">
              <Building2 className="mx-auto text-[#00e5bc]" size={20} />
              <div className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-zinc-500">Location</div>
              <div className="text-[10px] sm:text-sm font-bold leading-tight">A-6070 H wing<br />solitaire business hub<br />vimannagar pune 411014</div>
            </div>
            <div className="space-y-2">
              <a href="https://www.linkedin.com/company/accentrix-ai/" target="_blank" rel="noopener noreferrer" className="block">
                <LinkedInIcon className="mx-auto text-[#00e5bc] hover:text-[#00d4a8] transition-colors" size={20} />
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-zinc-500 mt-2">LinkedIn</div>
              </a>
            </div>
            <div className="space-y-2">
              <a href="https://www.instagram.com/accentrixai?igsh=MXUzcGFtY3N5b3hieg==" target="_blank" rel="noopener noreferrer" className="block">
                <InstagramIcon className="mx-auto text-[#00e5bc] hover:text-[#00d4a8] transition-colors" size={20} />
                <div className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-zinc-500 mt-2">Instagram</div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
