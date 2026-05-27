import React from "react";
import { motion } from "framer-motion";
import GlitchText from "./GlitchText";
import { Briefcase, Calendar, MapPin, CheckCircle } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Generative AI Intern",
      company: "Oxtix Technologies",
      location: "Remote / Hybrid",
      duration: "09/2025 – 10/2025",
      points: [
        "Developed and deployed Generative AI application prototypes addressing real-world business problem statements, reducing manual solution-design effort by streamlining prototype-to-delivery workflows.",
        "Implemented AI-driven automation solutions by integrating large language model (LLM) APIs into backend workflows, enabling automated processing of repetitive tasks.",
        "Applied prompt engineering techniques to optimize model output quality and relevance, improving response accuracy across multiple use cases."
      ],
      color: "cyan",
      tag: "DEPT_AI // INTERN_09"
    }
  ];

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <GlitchText text="EXPERIENCE.LOG" className="text-3xl sm:text-4xl font-extrabold tracking-widest uppercase" neonColor="purple" />
          <div className="h-[1px] w-24 bg-cyber-purple mx-auto mt-2 shadow-[0_0_8px_#a855f7]" />
          <p className="text-cyber-gray font-rajdhani text-sm uppercase tracking-[0.25em] mt-3">WORK CHRONOLOGY AND CORE ENGAGEMENTS</p>
        </div>

        {/* Timeline container */}
        <div className="relative border-l-2 border-cyber-purple/20 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Timeline Connector Dot */}
              <span className="absolute -left-[45px] md:-left-[61px] top-1.5 w-6 h-6 rounded-full bg-cyber-bg border-2 border-cyber-purple flex items-center justify-center shadow-[0_0_10px_#a855f7] z-10">
                <span className="w-2.5 h-2.5 rounded-full bg-cyber-cyan animate-pulse" />
              </span>

              {/* Glowing horizontal connector line */}
              <span className="absolute -left-[32px] md:-left-[48px] top-4.5 w-8 h-[1px] bg-cyber-purple/40" />

              {/* Card */}
              <div className="cyber-panel p-6 sm:p-8 border border-cyber-purple/10 hover:border-cyber-purple/35 transition-all duration-300 relative group shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
                {/* Tech tag marker */}
                <div className="absolute top-0 right-0 px-3 py-1 bg-cyber-purple/10 border-b border-l border-cyber-purple/20 text-[9px] font-mono text-cyber-purple tracking-widest uppercase">
                  {exp.tag}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h3 className="font-orbitron text-xl font-bold text-white group-hover:text-cyber-cyan transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex items-center space-x-2 text-cyber-cyan font-rajdhani font-semibold tracking-wider text-base mt-1">
                      <Briefcase className="w-4 h-4 text-cyber-purple" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 text-xs text-cyber-gray font-mono">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-cyber-pink" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-cyber-pink" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-4 text-cyber-light font-sans text-base leading-relaxed">
                  {exp.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-cyber-pink shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
