import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Layers, Terminal, ChevronRight, Play, ArrowRight, Zap, Database, Activity } from 'lucide-react';

export default function Home({ setActivePage }) {
  const showcaseItems = [
    {
      icon: <Database className="w-6 h-6 text-neonPink" />,
      title: "Quantum Data Fabric",
      desc: "Distribute exabytes of complex data across decentralized neural processing clusters with zero latency.",
      badge: "DATA LAYER",
      featured: true,
      imageBg: "bg-gradient-to-br from-neonPink/20 to-transparent"
    },
    {
      icon: <Terminal className="w-6 h-6 text-neonPurple" />,
      title: "Atomix API",
      desc: "Universal logic gateway engineered to interconnect legacy systems and quantum execution structures.",
      badge: "GATEWAY",
      featured: false,
      imageBg: "bg-gradient-to-br from-neonPurple/20 to-transparent"
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-neonPink" />,
      title: "Neural Shield",
      desc: "Self-healing security model operating at the edge. Live threat mitigation powered by quantum cryptography.",
      badge: "SECURITY",
      featured: false,
      imageBg: "bg-gradient-to-br from-neonPink/20 to-transparent"
    },
    {
      icon: <Layers className="w-6 h-6 text-neonPurple" />,
      title: "Luminescent UI Engine",
      desc: "Dynamic glassmorphic design system that morphs based on screen density and operator latency metrics.",
      badge: "FRONTEND",
      featured: false,
      imageBg: "bg-gradient-to-br from-neonPurple/20 to-transparent"
    }
  ];

  const testimonials = [
    {
      quote: "Xionify re-engineered our entire cloud stack. We went from multi-second query delays to sub-millisecond execution times.",
      author: "Dr. Elena Vance",
      role: "VP of Engineering, Phantom Labs",
      rating: 5
    },
    {
      quote: "The security layer is unmatched. The self-healing cryptographic shields neutralized threat vectors before they even reached our central gates.",
      author: "Marcus Kane",
      role: "Chief Security Officer, Nexus Core",
      rating: 5
    },
    {
      quote: "A masterpiece of UX design. Our operators command global nodes with complete fluid control. Xionify is a paradigm shift.",
      author: "Aria Thorne",
      role: "Principal Product Officer, Aetheris",
      rating: 5
    }
  ];

  return (
    <div className="relative pt-32 pb-24 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 mb-32 flex flex-col items-center text-center">
        
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 px-4 py-1.5 rounded-full border border-neonPink/20 bg-neonPink/5 backdrop-blur-md text-xs font-mono tracking-widest text-neonPink inline-flex items-center gap-1.5 shadow-[0_0_15px_rgba(255,0,127,0.1)]"
        >
          <Zap className="w-3.5 h-3.5 animate-pulse" />
          FIRMWARE LOG v4.12: LIVE
        </motion.div>

        {/* Hero title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-8xl font-display font-extrabold tracking-tight leading-none mb-8 max-w-5xl"
        >
          Engineering the <span className="text-gradient-neon font-black">Future</span> of Innovation.
        </motion.h1>

        {/* Hero description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-12"
        >
          Unleash the world's fastest cloud computing network. Integrate decentralized AI logic, multi-region database replication, and quantum-safe protocols.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
        >
          <button
            onClick={() => setActivePage('contact')}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-neonPink to-neonPurple text-white font-display font-bold text-sm tracking-wider shadow-[0_0_25px_rgba(255,0,127,0.4)] hover:shadow-[0_0_35px_rgba(255,0,127,0.6)] hover:scale-[1.02] transition-all duration-300"
          >
            Get Started
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('solutions');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-xl border border-glassBorder hover:border-neonPurple/50 bg-glassBg/40 text-gray-300 hover:text-white font-display font-bold text-sm tracking-wider hover:bg-glassBg/80 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Explore Solutions
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
        
        {/* Floating tech metrics bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20 w-full max-w-4xl glass-card py-6 px-8 rounded-2xl flex flex-wrap justify-around items-center gap-6 text-center"
        >
          <div>
            <div className="text-3xl font-display font-extrabold text-white">99.999%</div>
            <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mt-1">Uptime SLA Guarantee</div>
          </div>
          <div className="h-8 w-[1px] bg-glassBorder hidden sm:block" />
          <div>
            <div className="text-3xl font-display font-extrabold text-white">0.02ms</div>
            <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mt-1">Global Query Latency</div>
          </div>
          <div className="h-8 w-[1px] bg-glassBorder hidden sm:block" />
          <div>
            <div className="text-3xl font-display font-extrabold text-white">50M+</div>
            <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mt-1">Transactions / Sec</div>
          </div>
        </motion.div>

      </section>

      {/* Innovation Showcase Section */}
      <section id="solutions" className="max-w-7xl mx-auto px-6 mb-32 relative scroll-mt-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-xs font-mono tracking-widest text-neonPink uppercase">SHOWCASE</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-2">Core Innovation</h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md leading-relaxed">
            Interconnected nodes functioning as one. We deliver modern building blocks that handle high-velocity calculations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {showcaseItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`glass-card glass-card-hover p-8 rounded-2xl flex flex-col justify-between min-h-[300px] relative overflow-hidden group ${
                item.featured ? 'lg:col-span-2' : ''
              }`}
            >
              {/* Highlight background glow inside card */}
              <div className={`absolute inset-0 ${item.imageBg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
              
              <div>
                <div className="flex justify-between items-center mb-8">
                  <div className="p-3.5 rounded-xl bg-glassBg border border-glassBorder group-hover:border-white/10 transition-colors">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-gray-500 bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                    {item.badge}
                  </span>
                </div>
                
                {/* Visual line/cyber bar */}
                {item.featured && (
                  <div className="w-16 h-[2px] bg-gradient-to-r from-neonPink to-neonPurple mb-4" />
                )}
                
                <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-neonPink transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
                  {item.desc}
                </p>
              </div>

              <div className="mt-8 flex items-center text-xs font-display tracking-widest font-semibold text-white group-hover:text-neonPink transition-colors cursor-pointer">
                EXPLORE MODULE
                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Client Trust Section */}
      <section className="bg-glassBg/20 border-y border-glassBorder py-24 mb-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-neonPurple uppercase">TRUST INDEX</span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mt-2">
              Trusted by Global Tech Leaders
            </h2>
          </div>

          {/* Partner Logo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {['AETHERIS', 'PHANTOM LABS', 'NEXUS CORE', 'ORACLE.X'].map((logo, index) => (
              <div 
                key={index} 
                className="flex items-center justify-center p-6 border border-glassBorder/60 bg-darkBg/30 rounded-xl hover:border-white/10 hover:bg-glassBg/20 transition-all duration-300 group"
              >
                <span className="font-display font-black text-lg tracking-[0.25em] text-gray-600 group-hover:text-gray-300 transition-colors">
                  {logo}
                </span>
              </div>
            ))}
          </div>

          {/* Testimonial Sliders */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card p-8 rounded-2xl border border-glassBorder flex flex-col justify-between"
              >
                <div className="flex gap-1.5 mb-6 text-neonPink">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-base">&#9733;</span>
                  ))}
                </div>
                <p className="text-gray-300 text-sm italic leading-relaxed mb-6 font-light">
                  "{t.quote}"
                </p>
                <div>
                  <h4 className="text-white font-display text-sm font-semibold">{t.author}</h4>
                  <p className="text-gray-500 text-xs mt-1">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Grid mockup representing data replication */}
          <div className="relative order-2 lg:order-1 flex justify-center">
            {/* Visual background abstract circle */}
            <div className="absolute inset-0 bg-gradient-to-tr from-neonPink/10 to-neonPurple/10 blur-3xl rounded-full scale-75 -z-10" />
            
            <div className="glass-card p-6 rounded-2xl w-full max-w-md border border-glassBorder relative overflow-hidden">
              <div className="flex justify-between items-center border-b border-glassBorder pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-neonPink animate-ping" />
                  <span className="text-xs font-mono text-neonPink tracking-wider">REALTIME CORE NODE</span>
                </div>
                <span className="text-[10px] text-gray-500 font-mono">STATUS: OPERATIONAL</span>
              </div>
              
              <div className="space-y-4">
                {/* Node Row 1 */}
                <div className="p-3 bg-darkBg/60 rounded-lg border border-glassBorder/60 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <Activity className="w-4 h-4 text-neonPink" />
                    <div>
                      <div className="text-xs font-display font-semibold text-white">Quantum Engine</div>
                      <div className="text-[9px] text-gray-500 font-mono">NODE_EXEC_ID: #4019</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-neonPink">99.8%</span>
                </div>
                
                {/* Node Row 2 */}
                <div className="p-3 bg-darkBg/60 rounded-lg border border-glassBorder/60 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <Layers className="w-4 h-4 text-neonPurple" />
                    <div>
                      <div className="text-xs font-display font-semibold text-white">Data Replication</div>
                      <div className="text-[9px] text-gray-500 font-mono">NODE_EXEC_ID: #2087</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-neonPurple">0.02ms</span>
                </div>

                {/* Cyber charts vector */}
                <div className="pt-4 border-t border-glassBorder/60">
                  <div className="h-20 bg-darkBg/40 border border-glassBorder/30 rounded-lg p-2.5 flex items-end gap-1 overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[9px] font-mono text-gray-500">LIVE STACK THROUGHPUT</span>
                    </div>
                    {[40, 20, 60, 45, 80, 50, 90, 65, 30, 45, 75, 95, 60, 40].map((h, i) => (
                      <motion.div 
                        key={i} 
                        className="w-full bg-gradient-to-t from-neonPurple to-neonPink rounded-t-sm" 
                        initial={{ height: 0 }}
                        whileInView={{ height: `${h}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: i * 0.05 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Written Feature highlights text */}
          <div className="space-y-6 order-1 lg:order-2">
            <span className="text-xs font-mono tracking-widest text-neonPink uppercase">SPECIFICATION MATRIX</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white leading-tight">
              Re-engineered for Global Velocity
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              We did not copy past architectures. We threw them out and built a specialized platform optimized for high-intensity, low-latency calculations.
            </p>
            
            <div className="space-y-6 pt-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-neonPink/10 flex items-center justify-center border border-neonPink/20 text-neonPink">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-display text-sm font-semibold">Autonomous Auto-Scaling</h4>
                  <p className="text-gray-400 text-xs leading-relaxed mt-1">
                    System algorithms dynamically scale server nodes, shifting bandwidth configurations according to real-time client traffic patterns.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-neonPurple/10 flex items-center justify-center border border-neonPurple/20 text-neonPurple">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-display text-sm font-semibold">Zero-Trust Shielding</h4>
                  <p className="text-gray-400 text-xs leading-relaxed mt-1">
                    No open gates. Security systems require verified cryptographic handshakes for every transaction, eliminating traditional attack surfaces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden p-12 sm:p-16 border border-glassBorder bg-gradient-to-tr from-darkBg via-glassBg/40 to-neonPink/5 text-center"
        >
          {/* Radial decorative neon circle background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-neonPink/5 rounded-full blur-[80px]" />
          
          <span className="text-xs font-mono tracking-widest text-neonPink uppercase">TRANSMISSION CHANNEL</span>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white mt-4 mb-6 leading-tight">
            Ready to build the future?
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto leading-relaxed mb-10">
            Establish a transmission link with our technical staff. We deploy secure node clusters customized for your workload within hours.
          </p>
          <button
            onClick={() => setActivePage('contact')}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-neonPink to-neonPurple text-white font-display font-bold text-sm tracking-wider shadow-[0_0_20px_rgba(255,0,127,0.3)] hover:shadow-[0_0_30px_rgba(255,0,127,0.5)] hover:scale-[1.02] transition-all duration-300"
          >
            INITIALIZE TRANSMISSION
          </button>
        </motion.div>
      </section>

    </div>
  );
}
