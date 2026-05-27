import { Terminal, Mail } from "lucide-react";

function GithubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}

function LinkedinIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}


export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/5 bg-cyber-darker/60 py-12 relative overflow-hidden z-10">
      {/* Decorative neon blue border slice */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyber-cyan/30 to-transparent" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo and Credits */}
        <div className="flex flex-col items-center md:items-start gap-1.5 text-center md:text-left">
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => scrollTo("home")}
          >
            <div className="w-6 h-6 rounded border border-cyber-cyan/50 flex items-center justify-center bg-cyber-cyan/5">
              <Terminal className="w-3.5 h-3.5 text-cyber-cyan" />
            </div>
            <span className="font-orbitron font-bold tracking-wider text-base text-white">
              AKASH<span className="text-cyber-pink">.G</span>
            </span>
          </div>
          <p className="font-sans text-xs text-cyber-gray/60 mt-1.5">
            Designed & Engineered by Akash G. All Systems Operational.
          </p>
        </div>

        {/* Diagnostic Metadata (Cyber aesthetic) */}
        <div className="hidden lg:flex items-center space-x-8 font-mono text-[9px] text-cyber-gray/40 select-none">
          <div>
            <span className="block text-cyber-cyan font-bold">STATUS: OK</span>
            <span>UPLINK: ACTIVE</span>
          </div>
          <div>
            <span className="block">STACK: REACT + FASTAPI</span>
            <span>LOC: TAMIL NADU, IN</span>
          </div>
        </div>

        {/* Social Nodes */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/akashg9705"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded border border-white/5 bg-white/5 hover:bg-cyber-cyan/10 hover:border-cyber-cyan/40 text-cyber-gray hover:text-cyber-cyan transition-all"
            title="GitHub Node"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/akash-gg"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded border border-white/5 bg-white/5 hover:bg-cyber-cyan/10 hover:border-cyber-cyan/40 text-cyber-gray hover:text-cyber-cyan transition-all"
            title="LinkedIn Node"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href="mailto:akashg9705@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded border border-white/5 bg-white/5 hover:bg-cyber-cyan/10 hover:border-cyber-cyan/40 text-cyber-gray hover:text-cyber-cyan transition-all"
            title="Mail Uplink"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-8 pt-4 border-t border-white/5 select-none">
        <span className="font-mono text-[9px] text-cyber-gray/30">
          &copy; {currentYear} AKASH G. VERSION // 1.0.0 // PROTOCOL_APPROVED
        </span>
      </div>
    </footer>
  );
}
