import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Code, Download, Play } from "lucide-react";

export default function Hero() {
  const roles = [
    "Python Developer",
    "Backend Developer",
    "Generative AI & RAG Developer",
    "Automation & API Architect",
    "UI/UX Enthusiast"
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullText = roles[currentRoleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(75);

        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(35);

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

        {/* Cinematic Grid Decors */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-4 inline-flex items-center gap-2 px-3 py-1 border border-cyber-cyan/30 bg-cyber-cyan/5 rounded-full text-cyber-cyan font-orbitron text-xs tracking-[0.2em]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan animate-pulse" />
          SYSTEM_READY // VER_3.11.9
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-5xl sm:text-7xl md:text-8xl font-orbitron font-extrabold tracking-tight text-white mb-6 uppercase"
        >
          AKASH <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-pink text-neon-cyan">G</span>
        </motion.h1>

        {/* Animated Typing Effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="h-10 sm:h-12 flex items-center justify-center mb-8"
        >
          <span className="font-rajdhani text-2xl sm:text-3xl font-semibold tracking-widest text-cyber-gray">
            [&nbsp;
            <span className="text-cyber-light font-mono text-neon-yellow">
              {currentText}
            </span>
            <span className="animate-pulse text-cyber-cyan font-bold">|</span>
            &nbsp;]
          </span>
        </motion.div>

        {/* Short Bio Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-cyber-gray leading-relaxed mb-10 px-4"
        >
          Python developer engineering high-performance RESTful APIs, intelligent Generative AI agents,
          Retrieval-Augmented Generation (RAG) pipelines, and robust database backends. Focused on writing
          clean, containerized, and deployment-ready automation systems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 px-4"
        >
          {/* CTA 1: View Projects */}
          <button
            onClick={() => scrollTo("projects")}
            className="w-full sm:w-auto px-8 py-3.5 font-orbitron text-sm font-semibold tracking-widest text-black bg-cyber-cyan border border-cyber-cyan hover:bg-transparent hover:text-cyber-cyan hover:shadow-neon-cyan transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            INITIALIZE.PROJECTS
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* CTA 2: Contact */}
          <button
            onClick={() => scrollTo("contact")}
            className="w-full sm:w-auto px-8 py-3.5 font-orbitron text-sm font-semibold tracking-widest text-white border border-cyber-pink hover:bg-cyber-pink/10 hover:shadow-neon-pink transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Code className="w-4 h-4 text-cyber-pink" />
            CONTACT.SYS
          </button>

          {/* CTA 3: Resume */}
          <a
            href="/resu.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 font-orbitron text-sm font-semibold tracking-widest text-cyber-yellow border border-cyber-yellow hover:bg-cyber-yellow/10 hover:shadow-neon-yellow transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            DOWNLOAD_RESUME
          </a>
        </motion.div>

      </div>

      {/* Decorative Cybernetic borders at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent opacity-30" />
    </section>
  );
}
