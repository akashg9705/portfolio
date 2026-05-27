import React from "react";
import { motion } from "framer-motion";
import GlitchText from "./GlitchText";
import { ExternalLink, Cpu, ShieldAlert, Quote, MessageSquare, Briefcase } from "lucide-react";

function GithubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}


export default function Projects() {
  const projectsList = [
    {
      title: "RAG-Based Document Query System",
      tech: ["Python", "Streamlit", "Retrieval-Augmented Gen", "LLM API", "Vector Embeddings"],
      desc: "Designed and implemented a Retrieval-Augmented Generation (RAG) pipeline that ingests uploaded documents and generates context-aware responses using an LLM. Features natural language querying and vector-retrieval pipeline.",
      github: "https://github.com/akashg9705/rag_model",
      live: null,
      icon: Cpu,
      color: "cyan",
      tag: "FEATURED_PROJECT // AI_RAG"
    },
    {
      title: "Automated E-Commerce Compliance Checker",
      tech: ["Python", "Rule-Based Validation", "Browser Extension", "Chrome DevTools"],
      desc: "Smart India Hackathon (SIH) 2025 Finalist project (Problem ID: 25057). Built a browser extension to verify product listings against regulatory standards using a modular validation rules engine, saving compliance review effort.",
      github: "https://github.com/akashg9705", // Fallback to user github
      live: null,
      icon: ShieldAlert,
      color: "pink",
      tag: "SIH_FINALIST // SEC_COMP"
    },
    {
      title: "Quotes Generator SaaS",
      tech: ["Python", "React", "API Integration", "Vercel", "Render"],
      desc: "Developed a production-ready SaaS application featuring backend-driven content generation with real-time API data retrieval and processing, deployed and scaled on Vercel and Render.",
      github: "https://github.com/akashg9705",
      live: "https://react-quotes-ten.vercel.app",
      icon: Quote,
      color: "yellow",
      tag: "SAAS_RELEASE // WEB_APP"
    },
    {
      title: "IPL Results Telegram Bot",
      tech: ["Python", "Telegram Bot API", "API Integration", "JSON Datasets"],
      desc: "An automated Telegram bot that fetches and delivers real-time IPL match results to subscribers, integrating the Telegram Bot API for automated messaging and structured dataset queries.",
      github: "https://github.com/akashg9705",
      live: null,
      icon: MessageSquare,
      color: "purple",
      tag: "AUTOMATION // SOCIAL_BOT"
    },
    {
      title: "Mini Project Suite",
      tech: ["Python", "MySQL", "Streamlit", "Auth Systems", "File Uploader"],
      desc: "Built multiple backend-driven applications including an authentication system, file uploader, and task manager using MySQL for structured data storage and retrieval; emphasized reusable and maintainable backend architecture.",
      github: "https://github.com/akashg9705",
      live: null,
      icon: Briefcase,
      color: "cyan",
      tag: "UTILITIES // SYSTEM_SUITE"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const colorStyles = {
    cyan: {
      border: "hover:border-cyber-cyan/35",
      text: "text-cyber-cyan",
      glow: "hover:shadow-[0_0_18px_rgba(0,240,255,0.12)]",
      badge: "bg-cyber-cyan/5 text-cyber-cyan border-cyber-cyan/20"
    },
    pink: {
      border: "hover:border-cyber-pink/35",
      text: "text-cyber-pink",
      glow: "hover:shadow-[0_0_18px_rgba(255,0,127,0.12)]",
      badge: "bg-cyber-pink/5 text-cyber-pink border-cyber-pink/20"
    },
    yellow: {
      border: "hover:border-cyber-yellow/35",
      text: "text-cyber-yellow",
      glow: "hover:shadow-[0_0_18px_rgba(252,238,10,0.12)]",
      badge: "bg-cyber-yellow/5 text-cyber-yellow border-cyber-yellow/20"
    },
    purple: {
      border: "hover:border-cyber-purple/35",
      text: "text-cyber-purple",
      glow: "hover:shadow-[0_0_18px_rgba(168,85,247,0.12)]",
      badge: "bg-cyber-purple/5 text-cyber-purple border-cyber-purple/20"
    }
  };

  return (
    <section id="projects" className="py-24 relative bg-cyber-darker/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <GlitchText text="PROJECT.REPO" className="text-3xl sm:text-4xl font-extrabold tracking-widest uppercase" neonColor="yellow" />
          <div className="h-[1px] w-24 bg-cyber-yellow mx-auto mt-2 shadow-[0_0_8px_#fcee0a]" />
          <p className="text-cyber-gray font-rajdhani text-sm uppercase tracking-[0.25em] mt-3">DEPLOYED SCHEMATICS AND APPLICATIONS</p>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projectsList.map((project, index) => {
            const styles = colorStyles[project.color] || colorStyles.cyan;
            const ProjectIcon = project.icon;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`cyber-panel p-6 border border-white/5 relative flex flex-col justify-between transition-all duration-500 rounded h-full ${styles.border} ${styles.glow} group`}
              >
                <div>
                  {/* Holographic Header Detail */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-mono text-[9px] text-cyber-gray/40 tracking-wider">
                      {project.tag}
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-cyber-gray/30 group-hover:bg-cyber-cyan transition-colors" />
                  </div>

                  {/* Title & Icon */}
                  <div className="flex items-start space-x-3 mb-4">
                    <div className={`p-2 rounded bg-white/5 border border-white/10 group-hover:scale-110 transition-transform`}>
                      <ProjectIcon className={`w-5 h-5 ${styles.text}`} />
                    </div>
                    <h3 className="font-orbitron text-lg font-bold text-white leading-snug group-hover:text-cyber-cyan transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-cyber-gray/80 leading-relaxed mb-6 font-sans">
                    {project.desc}
                  </p>
                </div>

                <div>
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((techItem, idx) => (
                      <span
                        key={idx}
                        className={`text-[10px] font-rajdhani font-semibold tracking-wider px-2 py-0.5 border ${styles.badge} uppercase`}
                      >
                        {techItem}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-3 pt-4 border-t border-white/5">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 font-orbitron text-xs font-semibold tracking-widest text-cyber-gray border border-white/10 hover:text-white hover:border-cyber-cyan hover:shadow-[0_0_8px_rgba(0,240,255,0.2)] transition-all duration-300 flex items-center justify-center gap-1.5"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        SRC_CODE
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 font-orbitron text-xs font-semibold tracking-widest text-black bg-cyber-pink border border-cyber-pink hover:bg-transparent hover:text-cyber-pink hover:shadow-neon-pink transition-all duration-300 flex items-center justify-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        LIVE_DEMO
                      </a>
                    )}
                  </div>
                </div>

                {/* Aesthetic Cyber Corner Lines */}
                <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-white/15 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-white/15 pointer-events-none" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
