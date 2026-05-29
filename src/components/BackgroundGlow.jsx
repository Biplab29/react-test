import React from 'react';
import { motion } from 'framer-motion';

export default function BackgroundGlow() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-darkBg pointer-events-none select-none">
      {/* Grid and Dot Overlays */}
      <div className="absolute inset-0 bg-cyber-grid opacity-[0.25]" />
      <div className="absolute inset-0 bg-cyber-dots opacity-[0.35]" />
      
      {/* Pink Glow Blob (Top Left area) */}
      <motion.div
        className="absolute -top-[15%] -left-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-neonPink opacity-[0.12] blur-[130px]"
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 60, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Purple Glow Blob (Bottom Right area) */}
      <motion.div
        className="absolute -bottom-[20%] -right-[10%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-neonPurple opacity-[0.14] blur-[160px]"
        animate={{
          x: [0, -70, 40, 0],
          y: [0, 50, -50, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Subtle Cyan Cyber Glow (Center Right area) */}
      <motion.div
        className="absolute top-[30%] left-[55%] w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] rounded-full bg-[#00f0ff] opacity-[0.05] blur-[120px]"
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -60, 30, 0],
          scale: [0.9, 1.05, 0.95, 0.9],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Vignette-style Radial Fade */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(5,5,5,0.85)_90%)]" />
    </div>
  );
}
