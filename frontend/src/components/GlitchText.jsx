import React, { useState, useEffect } from "react";

export default function GlitchText({ text, className = "", neonColor = "cyan" }) {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    // Periodically trigger a subtle glitch
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const neonColors = {
    cyan: "text-cyber-cyan text-neon-cyan",
    pink: "text-cyber-pink text-neon-pink",
    purple: "text-cyber-purple text-neon-purple",
    yellow: "text-cyber-yellow text-neon-yellow"
  };

  const glowClass = neonColors[neonColor] || neonColors.cyan;

  return (
    <span
      className={`glitch-text inline-block relative cursor-default font-orbitron select-none ${glowClass} ${
        isGlitching ? "animate-glitch" : ""
      } ${className}`}
      data-text={text}
      onMouseEnter={() => setIsGlitching(true)}
      onMouseLeave={() => setIsGlitching(false)}
    >
      {text}
    </span>
  );
}
