/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: "#050505",
        neonPink: {
          DEFAULT: "#ff007f",
          glow: "rgba(255, 0, 127, 0.35)",
          glowSoft: "rgba(255, 0, 127, 0.08)",
        },
        neonPurple: {
          DEFAULT: "#a020f0",
          glow: "rgba(160, 32, 240, 0.35)",
          glowSoft: "rgba(160, 32, 240, 0.08)",
        },
        glassBg: "rgba(10, 10, 14, 0.6)",
        glassBorder: "rgba(255, 255, 255, 0.06)",
        glassBorderActive: "rgba(255, 0, 127, 0.4)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Orbitron", "sans-serif"],
      },
      animation: {
        'pulse-slow': 'pulse 12s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}
