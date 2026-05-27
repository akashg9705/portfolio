import React from "react";
import { motion } from "framer-motion";
import GlitchText from "./GlitchText";
import { Award, Target, Trophy, ChevronRight } from "lucide-react";

export default function Achievements() {
  const achievements = [
    {
      title: "SIH 2025 Finalist",
      subtitle: "Smart India Hackathon",
      detail: "Automated Compliance Checker for E-Commerce Platforms (Problem ID: 25057). Selected among the top national teams to pitch rule-based listings analysis.",
      icon: Trophy,
      color: "pink",
      id: "AWARD_01"
    },
    {
      title: "IIT Madras Hackathon Participant",
      subtitle: "National-Level Competition",
      detail: "Contributed to innovative software solutions in a fast-paced, high-pressure, 24-hour hackathon environment at IIT Madras, interacting with national developers.",
      icon: Target,
      color: "cyan",
      id: "AWARD_02"
    },
    {
      title: "Department Topper",
      subtitle: "B.Tech IT Academic Honor",
      detail: "Formally recognized for outstanding academic performance in B.Tech Information Technology, maintaining a CGPA of 8.6/10 across the curriculum.",
      icon: Award,
      color: "yellow",
      id: "AWARD_03"
    }
  ];

  const colorStyles = {
    pink: {
      text: "text-cyber-pink",
      border: "border-cyber-pink/20 hover:border-cyber-pink/40",
      glow: "hover:shadow-[0_0_15px_rgba(255,0,127,0.1)]",
      bar: "bg-cyber-pink"
    },
    cyan: {
      text: "text-cyber-cyan",
      border: "border-cyber-cyan/20 hover:border-cyber-cyan/40",
      glow: "hover:shadow-[0_0_15px_rgba(0,240,255,0.1)]",
      bar: "bg-cyber-cyan"
    },
    yellow: {
      text: "text-cyber-yellow",
      border: "border-cyber-yellow/20 hover:border-cyber-yellow/40",
      glow: "hover:shadow-[0_0_15px_rgba(252,238,10,0.1)]",
      bar: "bg-cyber-yellow"
    }
  };

  return (
    <section id="achievements" className="py-24 relative bg-cyber-darker/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <GlitchText text="ACHIEVEMENTS.DAT" className="text-3xl sm:text-4xl font-extrabold tracking-widest uppercase" neonColor="pink" />
          <div className="h-[1px] w-24 bg-cyber-pink mx-auto mt-2 shadow-[0_0_8px_#ff007f]" />
          <p className="text-cyber-gray font-rajdhani text-sm uppercase tracking-[0.25em] mt-3">SYSTEM ACQUISITIONS AND HONORS</p>
        </div>

        {/* Terminal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, index) => {
            const styles = colorStyles[item.color] || colorStyles.cyan;
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`cyber-panel p-6 border ${styles.border} ${styles.glow} relative flex flex-col justify-between group rounded transition-all duration-300`}
              >
                {/* Header terminal-bar decoration */}
                <div className="absolute top-0 left-0 w-full h-1 bg-white/5 group-hover:bg-white/10 transition-colors rounded-t overflow-hidden">
                  <div className={`h-full w-12 ${styles.bar}`} />
                </div>

                <div>
                  {/* ID Tag */}
                  <div className="flex justify-between items-center mb-4 mt-2 select-none">
                    <span className="font-mono text-[9px] text-cyber-gray/40">{item.id}</span>
                    <ChevronRight className={`w-3.5 h-3.5 ${styles.text} opacity-50 group-hover:translate-x-1 transition-all`} />
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon className={`w-6 h-6 ${styles.text}`} />
                    <div>
                      <h3 className="font-orbitron font-bold text-white text-base leading-tight">
                        {item.title}
                      </h3>
                      <span className="font-rajdhani text-xs font-semibold tracking-wider text-cyber-gray uppercase">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Detail */}
                  <p className="text-sm text-cyber-light/90 leading-relaxed font-sans mt-3">
                    {item.detail}
                  </p>
                </div>

                {/* Sub corner notch decoration */}
                <div className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r border-white/10 pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
