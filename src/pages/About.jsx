import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Award, Calendar, Milestone, Users, Sparkles, Network } from 'lucide-react';

export default function About({ setActivePage }) {
  const timelineEvents = [
    {
      year: "2018",
      title: "Genesis Protocol",
      desc: "The founding of Xionify. First breakthrough in decentralized neural processing clusters, achieving initial low-latency benchmarks."
    },
    {
      year: "2021",
      title: "Quantum Bridge",
      desc: "Secured Series B funding and launched our signature 'Xion-Link' enterprise gateway, connecting legacy servers to decentralized grids."
    },
    {
      year: "2024",
      title: "Global Nexus",
      desc: "Unveiling our integrated AI-driven infrastructure suite for Fortune 500 partners, managing over 50 million transactions per second."
    }
  ];

  const values = [
    {
      icon: <Award className="w-6 h-6 text-neonPink animate-pulse" />,
      title: "Precision First",
      desc: "In a world of approximations, we value the absolute. Our engineering standards are rigorous, ensuring every line of code is a masterwork."
    },
    {
      icon: <Users className="w-6 h-6 text-neonPurple" />,
      title: "Radical Candor",
      desc: "We foster an environment where the best idea wins, regardless of hierarchy. Direct feedback fuels our rapid evolution."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-neonPink" />,
      title: "Obsessive Innovation",
      desc: "Comfort is the enemy of progress. We are perpetually restless, searching for the next 'impossible' to conquer."
    }
  ];

  return (
    <div className="relative pt-32 pb-24 overflow-hidden">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-24 text-center">
        <span className="text-xs font-mono tracking-widest text-neonPink uppercase">OUR LEGACY</span>
        <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white mt-4 mb-6 leading-tight max-w-4xl mx-auto">
          Pioneering the next era of <span className="text-gradient-neon font-black">digital intelligence</span>.
        </h1>
        <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Xionify Technologies stands at the intersection of human ingenuity and machine precision. We build the architecture for a more resilient, efficient, and innovative global infrastructure.
        </p>
      </section>

      {/* Mission & Vision Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Mission Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 rounded-2xl relative overflow-hidden group flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-neonPink/5 rounded-full blur-2xl group-hover:bg-neonPink/10 transition-colors" />
          <div>
            <div className="w-12 h-12 rounded-xl bg-neonPink/10 flex items-center justify-center border border-neonPink/20 text-neonPink mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              To empower the world's most ambitious organizations with adaptive technology that turns complex data into decisive action. We don't just solve problems; we engineer opportunities for exponential growth.
            </p>
          </div>
          <div className="flex gap-6 border-t border-glassBorder/60 pt-6">
            <div>
              <span className="text-2xl font-display font-extrabold text-white">99.9%</span>
              <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mt-1">Client Satisfaction</p>
            </div>
            <div>
              <span className="text-2xl font-display font-extrabold text-white">500+</span>
              <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mt-1">Global Partners</p>
            </div>
          </div>
        </motion.div>

        {/* Vision Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 rounded-2xl relative overflow-hidden group flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-neonPurple/5 rounded-full blur-2xl group-hover:bg-neonPurple/10 transition-colors" />
          <div>
            <div className="w-12 h-12 rounded-xl bg-neonPurple/10 flex items-center justify-center border border-neonPurple/20 text-neonPurple mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-4">Our Vision</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              To be the bedrock of the 22nd-century digital economy, where computing is frictionless, security is absolute, and AI and human capability are seamlessly united through autonomous innovation and ethical intelligence.
            </p>
          </div>
          <div className="border-t border-glassBorder/60 pt-6">
            <span className="text-xs font-mono text-neonPurple tracking-widest uppercase">CORE DIRECTIVE</span>
            <p className="text-gray-300 text-xs mt-2 italic font-light leading-relaxed">
              "Create technologies that remain relevant, secure, and performant for decades to come."
            </p>
          </div>
        </motion.div>

      </section>

      {/* Timeline Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32 relative">
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-widest text-neonPink uppercase">ROADMAP</span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-2">The Arc of Innovation</h2>
          <p className="text-gray-400 text-xs sm:text-sm mt-4 max-w-lg mx-auto">
            A decade of pushing boundaries, from garage prototype to global powerhouse.
          </p>
        </div>

        {/* Timeline Path Line */}
        <div className="absolute left-1/2 top-48 bottom-0 w-[2px] bg-gradient-to-b from-neonPink via-neonPurple to-transparent -translate-x-1/2 hidden md:block" />

        <div className="space-y-16 md:space-y-24">
          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 relative ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Year Marker */}
              <div className="flex-1 flex justify-center md:justify-end md:text-right">
                <span className="text-5xl sm:text-7xl font-display font-black text-white/10 group-hover:text-neonPink/20 transition-colors">
                  {event.year}
                </span>
              </div>

              {/* Central node connection */}
              <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-darkBg border-2 border-neonPink flex items-center justify-center hidden md:flex shadow-[0_0_10px_rgba(255,0,127,0.5)]">
                <div className="w-2.5 h-2.5 rounded-full bg-neonPurple" />
              </div>

              {/* Text Card */}
              <div className="flex-1">
                <div className="glass-card p-6 rounded-xl border border-glassBorder max-w-md mx-auto md:mx-0">
                  <h4 className="text-lg font-display font-bold text-white mb-2">{event.title}</h4>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{event.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Culture Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-widest text-neonPurple uppercase">PHILOSOPHY</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">Culture of Excellence</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((v, index) => (
            <div 
              key={index}
              className="glass-card p-8 rounded-2xl border border-glassBorder flex flex-col justify-between min-h-[250px] relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-neonPurple/5 rounded-full blur-xl group-hover:bg-neonPink/5 transition-colors" />
              <div>
                <div className="p-3 bg-glassBg border border-glassBorder rounded-xl w-max mb-6">
                  {v.icon}
                </div>
                <h4 className="text-white font-display text-lg font-semibold mb-3">{v.title}</h4>
                <p className="text-gray-400 text-xs leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team Expertise Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-6">
            <span className="text-xs font-mono tracking-widest text-neonPink uppercase">TEAM ARCHITECTS</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white leading-tight">
              Expertise Driven by Passion
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Our team is comprised of PhD researchers, systems architects, and creative technologists. Together, we blend technical rigor with imaginative foresight to build solutions that remain relevant for decades.
            </p>
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setActivePage('careers')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-neonPink to-neonPurple text-white font-display font-semibold text-xs tracking-wider shadow-[0_0_15px_rgba(255,0,127,0.3)] hover:shadow-[0_0_20px_rgba(255,0,127,0.5)] transition-all duration-300"
              >
                View Leadership
              </button>
              <button
                onClick={() => setActivePage('careers')}
                className="px-6 py-3 rounded-xl border border-glassBorder text-gray-300 hover:text-white font-display font-semibold text-xs tracking-wider hover:bg-glassBg/40 transition-colors"
              >
                Join the Team
              </button>
            </div>
          </div>

          <div className="relative">
            {/* Ambient glows around picture */}
            <div className="absolute inset-0 bg-gradient-to-tr from-neonPink/15 to-neonPurple/15 blur-2xl rounded-2xl scale-95" />
            
            <div className="relative rounded-2xl overflow-hidden border border-glassBorder shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
              <img 
                src="/cyberpunk_boardroom.png" 
                alt="XIONIFY Boardroom Meeting" 
                className="w-full h-auto object-cover opacity-90 hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-transparent to-transparent opacity-80" />
              
              {/* Bottom tag info */}
              <div className="absolute bottom-4 left-4 right-4 p-4 glass-card rounded-xl border border-glassBorder/60 flex justify-between items-center">
                <div>
                  <div className="text-white font-display text-xs font-semibold">Core Research Wing</div>
                  <div className="text-[9px] text-gray-500 font-mono mt-0.5">LOCATION: LIVE SECTOR-9</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-neonPink font-mono bg-neonPink/5 px-2 py-0.5 rounded border border-neonPink/20">
                    SECURE ACTIVE NODE
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
