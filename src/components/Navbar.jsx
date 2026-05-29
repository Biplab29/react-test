import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ activePage, setActivePage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Solutions', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'About Us', id: 'about' },
    { name: 'Careers', id: 'careers' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-darkBg/75 backdrop-blur-md border-b border-glassBorder py-4 shadow-lg shadow-black/30' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-neonPink to-neonPurple flex items-center justify-center shadow-[0_0_15px_rgba(255,0,127,0.3)] group-hover:shadow-[0_0_20px_rgba(255,0,127,0.6)] transition-all duration-300">
            <span className="text-white font-display font-extrabold text-lg">X</span>
          </div>
          <span className="text-white font-display font-bold text-xl tracking-wider group-hover:text-neonPink transition-colors duration-300">
            XIONIFY
          </span>
        </div>

        {/* DESKTOP NAV LINKS */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative py-1 font-medium tracking-wide text-sm transition-colors duration-300 ${
                activePage === item.id 
                  ? 'text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.name}
              
              {/* Animated underline */}
              {activePage === item.id && (
                <motion.div 
                  layoutId="activeUnderline"
                  className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-gradient-to-r from-neonPink to-neonPurple shadow-[0_0_8px_rgba(255,0,127,0.8)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* CTA BUTTON */}
        <div className="hidden md:block">
          <button 
            onClick={() => handleNavClick('contact')}
            className="relative px-6 py-2 rounded-full font-display text-xs font-semibold tracking-wider text-white overflow-hidden group transition-all duration-300"
          >
            {/* Background color gradient shift */}
            <span className="absolute inset-0 bg-gradient-to-r from-neonPink to-neonPurple transition-all duration-300 group-hover:opacity-90" />
            <span className="absolute inset-0 bg-gradient-to-r from-neonPurple to-neonPink opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Outer neon border glow */}
            <span className="absolute -inset-[1px] rounded-full border border-white/20 pointer-events-none group-hover:border-white/40 transition-colors duration-300" />
            
            <span className="relative flex items-center gap-1">
              Get Started
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </span>
          </button>
        </div>

        {/* MOBILE BURGER TOGGLE */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-400 hover:text-white focus:outline-none p-1"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-darkBg/95 backdrop-blur-lg border-b border-glassBorder overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left font-display font-medium text-lg tracking-wide py-2 ${
                    activePage === item.id 
                      ? 'text-neonPink' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <button 
                onClick={() => handleNavClick('contact')}
                className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-neonPink to-neonPurple text-white font-display font-semibold text-sm tracking-wide shadow-[0_0_15px_rgba(255,0,127,0.3)] hover:shadow-[0_0_20px_rgba(255,0,127,0.5)] transition-all duration-300"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
