import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Briefcase, MapPin, Clock, Search, Send, CheckCircle2, DollarSign, Heart, Compass, Shield } from 'lucide-react';

export default function Careers() {
  const [activeTab, setActiveTab] = useState('All');
  const [appliedJob, setAppliedJob] = useState(null);

  const categories = ['All', 'Engineering', 'Design', 'Product'];

  const jobs = [
    {
      id: "ai-eng",
      title: "Senior AI Engineer",
      category: "Engineering",
      location: "Remote (Global)",
      type: "Full-Time",
      salary: "$180k - $220k + Equity",
      desc: "Implement and train self-healing neural network layers and predictive AI architectures. Experience with custom tensor operations is highly valued."
    },
    {
      id: "cloud-arch",
      title: "Cloud Infrastructure Architect",
      category: "Engineering",
      location: "Remote (APAC/EU)",
      type: "Full-Time",
      salary: "$190k - $240k + Equity",
      desc: "Design zero-latency cloud clusters, write multi-region synchronization pipelines, and build security firewalls for high-throughput databases."
    },
    {
      id: "prod-des",
      title: "Lead Product Designer",
      category: "Design",
      location: "Remote (Global)",
      type: "Full-Time",
      salary: "$150k - $185k + Equity",
      desc: "Architect the next version of XIONIFY's glassmorphic administrative interface. Create dark/light cyberpunk layouts with smooth micro-animations."
    },
    {
      id: "tech-pm",
      title: "Technical Product Manager",
      category: "Product",
      location: "Remote (US)",
      type: "Full-Time",
      salary: "$160k - $200k + Equity",
      desc: "Coordinate feature cycles for the Core Atomix API. Bridge engineering requirements with customer success profiles."
    }
  ];

  const filteredJobs = activeTab === 'All' 
    ? jobs 
    : jobs.filter(j => j.category === activeTab);

  const cultureCards = [
    {
      title: "Innovation-First",
      desc: "We don't follow roadmaps; we define them. Our team has the autonomy to experiment with bleeding-edge technologies and code structures.",
      icon: <Compass className="w-5 h-5 text-neonPink" />
    },
    {
      title: "Global Impact",
      desc: "Your code runs systems that span continents. We build at a scale where every microsecond saved impacts millions of users worldwide.",
      icon: <Shield className="w-5 h-5 text-neonPurple" />
    },
    {
      title: "Continuous Growth",
      desc: "Elastic knowledge is authority. We invest heavily in your evolution through dedicated books, research stipends, and mentor programs.",
      icon: <Award className="w-5 h-5 text-neonPink" />
    }
  ];

  const benefits = [
    "Global Health Coverage",
    "Remote-First Culture",
    "Self-Annual Learning Stipend",
    "Unlimited Sabbaticals",
    "Wellness & Gym Credits",
    "Equity in Future Tech"
  ];

  const handleApply = (jobTitle) => {
    setAppliedJob(jobTitle);
    setTimeout(() => {
      setAppliedJob(null);
    }, 4000);
  };

  return (
    <div className="relative pt-32 pb-24 overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 mb-24 text-center">
        {/* Subtle decorative background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-neonPink/5 rounded-full blur-[100px] pointer-events-none" />
        
        <span className="text-xs font-mono tracking-widest text-neonPink uppercase">WE ARE HIRING</span>
        <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white mt-4 mb-6 leading-tight max-w-4xl mx-auto">
          Join the <span className="text-gradient-neon font-black">Architects</span> of the Future
        </h1>
        <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Xionify is more than a tech company. We are a collective of developers, engineers, and creators building the next generation of global digital infrastructure. If you thrive in the intersection of performance and human-centric design, you belong here.
        </p>
      </section>

      {/* Culture Section */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="text-center mb-16">
          <span className="text-xs font-mono tracking-widest text-neonPurple uppercase">THE XIONIFY WAY</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">The DNA of Innovation</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cultureCards.map((c, i) => (
            <div 
              key={i} 
              className="glass-card p-8 rounded-2xl border border-glassBorder flex flex-col justify-between min-h-[250px] relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-neonPink/5 rounded-full blur-xl group-hover:bg-neonPurple/5 transition-colors" />
              <div>
                <div className="w-10 h-10 rounded-xl bg-glassBg border border-glassBorder flex items-center justify-center mb-6">
                  {c.icon}
                </div>
                <h3 className="text-white font-display text-lg font-semibold mb-3">{c.title}</h3>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Workplace environment block */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-tr from-neonPink/15 to-neonPurple/15 blur-2xl rounded-2xl scale-95" />
            <div className="relative rounded-2xl overflow-hidden border border-glassBorder shadow-[0_15px_30px_rgba(0,0,0,0.6)]">
              <img 
                src="/cyberpunk_office.png" 
                alt="XIONIFY Workplace" 
                className="w-full h-auto object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-transparent to-transparent opacity-60" />
            </div>
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            <span className="text-xs font-mono tracking-widest text-neonPink uppercase">LIFE AT XIONIFY</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white leading-tight">
              Crafting a Superior Work Environment
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              We believe peak performance requires peak well-being. Our benefits package is engineered to support your professional and personal life, no matter where in the world you choose to deploy.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-neonPink flex-shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Open Positions Filterable list */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <span className="text-xs font-mono tracking-widest text-neonPurple uppercase">ROLES</span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white mt-2">Open Positions</h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-3">Find your place in the future.</p>
          </div>
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 p-1 bg-glassBg border border-glassBorder rounded-xl">
            {categories.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-display tracking-wider font-semibold transition-all duration-300 ${
                  activeTab === tab 
                    ? 'bg-gradient-to-r from-neonPink to-neonPurple text-white shadow-[0_0_10px_rgba(255,0,127,0.3)]' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Positions List */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-6 sm:p-8 rounded-2xl border border-glassBorder flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-3 items-center">
                    <span className="text-xs font-mono text-neonPink bg-neonPink/5 border border-neonPink/20 px-2 py-0.5 rounded">
                      {job.category}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 font-mono">
                      <MapPin className="w-3 h-3" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-gray-500 font-mono">
                      <Clock className="w-3 h-3" />
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white">{job.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-2xl">{job.desc}</p>
                </div>

                <div className="flex flex-col sm:flex-row items-start md:items-center gap-6 justify-between border-t border-glassBorder/40 pt-4 md:border-none md:pt-0">
                  <div className="text-left md:text-right">
                    <span className="text-xs text-gray-500 font-mono block">COMPENSATION</span>
                    <span className="text-sm font-display font-semibold text-white mt-0.5 block">{job.salary}</span>
                  </div>
                  
                  <button
                    onClick={() => handleApply(job.title)}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-neonPink to-neonPurple text-white font-display text-xs font-semibold tracking-wider hover:opacity-95 shadow-[0_0_10px_rgba(255,0,127,0.2)] hover:scale-102 transition-all duration-200"
                  >
                    Apply Now
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </section>

      {/* Speculative General Application */}
      <section className="max-w-4xl mx-auto px-6">
        <div className="glass-card rounded-3xl p-10 sm:p-12 border border-glassBorder bg-gradient-to-br from-darkBg via-glassBg/40 to-neonPink/5 text-center relative">
          <span className="text-xs font-mono tracking-widest text-neonPink uppercase">GENERAL SUBMISSION</span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-4 mb-4">
            Don't see a perfect fit?
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed mb-8">
            We're always looking for extraordinary talent to join our ranks. Send us a general application outlining your core competencies, research projects, and alignment with our vision.
          </p>
          <button
            onClick={() => handleApply("General Application")}
            className="px-8 py-3.5 rounded-xl border border-glassBorder hover:border-neonPink/40 bg-glassBg/40 hover:bg-glassBg text-white font-display text-xs font-semibold tracking-wider transition-all duration-300"
          >
            General Application
          </button>
        </div>
      </section>

      {/* Cyber Transmission Notification Modal/Toast */}
      <AnimatePresence>
        {appliedJob && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 glass-card p-4 rounded-xl border border-neonPink/40 flex items-center gap-4 max-w-md shadow-[0_0_30px_rgba(255,0,127,0.15)] bg-darkBg/90"
          >
            <div className="w-8 h-8 rounded-lg bg-neonPink/10 border border-neonPink/20 flex items-center justify-center text-neonPink flex-shrink-0">
              <Send className="w-4 h-4 animate-bounce" />
            </div>
            <div>
              <div className="text-xs font-display font-semibold text-white">TRANSMISSION EN ROUTE</div>
              <div className="text-[10px] text-gray-400 mt-1 leading-relaxed">
                General application portal initialized for <span className="text-neonPink font-semibold">{appliedJob}</span>. Check your terminal connection.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
