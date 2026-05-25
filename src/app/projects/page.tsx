"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Globe, Smartphone, ShoppingCart, Calendar, Database, Palette, Shield, Users, Zap, Sparkles, Home, Menu, X } from "lucide-react";

const projects = [
  { name: "Dandiya Dhoom 2024", category: "Event", icon: Calendar, color: "from-pink-500 to-orange-500" },
  { name: "Holi Dhoom 2024", category: "Event", icon: Palette, color: "from-purple-500 to-pink-500" },
  { name: "PHYSIOVERSE", category: "Healthcare", icon: Users, color: "from-green-500 to-teal-500" },
  { name: "Albany Living", category: "Real Estate", icon: Globe, color: "from-blue-500 to-cyan-500" },
  { name: "Cocomelon Kidz Landing Page", category: "Web", icon: Globe, color: "from-yellow-500 to-orange-500" },
  { name: "Swaann Security", category: "Security", icon: Shield, color: "from-red-500 to-pink-500" },
  { name: "SMARTSTICKX", category: "IoT", icon: Zap, color: "from-cyan-500 to-blue-500" },
  { name: "The Event Palette", category: "Event", icon: Palette, color: "from-purple-500 to-indigo-500" },
  { name: "Vasavi Automobiles", category: "Automotive", icon: Globe, color: "from-gray-500 to-zinc-500" },
  { name: "Aishwarya Foods", category: "Food", icon: ShoppingCart, color: "from-orange-500 to-red-500" },
  { name: "Profectus Magazine", category: "Media", icon: Globe, color: "from-indigo-500 to-purple-500" },
  { name: "Car Service Appointment System", category: "Automotive", icon: Calendar, color: "from-blue-500 to-indigo-500" },
  { name: "Cocomelon Kidz", category: "Entertainment", icon: Smartphone, color: "from-pink-500 to-purple-500" },
  { name: "NFL AVGSS Sports Academy", category: "Sports", icon: Zap, color: "from-green-500 to-emerald-500" },
  { name: "Debobroto Dutta", category: "Portfolio", icon: Globe, color: "from-teal-500 to-cyan-500" },
  { name: "Ikon Play App Landing", category: "Mobile", icon: Smartphone, color: "from-violet-500 to-purple-500" },
  { name: "Card Mate", category: "Fintech", icon: Shield, color: "from-blue-500 to-cyan-500" },
  { name: "Infinity Wholesale Catalog", category: "E-commerce", icon: ShoppingCart, color: "from-purple-500 to-pink-500" },
  { name: "RK Wholesale", category: "E-commerce", icon: ShoppingCart, color: "from-orange-500 to-yellow-500" },
  { name: "Gentek&Art", category: "Art", icon: Palette, color: "from-pink-500 to-rose-500" },
  { name: "Event Palette Ticketing Platform", category: "Event", icon: Calendar, color: "from-indigo-500 to-blue-500" },
  { name: "N2N Solution", category: "Technology", icon: Database, color: "from-cyan-500 to-teal-500" },
  { name: "Infinity Wholesale", category: "E-commerce", icon: ShoppingCart, color: "from-purple-500 to-violet-500" },
  { name: "Bull Vapes", category: "E-commerce", icon: Globe, color: "from-red-500 to-orange-500" },
  { name: "Domadia Developers", category: "Real Estate", icon: Globe, color: "from-emerald-500 to-green-500" },
  { name: "The Peoples Society of Hosur", category: "Community", icon: Users, color: "from-blue-500 to-teal-500" },
  { name: "AVGSS Group", category: "Business", icon: Globe, color: "from-gray-500 to-slate-500" },
  { name: "Fenderline", category: "Automotive", icon: Globe, color: "from-red-500 to-rose-500" },
  { name: "Cloud Database", category: "Technology", icon: Database, color: "from-cyan-500 to-blue-500" },
  { name: "Draut India", category: "Business", icon: Globe, color: "from-orange-500 to-amber-500" },
];

export default function ProjectsPage() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -200]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [particles, setParticles] = useState<{ x: number; y: number; id: number }[]>([]);

  useEffect(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const generatedParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * width,
      y: Math.random() * height,
    }));

    setParticles(generatedParticles);
  }, []);

  return (
    <main className="relative bg-[#020304] text-white min-h-screen font-sans overflow-x-hidden selection:bg-[#00e5bc] selection:text-black">
      {/* Navigation */}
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
          <a href="/projects" className="text-[#00e5bc]">Projects</a>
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
              <a href="/services" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="/projects" className="text-[#00e5bc]" onClick={() => setMobileMenuOpen(false)}>Projects</a>
              <a href="/contact" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute top-20 left-10 w-72 h-72 bg-[#00e5bc]/10 rounded-full blur-3xl" />
        <motion.div style={{ y: y2 }} className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#00e5bc]/5 to-purple-500/5 rounded-full blur-3xl"
        />
      </div>

      {/* Hero Section */}
      <section className="relative h-[60vh] flex flex-col justify-center items-center text-center z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-6 max-w-4xl"
        >
          <motion.div
            animate={{ 
              textShadow: [
                "0 0 20px rgba(0, 229, 188, 0)",
                "0 0 40px rgba(0, 229, 188, 0.5)",
                "0 0 20px rgba(0, 229, 188, 0)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <h1 className="text-6xl md:text-[7rem] font-black tracking-tighter uppercase leading-none select-none bg-gradient-to-b from-white via-zinc-100 to-zinc-700 bg-clip-text text-transparent">
              OUR PROJECTS
            </h1>
          </motion.div>
          <div className="flex items-center justify-center gap-4">
            <motion.div
              animate={{ width: ["0%", "100%", "0%"] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="h-[2px] bg-gradient-to-r from-transparent via-[#00e5bc] to-transparent w-32"
            />
            <p className="text-[#00e5bc] font-mono text-sm tracking-[0.4em] uppercase font-bold">
              SHOWCASING EXCELLENCE ACROSS INDUSTRIES
            </p>
            <motion.div
              animate={{ width: ["0%", "100%", "0%"] }}
              transition={{ duration: 8, repeat: Infinity, delay: 4, ease: "easeInOut" }}
              className="h-[2px] bg-gradient-to-r from-transparent via-[#00e5bc] to-transparent w-32"
            />
          </div>
        </motion.div>
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-[#00e5bc] rounded-full"
            initial={{
              x: particle.x,
              y: particle.y,
              opacity: 0
            }}
            animate={{
              y: [null, -100 - Math.random() * 200],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </section>

      {/* Projects Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 50, scale: 0.9, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                viewport={{ once: false, margin: "-10%" }}
                transition={{ 
                  duration: 0.8, 
                  ease: [0.16, 1, 0.3, 1], 
                  delay: idx * 0.05,
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.1
                  }
                }}
                whileHover={{
                  scale: 1.1,
                  rotateY: 10,
                  rotateX: -10,
                  rotateZ: 5,
                  boxShadow: "0 30px 60px -15px rgba(0, 229, 188, 0.4), 0 0 40px rgba(0, 229, 188, 0.2)",
                  borderColor: "rgba(0, 229, 188, 0.6)"
                }}
                animate={{
                  y: [0, -5, 0],
                }}
                style={{ perspective: 1500, transformStyle: "preserve-3d" }}
                className="group relative bg-zinc-950 border border-white/10 rounded-2xl p-6 cursor-pointer overflow-hidden"
              >
                {/* Animated gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-700`} />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-700`} />
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#00e5bc]/0 via-transparent to-[#00e5bc]/0 group-hover:from-[#00e5bc]/5 group-hover:via-transparent group-hover:to-[#00e5bc]/5 transition-all duration-700" />
                
                {/* Pulsing border effect */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#00e5bc]/30`}
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(0, 229, 188, 0)",
                      "0 0 0 10px rgba(0, 229, 188, 0)",
                      "0 0 0 0 rgba(0, 229, 188, 0)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Content */}
                <div className="relative z-10">
                  <motion.div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="text-white" size={24} />
                  </motion.div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-[#00e5bc] transition-colors">{project.name}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">{project.category}</span>
                    <motion.div
                      whileHover={{ rotate: 45 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ExternalLink className="text-zinc-400 group-hover:text-[#00e5bc] transition-colors" size={16} />
                    </motion.div>
                  </div>
                </div>
                
                {/* Shine effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                {/* Sparkle effect on hover */}
                <motion.div
                  className="absolute top-2 right-2 opacity-0 group-hover:opacity-100"
                  initial={{ scale: 0, rotate: 0 }}
                  whileInView={{ scale: 1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <Sparkles className="text-[#00e5bc]" size={16} />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20 bg-zinc-950/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: "30+", label: "Projects Delivered" },
              { value: "15+", label: "Industries Served" },
              { value: "100%", label: "Client Satisfaction" },
              { value: "24/7", label: "Support Available" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-black text-[#00e5bc] mb-2">{stat.value}</div>
                <div className="text-sm text-zinc-400 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
