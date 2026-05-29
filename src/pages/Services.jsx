import React from 'react';
import { Cpu, Cloud, ShieldAlert, Code, CheckCircle, Terminal, HelpCircle, FileText, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Services({ setActivePage }) {
  const serviceCards = [
    {
      icon: <Cpu className="w-6 h-6 text-neonPink" />,
      title: "AI & Machine Learning",
      desc: "Deploy sophisticated neural architectures, real-time pattern engines, and self-optimizing pipelines designed to transform unstructured data streams into actionable operational foresight.",
      features: ["Predictive Analytics", "Deep Neural Networks", "Natural Language Fabric", "Autonomous Decisions"],
      glow: "hover:border-neonPink/40 hover:shadow-[0_0_20px_rgba(255,0,127,0.1)]"
    },
    {
      icon: <Cloud className="w-6 h-6 text-neonPurple" />,
      title: "Cloud Solutions",
      desc: "Architect high-availability, multi-region distributed networks. Our servers guarantee sub-millisecond data synchronization speeds and native replication with absolute redundancy.",
      features: ["Edge Computation Nodes", "Continuous Replication", "Elastic Auto-scaling", "Hybrid Cluster Bridges"],
      glow: "hover:border-neonPurple/40 hover:shadow-[0_0_20px_rgba(160,32,240,0.1)]"
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-neonPink" />,
      title: "Cybersecurity",
      desc: "Protect mission-critical data with military-grade quantum-safe encryption. Our shield networks actively monitor edge requests to preempt and isolate potential exploit vectors.",
      features: ["Active Threat Isolation", "Quantum Cryptography", "Continuous Audit Trails", "Identity Authentication"],
      glow: "hover:border-neonPink/40 hover:shadow-[0_0_20px_rgba(255,0,127,0.1)]"
    },
    {
      icon: <Code className="w-6 h-6 text-neonPurple" />,
      title: "Custom Software",
      desc: "Custom engineered software systems tailored for high-scale enterprise operations. We design hyper-responsive execution engines and intuitive administrative command centers.",
      features: ["Bespoke Logic Systems", "Reactive UI Frameworks", "API Connectors", "Modular Tech Stacks"],
      glow: "hover:border-neonPurple/40 hover:shadow-[0_0_20px_rgba(160,32,240,0.1)]"
    }
  ];

  const techSpecs = [
    {
      label: "Microservices Agility",
      value: "Rapid deployment of decoupled components for maximum architectural flexibility."
    },
    {
      label: "Automated Optimization",
      value: "Self-healing algorithms dynamically allocate memory and server resources based on traffic."
    },
    {
      label: "Enterprise Integration",
      value: "Seamless adapters connect with legacy mainframes and modern APIs without system friction."
    }
  ];

  return (
    <div className="relative pt-32 pb-24 overflow-hidden">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="max-w-3xl">
          <span className="text-xs font-mono tracking-widest text-neonPink uppercase">PRECISION ENGINEERED SERVICES</span>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white mt-4 mb-6 leading-tight">
            Engineering the <span className="text-gradient-neon font-black">Future</span> of Technological Infrastructure.
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Xionify Technologies delivers highly-secure, performant software solutions designed for the next generation of digital enterprise. Our service pillars are built on the intersection of velocity, security, and scalable innovation.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6 mb-32 grid grid-cols-1 md:grid-cols-2 gap-8">
        {serviceCards.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`glass-card p-8 rounded-2xl relative overflow-hidden group flex flex-col justify-between min-h-[350px] ${service.glow}`}
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-glassBg border border-glassBorder flex items-center justify-center mb-6 text-white group-hover:scale-105 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4 group-hover:text-neonPink transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-8">
                {service.desc}
              </p>
            </div>
            
            {/* Features checkmarks */}
            <div className="grid grid-cols-2 gap-3 border-t border-glassBorder/40 pt-6">
              {service.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                  <CheckCircle className="w-3.5 h-3.5 text-neonPink flex-shrink-0" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </section>

      {/* Infrastructure Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="glass-card rounded-3xl border border-glassBorder overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
          
          {/* Server Picture Left Panel */}
          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
            <img 
              src="/cyberpunk_server.png" 
              alt="X-Core Quantum Infrastructure" 
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-transparent via-darkBg/60 to-darkBg" />
            
            {/* Metrics overlay */}
            <div className="absolute bottom-6 left-6 right-6 p-4 glass-card rounded-xl border border-glassBorder/60">
              <span className="text-[10px] text-neonPurple font-mono tracking-widest uppercase">GLOBAL BACKBONE STATUS</span>
              <div className="text-white font-display text-base font-bold mt-1">X-Core Infrastructure</div>
              <p className="text-gray-400 text-[11px] leading-relaxed mt-1">
                Our proprietary backplane achieves 99.999% uptime for mission-critical enterprise systems.
              </p>
            </div>
          </div>

          {/* Specifications Right Panel */}
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-8 flex flex-col justify-center">
            {techSpecs.map((spec, i) => (
              <div key={i} className="flex gap-4 items-start pb-6 border-b border-glassBorder/40 last:border-0 last:pb-0">
                <div className="w-8 h-8 rounded-lg bg-neonPurple/10 border border-neonPurple/20 flex items-center justify-center text-neonPurple flex-shrink-0">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-white font-display text-sm font-semibold">{spec.label}</h4>
                  <p className="text-gray-400 text-xs sm:text-sm mt-1 leading-relaxed">{spec.value}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Enterprise CTA Card */}
      <section className="max-w-5xl mx-auto px-6">
        <div className="glass-card rounded-3xl p-10 sm:p-16 border border-glassBorder bg-gradient-to-r from-darkBg via-glassBg/40 to-neonPurple/5 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(160,32,240,0.05)_0%,transparent_70%)]" />
          
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white mb-4 relative z-10 leading-tight">
            Ready to <span className="text-gradient-neon">Xionify</span> your stack?
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed mb-10 relative z-10">
            Join over 400+ industry leaders who have re-engineered their operational core with our high-precision technology. Let's design a custom setup tailored for your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10 w-full sm:w-auto">
            <button
              onClick={() => setActivePage('contact')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-neonPink to-neonPurple text-white font-display font-semibold text-xs tracking-wider shadow-[0_0_15px_rgba(255,0,127,0.3)] hover:shadow-[0_0_25px_rgba(255,0,127,0.5)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Schedule an Audit
            </button>
            <button
              onClick={() => {}}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-glassBorder text-gray-300 hover:text-white font-display font-semibold text-xs tracking-wider hover:bg-glassBg/60 transition-colors flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Download Whitepaper
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
