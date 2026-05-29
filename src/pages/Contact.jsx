import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Mail, Phone, Send, ShieldAlert, CheckCircle, Database } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Innovation Partnerships',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const hqCards = [
    {
      icon: <MapPin className="w-5 h-5 text-neonPink" />,
      title: "Global HQ",
      detail: "Cyberport 3, Level 9, Core F\n100 Cyberport Road, Hong Kong",
      linkText: "View Node Location"
    },
    {
      icon: <Mail className="w-5 h-5 text-neonPurple" />,
      title: "Secure Email",
      detail: "uplink@xionify.technologies",
      linkText: "Copy Cryptographic Address"
    },
    {
      icon: <Phone className="w-5 h-5 text-neonPink" />,
      title: "Direct Line",
      detail: "+852 2843 1900",
      linkText: "Call Router Gateway"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);
    
    // Simulate server transmission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', subject: 'Innovation Partnerships', message: '' });
      
      // Auto-hide success banner after 5s
      setTimeout(() => {
        setIsSent(false);
      }, 6000);
    }, 2500);
  };

  return (
    <div className="relative pt-32 pb-24 overflow-hidden">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="max-w-3xl">
          <span className="text-xs font-mono tracking-widest text-neonPink uppercase">TRANSMISSION LINK</span>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white mt-4 mb-6 leading-tight">
            Let's Engineer the <span className="text-gradient-neon font-black">Future</span>.
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Have a project in mind or want to explore how Xionify can accelerate your digital transformation? Reach out to our technical team today.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-32">
        
        {/* Contact Form Section */}
        <div className="lg:col-span-7">
          <div className="glass-card p-8 rounded-3xl border border-glassBorder relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-neonPink/5 rounded-full blur-3xl pointer-events-none" />
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-500">
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-darkBg/60 border border-glassBorder focus:border-neonPink/40 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:shadow-[0_0_15px_rgba(255,0,127,0.1)] transition-all placeholder-gray-600"
                  />
                </div>
                
                {/* Email Address */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-500">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@xionify.tech"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-darkBg/60 border border-glassBorder focus:border-neonPink/40 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:shadow-[0_0_15px_rgba(255,0,127,0.1)] transition-all placeholder-gray-600"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-500">
                  Subject
                </label>
                <div className="relative">
                  <select 
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-darkBg/60 border border-glassBorder focus:border-neonPink/40 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:shadow-[0_0_15px_rgba(255,0,127,0.1)] transition-all appearance-none cursor-pointer"
                  >
                    <option className="bg-[#0b0b0f] text-white">Innovation Partnerships</option>
                    <option className="bg-[#0b0b0f] text-white">Enterprise Infrastructure Customization</option>
                    <option className="bg-[#0b0b0f] text-white">Zero-Trust Security Audits</option>
                    <option className="bg-[#0b0b0f] text-white">General Inquiry</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    &#9662;
                  </div>
                </div>
              </div>

              {/* Project Brief */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono tracking-widest uppercase text-gray-500">
                  Project Brief
                </label>
                <textarea 
                  required
                  rows="5"
                  placeholder="Tell us about your vision..."
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-darkBg/60 border border-glassBorder focus:border-neonPink/40 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:shadow-[0_0_15px_rgba(255,0,127,0.1)] transition-all placeholder-gray-600 resize-none"
                />
              </div>

              {/* Submit button */}
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-neonPink to-neonPurple text-white font-display font-bold text-sm tracking-wider shadow-[0_0_20px_rgba(255,0,127,0.3)] hover:shadow-[0_0_30px_rgba(255,0,127,0.5)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Database className="w-4 h-4 animate-spin" />
                    TRANSMITTING SIGNAL...
                  </>
                ) : (
                  <>
                    Initialize Transmission
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

            </form>
          </div>
        </div>

        {/* Info Grid Section */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* HQ & Address details */}
          <div className="glass-card p-8 rounded-3xl border border-glassBorder space-y-8 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-neonPurple/5 rounded-full blur-3xl pointer-events-none" />
            {hqCards.map((hq, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-glassBg border border-glassBorder flex items-center justify-center text-white flex-shrink-0">
                  {hq.icon}
                </div>
                <div>
                  <h4 className="text-white font-display text-xs font-semibold tracking-wider uppercase">
                    {hq.title}
                  </h4>
                  <p className="text-gray-400 text-xs sm:text-sm mt-2 whitespace-pre-line leading-relaxed font-light">
                    {hq.detail}
                  </p>
                  <button className="text-[10px] font-mono tracking-wider uppercase text-gray-500 hover:text-neonPink transition-colors mt-3">
                    {hq.linkText} &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Map Visual Panel */}
          <div className="glass-card rounded-3xl border border-glassBorder overflow-hidden relative">
            <img 
              src="/cyberpunk_map.png" 
              alt="Global Active Nodes" 
              className="w-full h-auto object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-transparent to-transparent opacity-45" />
            
            {/* Blinking Live Node indicators */}
            <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1 bg-darkBg/80 backdrop-blur-md rounded-full border border-glassBorder">
              <span className="w-2 h-2 bg-neonPink rounded-full animate-ping" />
              <span className="text-[8px] font-mono tracking-widest text-white uppercase">LIVE NODE: HK-CENTRAL</span>
            </div>
          </div>

        </div>

      </section>

      {/* Cyber Transmission Notification Banner */}
      <AnimatePresence>
        {isSent && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-8 left-8 right-8 md:left-auto md:right-8 z-50 glass-card p-6 rounded-2xl border border-neonPink/40 max-w-md shadow-[0_0_40px_rgba(255,0,127,0.2)] bg-darkBg/95"
          >
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-neonPink/10 border border-neonPink/20 flex items-center justify-center text-neonPink flex-shrink-0">
                <CheckCircle className="w-5 h-5 animate-bounce" />
              </div>
              <div className="space-y-1">
                <h4 className="text-white font-display text-sm font-semibold">TRANSMISSION ESTABLISHED</h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Your cryptographic query payload was successfully pushed to Xionify Central. An operator will sync with your address within 24 hours.
                </p>
                <div className="text-[9px] text-neonPink font-mono pt-1">
                  TRANS_HASH_SEC: 0x9fE4...A12B
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
