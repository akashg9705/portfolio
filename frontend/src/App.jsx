import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

// Component imports
import BackgroundGrid from "./components/BackgroundGrid";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // Page scroll progress tracker
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-[#05060b] text-cyber-light font-sans selection:bg-cyber-pink selection:text-black">
      {/* Dynamic Background Canvas */}
      <BackgroundGrid />

      {/* Floating scroll progress indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink origin-left z-50 shadow-[0_0_8px_#00f0ff]" 
        style={{ scaleX }} 
      />

      {/* Header / Nav */}
      <Navbar />

      {/* Section Wrappers */}
      <main className="relative z-10">
        <Hero />
        
        {/* Glowing divider between hero and main details */}
        <div className="max-w-6xl mx-auto px-4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent" />
        </div>

        <About />
        
        <div className="max-w-6xl mx-auto px-4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyber-pink/20 to-transparent" />
        </div>

        <Skills />

        <div className="max-w-6xl mx-auto px-4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyber-yellow/20 to-transparent" />
        </div>

        <Projects />

        <div className="max-w-6xl mx-auto px-4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyber-purple/20 to-transparent" />
        </div>

        <Experience />

        <div className="max-w-6xl mx-auto px-4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyber-pink/20 to-transparent" />
        </div>

        <Achievements />

        <div className="max-w-6xl mx-auto px-4">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyber-cyan/20 to-transparent" />
        </div>

        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
