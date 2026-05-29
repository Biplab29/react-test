import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackgroundGlow from './components/BackgroundGlow';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Careers from './pages/Careers';
import Contact from './pages/Contact';

export default function App() {
  const [activePage, setActivePage] = useState('home');

  // Smooth scroll to top on page navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home setActivePage={setActivePage} />;
      case 'about':
        return <About setActivePage={setActivePage} />;
      case 'services':
        return <Services setActivePage={setActivePage} />;
      case 'careers':
        return <Careers />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-darkBg text-gray-200 font-sans selection:bg-neonPink selection:text-white">
      
      {/* High-fidelity abstract ambient glow background */}
      <BackgroundGlow />

      {/* Sticky transparent header navigation */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main content page container with continuous animations */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Premium Footer with quick-links and global sync subscription */}
      <Footer setActivePage={setActivePage} />
      
    </div>
  );
}
