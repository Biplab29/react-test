import React from 'react';
import { Mail, Send } from 'lucide-react';

export default function Footer({ setActivePage }) {
  const handleLinkClick = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-glassBorder bg-darkBg/60 backdrop-blur-md pt-20 pb-10 overflow-hidden">
      {/* Decorative top ambient glow line */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-neonPink/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
        
        {/* Brand Bio */}
        <div className="lg:col-span-2 space-y-6">
          <div 
            onClick={() => handleLinkClick('home')} 
            className="flex items-center space-x-2 cursor-pointer group w-max"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-neonPink to-neonPurple flex items-center justify-center shadow-[0_0_10px_rgba(255,0,127,0.3)]">
              <span className="text-white font-display font-extrabold text-sm">X</span>
            </div>
            <span className="text-white font-display font-bold text-lg tracking-wider group-hover:text-neonPink transition-colors duration-300">
              XIONIFY
            </span>
          </div>
          <p className="text-gray-400 text-sm max-w-sm leading-relaxed">
            Architecting the future of digital intelligence. We engineer high-performance systems, cybersecurity grids, and deep learning platforms for global enterprise operations.
          </p>
          <div className="flex items-center space-x-4">
            {/* Custom Twitter / X Logo */}
            <a href="#" className="w-9 h-9 rounded-lg border border-glassBorder flex items-center justify-center text-gray-400 hover:text-neonPink hover:border-neonPink/40 hover:bg-neonPink/5 transition-all duration-300">
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            
            {/* Custom LinkedIn Logo */}
            <a href="#" className="w-9 h-9 rounded-lg border border-glassBorder flex items-center justify-center text-gray-400 hover:text-neonPurple hover:border-neonPurple/40 hover:bg-neonPurple/5 transition-all duration-300">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/>
              </svg>
            </a>
            
            {/* Custom GitHub Logo */}
            <a href="#" className="w-9 h-9 rounded-lg border border-glassBorder flex items-center justify-center text-gray-400 hover:text-neonPink hover:border-neonPink/40 hover:bg-neonPink/5 transition-all duration-300">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Column 1 - Solutions */}
        <div>
          <h4 className="text-white font-display text-xs font-semibold tracking-widest uppercase mb-6">
            Solutions
          </h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li>
              <button onClick={() => handleLinkClick('services')} className="hover:text-white transition-colors duration-200">
                AI & Machine Learning
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('services')} className="hover:text-white transition-colors duration-200">
                Quantum Data Fabric
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('services')} className="hover:text-white transition-colors duration-200">
                Secured Cloud Architectures
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('services')} className="hover:text-white transition-colors duration-200">
                Custom Enterprise Systems
              </button>
            </li>
          </ul>
        </div>

        {/* Column 2 - Company */}
        <div>
          <h4 className="text-white font-display text-xs font-semibold tracking-widest uppercase mb-6">
            Company
          </h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li>
              <button onClick={() => handleLinkClick('about')} className="hover:text-white transition-colors duration-200">
                About Our Vision
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('careers')} className="hover:text-white transition-colors duration-200">
                Join the Architects
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick('contact')} className="hover:text-white transition-colors duration-200">
                Secure Transmission (Contact)
              </button>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors duration-200">
                System Status
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 - Newsletter */}
        <div className="space-y-4">
          <h4 className="text-white font-display text-xs font-semibold tracking-widest uppercase mb-6">
            Global Sync
          </h4>
          <p className="text-gray-400 text-xs leading-relaxed">
            Subscribe to receive firmware logs, engineering breakthroughs, and node releases.
          </p>
          <form 
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center gap-2 border border-glassBorder focus-within:border-neonPink/40 bg-glassBg/40 p-1.5 rounded-xl transition-all duration-300"
          >
            <input 
              type="email" 
              placeholder="operator@domain.com"
              className="bg-transparent border-none text-white text-xs px-2.5 py-1.5 focus:outline-none w-full placeholder-gray-500 font-mono"
            />
            <button 
              type="submit" 
              className="p-2 rounded-lg bg-gradient-to-r from-neonPink to-neonPurple text-white shadow-[0_0_10px_rgba(255,0,127,0.3)] hover:scale-105 transition-transform duration-200"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Sub-footer Section */}
      <div className="max-w-7xl mx-auto px-6 border-t border-glassBorder/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <div>
          &copy; {new Date().getFullYear()} Xionify Technologies. Engineering the future of innovation.
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Security Audit</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Global Offices</a>
        </div>
      </div>
    </footer>
  );
}
