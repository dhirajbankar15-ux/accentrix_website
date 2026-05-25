"use client";

import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Zap, Radio, Layers, Cpu, Briefcase, Code, Smartphone, BarChart3, Terminal, ChevronDown, Menu, X } from "lucide-react";

// FORCE Next.js to load the 3D Engine ONLY in the browser to fix any 'window is not defined' crash
const AccentrixEngine3D = dynamic(
  () => import("@/components/AccentrixEngine3D"),
  { ssr: false }
);

const products = [
  { id: "leads", name: "Leads Thru", tag: "SaaS Marketing Ecosystem", desc: "Enterprise performance infrastructure maximizing acquisition loop velocities.", icon: Zap, link: "/products/leads-thru" },
  { id: "dialx", name: "Dial X", tag: "Calling Solution Engine", desc: "High-volume call-array concurrency with sub-millisecond connection routing.", icon: Radio, link: "/products/dial-x" },
  { id: "crm", name: "Accentrix CRM", tag: "Agent Telemetry Pipeline", desc: "Predictive operational dashboards mapping workforce execution matrices dynamically.", icon: Layers, link: "/products/accentrix-crm" },
  { id: "aibot", name: "24/7 AI Voice Core", tag: "Autonomous Voice Array", desc: "Continuous cognitive AI routing layers for flawless inbound handling.", icon: Cpu, link: "/products/ai-voice-core" },
  { id: "pms", name: "Project & HR Matrix", tag: "Resource Synergy Network", desc: "Unified project sprints paired with automated human-capital asset logs.", icon: Briefcase, link: "/products/project-hr-matrix" },
  { id: "services", name: "Enterprise Services", tag: "Full-Stack Development", desc: "Complete digital transformation solutions including web, mobile, and marketing services.", icon: Code, link: "/services" }
];

export default function Home() {
  const router = useRouter();
  const [scrollPosition, setScrollPosition] = useState(0);
  const [overhead, setOverhead] = useState(24);
  const [ingestion, setIngestion] = useState(3400);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Real-Time Live Feed Streaming State Matrix
  const [liveSavings, setLiveSavings] = useState(0);
  const [liveRevenue, setLiveRevenue] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "INITIALIZING ACCENTRIX CORE TELEMETRY...",
    "ESTABLISHING SECURE PROTOCOL LINK TO LIQUID NODE FIELD...",
  ]);

  useEffect(() => {
    const tracking = () => setScrollPosition(window.scrollY);
    window.addEventListener("scroll", tracking, { passive: true });
    return () => window.removeEventListener("scroll", tracking);
  }, []);

  // Base math calculations
  const targetSavings = useMemo(() => (overhead * 1350) + (ingestion * 5.5), [overhead, ingestion]);
  const targetRevenue = useMemo(() => (ingestion * 0.14) * 2600, [ingestion]);

  // Master Engine Effect: Controls the real-time ticker stream and scrolling logs
  useEffect(() => {
    // Sync live readouts immediately on input modifications
    setLiveSavings(targetSavings);
    setLiveRevenue(targetRevenue);

    const logPool = [
      `[LEADS_THRU] Ingested raw batch data array; optimizing conversion paths...`,
      `[DIAL_X] Connected outbound trunk channel line #${Math.floor(Math.random() * 900 + 100)}. Latency: 0.08ms`,
      `[AI_BOT] Intercepting inbound business call sequence autonomously [24/7 Engine Active]`,
      `[CRM_TELEMETRY] Recalculating agent metric efficiency curves across active loops`,
      `[PMS_NEXUS] Compiled code sprint architecture milestone alpha successfully`,
      `[HRMS] Synchronized team capital wellness metrics with performance nodes`,
    ];

    const liveStreamTimer = setInterval(() => {
      // 1. Create a dynamic micro-ripple in values to simulate live network data fluctuation
      const variance = (Math.random() - 0.5) * 45;
      setLiveSavings(prev => Math.max(0, Math.floor(targetSavings + variance)));
      setLiveRevenue(prev => Math.max(0, Math.floor(targetRevenue + variance * 4)));

      // 2. Push a new real-time performance entry into the console terminal logs
      const randomLog = logPool[Math.floor(Math.random() * logPool.length)];
      const timestamp = new Date().toLocaleTimeString();
      setLogs(prev => [`[${timestamp}] ${randomLog}`, ...prev.slice(0, 4)]);
    }, 1200);

    return () => clearInterval(liveStreamTimer);
  }, [targetSavings, targetRevenue]);

  return (
    <main className="relative bg-[#020304] text-white min-h-screen font-sans overflow-x-hidden selection:bg-[#00e5bc] selection:text-black">
      {/* 3D Volumetric Track Canvas Context */}
      <AccentrixEngine3D scrollY={scrollPosition} />

      {/* Global Top Operations Bar */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 backdrop-blur-md border-b border-white/[0.02] bg-[#020304]/30">
        <div 
          onClick={() => router.push("/")}
          className="flex items-center gap-2.5 cursor-pointer font-black tracking-[0.3em] uppercase text-sm"
        >
          <div className="relative w-6 h-6">
            <Image src="/logo.png" alt="Accentrix Logo" fill className="object-contain" />
          </div>
          ACCENTRIX
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold">
          <Link href="/products/leads-thru" className="relative group hover:text-[#00e5bc] transition-colors">
            Leads Thru
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00e5bc] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/products/dial-x" className="relative group hover:text-[#00e5bc] transition-colors">
            Dial X
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00e5bc] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/products/accentrix-crm" className="relative group hover:text-[#00e5bc] transition-colors">
            CRM
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00e5bc] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/products/ai-voice-core" className="relative group hover:text-[#00e5bc] transition-colors">
            AI Voice
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00e5bc] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/products/project-hr-matrix" className="relative group hover:text-[#00e5bc] transition-colors">
            PMS/HRMS
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00e5bc] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/services" className="relative group hover:text-[#00e5bc] transition-colors">
            Services
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00e5bc] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/projects" className="relative group hover:text-[#00e5bc] transition-colors">
            Projects
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00e5bc] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/contact" className="relative group hover:text-[#00e5bc] transition-colors">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00e5bc] transition-all duration-300 group-hover:w-full" />
          </Link>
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
              <Link href="/products/leads-thru" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Leads Thru</Link>
              <Link href="/products/dial-x" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Dial X</Link>
              <Link href="/products/accentrix-crm" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>CRM</Link>
              <Link href="/products/ai-voice-core" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>AI Voice</Link>
              <Link href="/products/project-hr-matrix" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>PMS/HRMS</Link>
              <Link href="/services" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Services</Link>
              <Link href="/projects" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Projects</Link>
              <Link href="/contact" className="hover:text-[#00e5bc] transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Command Void Portal Entrance */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center z-10 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="space-y-6 max-w-4xl"
        >
          <h1 className="text-7xl md:text-[8.5rem] font-black tracking-tighter uppercase leading-none select-none bg-gradient-to-b from-white via-zinc-100 to-zinc-700 bg-clip-text text-transparent">
            ACCENTRIX
          </h1>
          <p className="text-[#00e5bc] font-mono text-[10px] tracking-[0.5em] uppercase font-semibold">
            THE CONVERSION ENGINE - INFINITE GROWTH ARCHITECTURE
          </p>
          <div className="pt-12 flex justify-center">
            <ChevronDown size={16} className="text-zinc-600 animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* Integrated Product Suite Display Panels */}
      <section id="suite" className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link key={item.id} href={item.link}>
                <motion.div 
                  initial={{ opacity: 0, y: 60, scale: 0.8, rotateX: 15, rotateZ: -5 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0, rotateZ: 0 }}
                  viewport={{ once: false, margin: "-20%" }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: idx * 0.15 }}
                  whileHover={{ 
                    scale: 1.05, 
                    rotateY: 4, 
                    rotateX: -4,
                    boxShadow: "0 30px 60px -15px rgba(0, 229, 188, 0.2), 0 0 30px rgba(0, 229, 188, 0.1)",
                    borderColor: "rgba(0, 229, 188, 0.4)"
                  }}
                  className="p-8 rounded-2xl bg-black/60 border border-white/[0.04] backdrop-blur-xl space-y-4 shadow-2xl transition-all duration-500 cursor-pointer relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00e5bc]/0 via-transparent to-[#00e5bc]/0 group-hover:from-[#00e5bc]/5 group-hover:to-[#00e5bc]/5 transition-all duration-700" />
                  <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                    <div className="p-2.5 bg-zinc-900/80 rounded-lg text-[#00e5bc]">
                      <Icon size={18} />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-zinc-500 uppercase block tracking-wider">{item.tag}</span>
                      <h4 className="text-lg font-bold tracking-tight text-white">{item.name}</h4>
                    </div>
                  </div>
                  <p className="text-zinc-400 text-xs font-light leading-relaxed">{item.desc}</p>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Operations Services Matrix */}
      <section id="services" className="relative z-10 py-20 bg-black/80 border-y border-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 space-y-2">
            <span className="text-xs font-mono text-[#00e5bc] uppercase tracking-[0.3em]">Production Infrastructure</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">Scale Engineering</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-8 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
              <Code className="text-[#00e5bc]" size={22} />
              <h4 className="text-base font-bold uppercase tracking-wider">High-Fidelity Web Systems</h4>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">Developing real-time high frame-rate interactive canvas frontends for complex software presentations.</p>
            </div>
            <div className="p-8 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
              <Smartphone className="text-[#00e5bc]" size={22} />
              <h4 className="text-base font-bold uppercase tracking-wider">Native Mobile Frameworks</h4>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">Reactive engineering for iOS and Android environments connected directly to core databases.</p>
            </div>
            <div className="p-8 rounded-xl bg-zinc-950 border border-white/5 space-y-4">
              <BarChart3 className="text-[#00e5bc]" size={22} />
              <h4 className="text-base font-bold uppercase tracking-wider">Growth Optimization</h4>
              <p className="text-zinc-400 text-xs font-light leading-relaxed">Data-driven performance campaigns configured to maximize transaction volume and market acquisition profiles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Telemetry Control Center Widget */}
      <section id="telemetry" className="relative z-10 py-20 max-w-5xl mx-auto px-6">
        <div className="p-6 md:p-10 rounded-2xl bg-zinc-950/40 border border-white/[0.04] backdrop-blur-3xl space-y-8 font-mono shadow-[0_30px_100px_rgba(0,0,0,0.8)]">
          
          {/* Header Monitoring Meta */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-[#00e5bc] flex items-center gap-2">
                <Terminal size={14} /> Predictive ROI Telemetry Simulation Console
              </span>
              <p className="text-[10px] text-zinc-500 mt-1 uppercase">Hardware Array Stack Configuration Module</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] bg-black/40 border border-white/5 px-4 py-2 rounded-lg">
              <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#00e5bc] animate-pulse"/> CORE_SYS: 200ok</div>
              <div className="text-zinc-500">|</div>
              <div className="text-zinc-400">DATA_FLOW: CONSTANT</div>
            </div>
          </div>

          <div className="grid md:grid-cols-12 gap-8 text-xs">
            {/* Left Inputs (5 columns) */}
            <div className="md:col-span-5 space-y-6">
              <div className="space-y-3 bg-black/20 p-4 rounded-xl border border-white/[0.01]">
                <div className="flex justify-between text-[10px] uppercase text-zinc-400 tracking-wider">
                  <span>Workforce Index Allocation</span>
                  <span className="text-[#00e5bc] font-bold">{overhead} Agents</span>
                </div>
                <input 
                  type="range" min="5" max="250" value={overhead} 
                  onChange={(e) => setOverhead(Number(e.target.value))} 
                  className="w-full bg-zinc-900 accent-[#00e5bc] appearance-none h-1 rounded-full cursor-pointer" 
                />
                <span className="text-[9px] text-zinc-600 block uppercase">Modulates Dial X & CRM capacity loads.</span>
              </div>

              <div className="space-y-3 bg-black/20 p-4 rounded-xl border border-white/[0.01]">
                <div className="flex justify-between text-[10px] uppercase text-zinc-400 tracking-wider">
                  <span>Inbound Lead Capacity</span>
                  <span className="text-[#00e5bc] font-bold">{ingestion} Metrics</span>
                </div>
                <input 
                  type="range" min="100" max="10000" step="100" value={ingestion} 
                  onChange={(e) => setIngestion(Number(e.target.value))} 
                  className="w-full bg-zinc-900 accent-[#00e5bc] appearance-none h-1 rounded-full cursor-pointer" 
                />
                <span className="text-[9px] text-zinc-600 block uppercase">Drives processing telemetry for Leads Thru.</span>
              </div>
            </div>

            {/* Right Live Feeds & Diagnostics Output Terminal (7 columns) */}
            <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
              
              {/* Telemetry Output Metrics Panel */}
              <div className="p-5 rounded-xl bg-black border border-white/[0.03] space-y-6 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-zinc-500 block uppercase tracking-wider mb-1">Automated Operations Savings / Yr</span>
                  <span className="text-2xl font-black font-sans text-white tabular-nums tracking-tight">
                    ${liveSavings.toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] text-zinc-500 block uppercase tracking-wider mb-1">Projected Revenue Pipeline Delta</span>
                  <span className="text-3xl font-black font-sans text-[#00e5bc] tabular-nums tracking-tight animate-pulse">
                    ${liveRevenue.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Real-time Streaming Command Logs Panel */}
              <div className="p-4 rounded-xl bg-[#050507] border border-white/[0.02] flex flex-col justify-between h-[160px] sm:h-auto">
                <span className="text-[9px] text-zinc-500 block uppercase tracking-wider border-b border-white/5 pb-1.5 mb-2">
                  Live Operations Stream logs
                </span>
                <div className="flex-1 overflow-hidden space-y-1.5 text-[9px] leading-relaxed text-zinc-400 select-none font-mono">
                  <AnimatePresence mode="popLayout">
                    {logs.map((log, index) => (
                      <motion.div
                        key={log + index}
                        initial={{ opacity: 0, x: -4 }}
                        animate={{ opacity: index === 0 ? 1 : 0.4, x: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`truncate ${index === 0 ? "text-[#00e5bc]" : "text-zinc-500"}`}
                      >
                        {log}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

            </div>
          </div>
          
          {/* Bottom Execution Trigger Action */}
          <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <span className="text-[10px] text-zinc-500 uppercase tracking-wide max-w-md font-light">
              *Simulation algorithm aggregates predictive cross-channel automation metrics across Accentrix application frameworks.
            </span>
            <Link href="/contact" className="whitespace-nowrap w-full sm:w-auto px-6 py-3.5 bg-white text-black font-bold uppercase tracking-widest text-[10px] rounded-lg hover:bg-[#00e5bc] transition-colors duration-300 shadow-xl text-center">
              Deploy Protocol Pipeline
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}