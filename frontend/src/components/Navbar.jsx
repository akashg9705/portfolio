import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal, Cpu } from "lucide-react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "SYSTEM.INIT" },
    { id: "about", label: "ABOUT" },
    { id: "skills", label: "SKILLS" },
    { id: "projects", label: "PROJECTS" },
    { id: "experience", label: "EXPERIENCE" },
    { id: "achievements", label: "AWARDS" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background dark-opacity change
      setScrolled(window.scrollY > 20);

      // Active section detection
      const scrollPosition = window.scrollY + 150;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${scrolled
          ? "bg-cyber-bg/80 backdrop-blur-md border-b border-cyber-cyan/20 py-3 shadow-lg"
          : "bg-transparent py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <div
          className="flex items-center space-x-2 cursor-pointer group"
          onClick={() => scrollTo("home")}
        >
          <div className="w-8 h-8 rounded border border-cyber-cyan flex items-center justify-center bg-cyber-cyan/10 group-hover:bg-cyber-cyan/25 transition-all duration-300 shadow-[0_0_8px_rgba(0,240,255,0.2)]">
            <Terminal className="w-4 h-4 text-cyber-cyan" />
          </div>
          <span className="font-orbitron font-black tracking-wider text-xl text-white group-hover:text-cyber-cyan transition-colors duration-300">
            AKASH<span className="text-cyber-pink">.G</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-3 py-1.5 font-rajdhani text-sm font-semibold tracking-widest transition-colors duration-300 ${isActive ? "text-cyber-cyan font-bold" : "text-cyber-gray hover:text-cyber-light"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 border border-cyber-cyan/30 bg-cyber-cyan/5 rounded shadow-[0_0_6px_rgba(0,240,255,0.1)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  >
                    <span className="absolute top-0 left-0 w-1 h-1 bg-cyber-cyan" />
                    <span className="absolute bottom-0 right-0 w-1 h-1 bg-cyber-pink" />
                  </motion.span>
                )}
                {item.label}
              </button>
            );
          })}

          <button
            onClick={() => scrollTo("contact")}
            className="ml-4 px-4 py-1.5 font-orbitron text-xs font-semibold tracking-wider border border-cyber-pink text-cyber-pink hover:bg-cyber-pink/15 hover:shadow-neon-pink transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              CONNECT.EXE
            </span>
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 rounded border border-cyber-cyan/30 text-cyber-gray hover:text-cyber-cyan hover:border-cyber-cyan transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cyber-bg/95 backdrop-blur-lg border-b border-cyber-cyan/20 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`block w-full text-left px-4 py-2.5 font-rajdhani text-base font-semibold tracking-wider border-l-2 transition-all ${isActive
                        ? "border-cyber-cyan bg-cyber-cyan/5 text-cyber-cyan shadow-[inset_4px_0_10px_rgba(0,240,255,0.05)]"
                        : "border-transparent text-cyber-gray hover:text-cyber-light hover:border-cyber-cyan/40"
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="pt-4 px-4">
                <button
                  onClick={() => scrollTo("contact")}
                  className="w-full py-2.5 font-orbitron text-sm font-semibold tracking-widest bg-cyber-pink hover:bg-cyber-pink/80 text-black shadow-neon-pink transition-all flex items-center justify-center gap-2"
                >
                  <Cpu className="w-4 h-4" />
                  CONNECT.EXE
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
