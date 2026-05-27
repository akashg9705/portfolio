import React from "react";
import { motion } from "framer-motion";
import GlitchText from "./GlitchText";
import { Cpu, Award, GraduationCap, Server } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  const stats = [
    { label: "B.TECH CGPA", value: "8.6 / 10", desc: "Department Topper", icon: GraduationCap, color: "text-cyber-cyan" },
    { label: "SIH FINALIST", value: "SIH 2025", desc: "E-Commerce Checker", icon: Award, color: "text-cyber-pink" },
    { label: "AI/ML FOCUS", value: "RAG & LLMs", desc: "API Orchestration", icon: Cpu, color: "text-cyber-yellow" },
    { label: "BACKEND DEV", value: "FastAPI", desc: "MySQL & Docker", icon: Server, color: "text-cyber-purple" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <GlitchText text="ABOUT.SYS" className="text-3xl sm:text-4xl font-extrabold tracking-widest uppercase" neonColor="pink" />
          <div className="h-[1px] w-24 bg-cyber-pink mx-auto mt-2 shadow-[0_0_8px_#ff007f]" />
          <p className="text-cyber-gray font-rajdhani text-sm uppercase tracking-[0.25em] mt-3">OPERATIONAL CONFIGURATION AND BIO DATA</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Professional Narrative (Left side) */}
          <motion.div variants={itemVariants} className="lg:col-span-7 space-y-6">
            <div className="cyber-panel p-8 border border-cyber-cyan/10 relative overflow-hidden group">
              {/* Top-right cyber corner cut decoration */}
              <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-cyber-cyan/20 to-transparent border-t border-r border-cyber-cyan" />
              
              <h3 className="font-orbitron font-semibold text-lg text-white mb-4 flex items-center gap-2">
                <TerminalSymbol /> CORE_INTEL_STREAM
              </h3>
              
              <div className="space-y-4 text-cyber-light font-sans text-base leading-relaxed">
                <p>
                  I am a passionate <strong className="text-cyber-cyan">Python Developer</strong> with a specialized focus 
                  on backend systems engineering and artificial intelligence. My technical expertise bridges the gap 
                  between solid backend architectures (using FastAPI) and bleeding-edge AI models (implementing Generative AI 
                  APIs and vector databases for Retrieval-Augmented Generation).
                </p>
                <p>
                  Academically recognized as the <strong className="text-cyber-yellow">Department Topper</strong> during my 
                  B.Tech in Information Technology, I maintain a strong commitment to writing clean, optimized, and containerized 
                  code. I enjoy tackling complex logic tasks, automating redundant processes, and translating product 
                  requirements into secure, deployment-ready backend solutions.
                </p>
                <p>
                  My goal is to design scalable systems that utilize Generative AI effectively. I am highly collaborative, 
                  thrive in agile environments, and love optimizing database transactions and prompt flows to extract 
                  maximum value and performance.
                </p>
              </div>
            </div>

            {/* Academic details */}
            <div className="cyber-panel p-6 border border-cyber-purple/10 flex flex-col md:flex-row justify-between gap-6">
              <div>
                <h4 className="font-orbitron font-bold text-xs text-cyber-purple tracking-widest uppercase mb-1">EDUCATION.DAT</h4>
                <p className="text-white font-rajdhani text-lg font-bold">B.Tech in Information Technology (2022 - 2026)</p>
                <p className="text-cyber-gray text-sm">Nehru Institute of Engineering and Technology</p>
              </div>
              <div className="md:text-right">
                <h4 className="font-orbitron font-bold text-xs text-cyber-purple tracking-widest uppercase mb-1">SECONDARY_SCHOOL.DAT</h4>
                <p className="text-white font-rajdhani text-lg font-bold">Higher Secondary Certificate (2021 - 2022)</p>
                <p className="text-cyber-gray text-sm">Glory Matric Hr Sec School | Score: 86%</p>
              </div>
            </div>
          </motion.div>

          {/* Glowing Stats Cards Grid (Right side) */}
          <motion.div variants={itemVariants} className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={idx} 
                  className="cyber-panel p-6 border border-white/5 relative flex flex-col justify-between h-40 hover:border-cyber-cyan/30 transition-all duration-300 group hover:shadow-[0_0_15px_rgba(0,240,255,0.05)]"
                >
                  <div className="flex justify-between items-start">
                    <span className="font-orbitron text-[10px] tracking-wider text-cyber-gray group-hover:text-white transition-colors">
                      {stat.label}
                    </span>
                    <Icon className={`w-5 h-5 ${stat.color} opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all`} />
                  </div>
                  <div>
                    <h4 className="font-orbitron text-2xl font-bold text-white tracking-wide mb-1">
                      {stat.value}
                    </h4>
                    <p className="text-xs text-cyber-gray">
                      {stat.desc}
                    </p>
                  </div>
                  {/* Neon indicator dot at bottom left */}
                  <span className="absolute bottom-2 left-2 w-1 h-1 rounded-full bg-cyber-pink opacity-40" />
                </div>
              );
            })}
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  );
}

function TerminalSymbol() {
  return (
    <span className="text-cyber-cyan font-mono font-bold select-none">&gt;_</span>
  );
}
