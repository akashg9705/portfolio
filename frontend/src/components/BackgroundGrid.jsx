import React, { useEffect, useRef } from "react";

export default function BackgroundGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let mouse = { x: -1000, y: -1000 };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    
    // Initial size
    handleResize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const gridSize = 45;

      // Draw interactive grid lines
      ctx.strokeStyle = "rgba(0, 240, 255, 0.035)";
      ctx.lineWidth = 1;

      // Vertical lines
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw mouse radial glow
      if (mouse.x > -1000 && mouse.y > -1000) {
        // Create a radial gradient for cyan glow
        const gradientCyan = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          350
        );
        gradientCyan.addColorStop(0, "rgba(0, 240, 255, 0.1)");
        gradientCyan.addColorStop(0.5, "rgba(168, 85, 247, 0.03)");
        gradientCyan.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = gradientCyan;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 350, 0, Math.PI * 2);
        ctx.fill();

        // Subtle pink highlight exactly at cursor
        const gradientPink = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          80
        );
        gradientPink.addColorStop(0, "rgba(255, 0, 127, 0.08)");
        gradientPink.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = gradientPink;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 80, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw floating nodes or matrix-like sparks occasionally (cyberpunk vibe)
      // Keep it subtle so it's not distracting for recruiters

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 bg-[#040508]"
      />
      {/* Scanline CRT overlay */}
      <div className="cyber-scanlines fixed inset-0 pointer-events-none z-50 opacity-[0.22] mix-blend-overlay" />
      {/* Ambient background light glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-cyber-purple/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-cyber-pink/5 rounded-full blur-[120px] pointer-events-none z-0" />
    </>
  );
}
