import React from "react";
import { motion } from "framer-motion";
import GlitchText from "./GlitchText";
import { Code, Box, Cpu, Cloud, Database, CpuIcon, Layers } from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "LANGUAGES",
      icon: Code,
      color: "border-neon-cyan",
      textColor: "text-cyber-cyan",
      skills: ["Python (Advanced)", "JavaScript (React Ecosystem)", "SQL (MySQL)", "HTML5 / CSS3"]
    },
    {
      title: "FRAMEWORKS & LIBS",
      icon: Layers,
      color: "border-neon-purple",
      textColor: "text-cyber-purple",
      skills: ["FastAPI", "Streamlit", "Pandas", "NumPy", "Pydantic", "SQLAlchemy", "React.js"]
    },
    {
      title: "AI / MACHINE LEARNING",
      icon: Cpu,
      color: "border-neon-pink",
      textColor: "text-cyber-pink",
      skills: [
        "Generative AI Integration",
        "Retrieval-Augmented Generation (RAG)",
        "LLM API Orchestration (OpenAI, Gemini, Claude)",
        "Prompt Engineering & Tuning",
        "Vector Embeddings & Retrieval"
      ]
    },
    {
      title: "CLOUD & DEPLOYMENT",
      icon: Cloud,
      color: "border-neon-yellow",
      textColor: "text-cyber-yellow",
      skills: ["Google Cloud Platform (GCP)", "Docker Containerization", "Vercel Deployment", "Render hosting"]
    },
    {
      title: "DATABASES",
      icon: Database,
      color: "border-neon-cyan",
      textColor: "text-cyber-cyan",
      skills: ["MySQL Database ", "Structured Queries (SQL)", "JSON Document Storage", "Local Storage First"]
    },
    {
      title: "DEVELOPER TOOLS",
      icon: Box,
      color: "border-neon-purple",
      textColor: "text-cyber-purple",
      skills: ["Git & Version Control", "GitHub Actions & Workflows", "N8N Workflow Automation", "Postman API Testing", "Power BI", "VS Code IDE"]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <section id="skills" className="py-24 relative">
      {/* Decorative vertical side lines */}
      <div className="absolute top-10 left-4 w-[1px] h-[80%] bg-gradient-to-b from-transparent via-cyber-cyan/15 to-transparent hidden md:block" />
      <div className="absolute top-10 right-4 w-[1px] h-[80%] bg-gradient-to-b from-transparent via-cyber-pink/15 to-transparent hidden md:block" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <GlitchText text="SKILL.SET" className="text-3xl sm:text-4xl font-extrabold tracking-widest uppercase" neonColor="cyan" />
          <div className="h-[1px] w-24 bg-cyber-cyan mx-auto mt-2 shadow-[0_0_8px_#00f0ff]" />
          <p className="text-cyber-gray font-rajdhani text-sm uppercase tracking-[0.25em] mt-3">TECHNICAL REPOSITORY & FRAMEWORK MAP</p>
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`cyber-panel p-6 border border-white/5 relative group transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between`}
              >
                {/* Border glowing hover outline */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded border-2 ${category.color === 'border-neon-cyan' ? 'border-cyber-cyan/35 shadow-[0_0_15px_rgba(0,240,255,0.15)]' : category.color === 'border-neon-pink' ? 'border-cyber-pink/35 shadow-[0_0_15px_rgba(255,0,127,0.15)]' : category.color === 'border-neon-yellow' ? 'border-cyber-yellow/35 shadow-[0_0_15px_rgba(252,238,10,0.15)]' : 'border-cyber-purple/35 shadow-[0_0_15px_rgba(168,85,247,0.15)]'}`} />

                <div>
                  {/* Category Header */}
                  <div className="flex items-center space-x-3 mb-6 pb-3 border-b border-white/10">
                    <div className="p-2 rounded bg-white/5 border border-white/10 group-hover:bg-white/10 group-hover:border-white/20 transition-all">
                      <IconComponent className={`w-5 h-5 ${category.textColor}`} />
                    </div>
                    <h3 className="font-orbitron text-sm font-bold tracking-widest text-white uppercase">
                      {category.title}
                    </h3>
                  </div>

                  {/* Skills List */}
                  <ul className="space-y-3.5 mb-4">
                    {category.skills.map((skill, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        {/* Terminal arrow symbol */}
                        <span className={`font-mono text-xs font-bold ${category.textColor} mt-1 select-none`}>
                          &gt;
                        </span>
                        <span className="text-cyber-light font-rajdhani text-base tracking-wide font-medium">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Subtext info */}
                <div className="mt-4 pt-2 border-t border-white/5 text-[9px] font-mono text-cyber-gray/40 flex justify-between select-none">
                  <span>MODULE_ID // 0{index + 1}</span>
                  <span>SYSTEM_STABLE</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
