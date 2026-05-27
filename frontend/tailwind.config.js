/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#05060b",      // Deep dark base
          darker: "#020306",  // Pitch black secondary
          card: "rgba(10, 12, 22, 0.65)", // Glassmorphism card
          cyan: "#00f0ff",    // Neon cyan
          pink: "#ff007f",    // Neon pink
          purple: "#a855f7",  // Neon purple
          yellow: "#fcee0a",  // Cyberpunk Edgerunners signature yellow
          gray: "#8f9bb3",    // Text slate
          light: "#e4e7eb"    // Readable high contrast text
        }
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        rajdhani: ["Rajdhani", "sans-serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["Fira Code", "monospace"]
      },
      boxShadow: {
        "neon-cyan": "0 0 8px rgba(0, 240, 255, 0.6), 0 0 20px rgba(0, 240, 255, 0.2)",
        "neon-pink": "0 0 8px rgba(255, 0, 127, 0.6), 0 0 20px rgba(255, 0, 127, 0.2)",
        "neon-purple": "0 0 8px rgba(168, 85, 247, 0.6), 0 0 20px rgba(168, 85, 247, 0.2)",
        "neon-yellow": "0 0 8px rgba(252, 238, 10, 0.6), 0 0 20px rgba(252, 238, 10, 0.2)",
        "glass": "inset 0 1px 1px rgba(255, 255, 255, 0.05), 0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      animation: {
        "scanline": "scanline 8s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "grid-move": "gridMove 20s linear infinite",
        "glitch": "glitch 1.5s infinite"
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        gridMove: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(40px)" }
        },
        glitch: {
          "0%, 100%": { clipPath: "inset(40% 0 61% 0)" },
          "20%": { clipPath: "inset(92% 0 1% 0)" },
          "40%": { clipPath: "inset(25% 0 58% 0)" },
          "60%": { clipPath: "inset(75% 0 5% 0)" },
          "80%": { clipPath: "inset(12% 0 85% 0)" }
        }
      }
    },
  },
  plugins: [],
}
