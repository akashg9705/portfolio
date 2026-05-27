import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlitchText from "./GlitchText";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertOctagon, RefreshCw } from "lucide-react";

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


export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState("");

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = "Identification required.";
    } else if (formData.name.length < 2) {
      tempErrors.name = "Identifier must be >= 2 characters.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = "Communication node address required.";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Invalid address format.";
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Payload contents required.";
    } else if (formData.message.length < 10) {
      tempErrors.message = "Payload must be >= 10 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when editing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      // Point to our FastAPI backend endpoint
      const backendUrl = "http://localhost:8000/api/contact";
      const response = await fetch(backendUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Server node returned error status.");
      }
    } catch (err) {
      console.error("[FORM SUBMIT ERROR]", err);
      setStatus("error");
      setErrorMessage(err.message || "Failed to establish uplink with server.");
    }
  };

  const contactInfo = [
    { icon: Mail, label: "EMAIL", value: "akashg9705@gmail.com", href: "mailto:akashg9705@gmail.com" },
    { icon: Phone, label: "COMM_LINE", value: "+91 8870913811", href: "tel:+918870913811" },
    { icon: MapPin, label: "GEOLOCATION", value: "Sivakasi, Tamil Nadu, India", href: null },
    { icon: LinkedinIcon, label: "LINKEDIN", value: "linkedin.com/in/akash-gg", href: "https://linkedin.com/in/akash-gg" },
    { icon: GithubIcon, label: "GITHUB_NODE", value: "github.com/akashg9705", href: "https://github.com/akashg9705" }
  ];

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <GlitchText text="CONNECT.SYS" className="text-3xl sm:text-4xl font-extrabold tracking-widest uppercase" neonColor="cyan" />
          <div className="h-[1px] w-24 bg-cyber-cyan mx-auto mt-2 shadow-[0_0_8px_#00f0ff]" />
          <p className="text-cyber-gray font-rajdhani text-sm uppercase tracking-[0.25em] mt-3">ESTABLISH SECURE COMMS LINK</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Contact Details (Left side) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="cyber-panel p-8 border border-cyber-cyan/10 h-full flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-cyber-cyan/10 to-transparent border-t border-r border-cyber-cyan/35" />
              
              <div>
                <h3 className="font-orbitron font-semibold text-lg text-white mb-6 flex items-center gap-2 uppercase">
                  &gt; LINK_DIRECTORY
                </h3>
                
                <div className="space-y-6">
                  {contactInfo.map((info, idx) => {
                    const InfoIcon = info.icon;
                    return (
                      <div key={idx} className="flex items-center space-x-4 group">
                        <div className="p-2.5 rounded bg-white/5 border border-white/10 group-hover:border-cyber-cyan/50 group-hover:bg-cyber-cyan/5 transition-all">
                          <InfoIcon className="w-5 h-5 text-cyber-cyan" />
                        </div>
                        <div>
                          <span className="block font-orbitron text-[9px] text-cyber-gray tracking-widest">
                            {info.label}
                          </span>
                          {info.href ? (
                            <a
                              href={info.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-white hover:text-cyber-cyan font-rajdhani text-lg font-semibold tracking-wide transition-colors"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <span className="text-white font-rajdhani text-lg font-semibold tracking-wide">
                              {info.value}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Encryption Banner */}
              <div className="mt-8 pt-6 border-t border-white/5 select-none font-mono text-[9px] text-cyber-gray/40">
                <span>COMMS_ENCRYPT: AES_256_GCM</span>
                <span className="block">READY FOR TRANSMISSION</span>
              </div>
            </div>
          </div>

          {/* Contact Form (Right side) */}
          <div className="lg:col-span-7">
            <div className="cyber-panel p-8 border border-cyber-pink/10 relative overflow-hidden h-full flex flex-col justify-between">
              <div className="absolute bottom-0 left-0 w-8 h-8 bg-gradient-to-tr from-cyber-pink/10 to-transparent border-b border-l border-cyber-pink/35" />
              
              <div>
                <h3 className="font-orbitron font-semibold text-lg text-white mb-6 flex items-center gap-2 uppercase">
                  &gt; TRANSMIT_PAYLOAD
                </h3>

                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                    >
                      <CheckCircle2 className="w-16 h-16 text-cyber-cyan animate-bounce" />
                      <h4 className="font-orbitron text-xl font-bold text-white tracking-widest">
                        TRANSMISSION COMPLETE
                      </h4>
                      <p className="text-sm text-cyber-gray max-w-sm">
                        Uplink established. Your message has been saved in the logs database. 
                        I will review the payload and connect shortly.
                      </p>
                      <button
                        onClick={() => setStatus("idle")}
                        className="mt-6 px-5 py-2 font-orbitron text-xs font-semibold tracking-widest text-black bg-cyber-cyan border border-cyber-cyan hover:shadow-neon-cyan transition-all"
                      >
                        SEND_NEW_PAYLOAD
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      {/* Name input */}
                      <div>
                        <label className="block font-orbitron text-xs font-semibold tracking-wider text-cyber-gray mb-2 uppercase">
                          SENDER_IDENTIFICATION
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          disabled={status === "loading"}
                          placeholder="e.g. recruit_officer_01"
                          className={`w-full bg-[#0d0f17] border ${
                            errors.name ? "border-cyber-pink" : "border-white/10 focus:border-cyber-cyan focus:shadow-[0_0_8px_rgba(0,240,255,0.15)]"
                          } px-4 py-3 font-rajdhani text-white placeholder-cyber-gray/40 outline-none transition-all`}
                        />
                        {errors.name && (
                          <span className="block font-mono text-[10px] text-cyber-pink mt-1.5 uppercase">
                            ERROR: {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email input */}
                      <div>
                        <label className="block font-orbitron text-xs font-semibold tracking-wider text-cyber-gray mb-2 uppercase">
                          COMMUNICATION_ADDRESS
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled={status === "loading"}
                          placeholder="e.g. officer@corporation.com"
                          className={`w-full bg-[#0d0f17] border ${
                            errors.email ? "border-cyber-pink" : "border-white/10 focus:border-cyber-cyan focus:shadow-[0_0_8px_rgba(0,240,255,0.15)]"
                          } px-4 py-3 font-rajdhani text-white placeholder-cyber-gray/40 outline-none transition-all`}
                        />
                        {errors.email && (
                          <span className="block font-mono text-[10px] text-cyber-pink mt-1.5 uppercase">
                            ERROR: {errors.email}
                          </span>
                        )}
                      </div>

                      {/* Message Input */}
                      <div>
                        <label className="block font-orbitron text-xs font-semibold tracking-wider text-cyber-gray mb-2 uppercase">
                          MESSAGE_PAYLOAD
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          disabled={status === "loading"}
                          rows="4"
                          placeholder="Payload message contents..."
                          className={`w-full bg-[#0d0f17] border ${
                            errors.message ? "border-cyber-pink" : "border-white/10 focus:border-cyber-cyan focus:shadow-[0_0_8px_rgba(0,240,255,0.15)]"
                          } px-4 py-3 font-rajdhani text-white placeholder-cyber-gray/40 outline-none transition-all resize-none`}
                        />
                        {errors.message && (
                          <span className="block font-mono text-[10px] text-cyber-pink mt-1.5 uppercase">
                            ERROR: {errors.message}
                          </span>
                        )}
                      </div>

                      {/* Submit Banner / Button */}
                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        {status === "error" && (
                          <div className="flex items-center gap-2 p-2 border border-cyber-pink/30 bg-cyber-pink/5 text-cyber-pink font-mono text-xs">
                            <AlertOctagon className="w-4 h-4 shrink-0" />
                            <span>{errorMessage}</span>
                          </div>
                        )}
                        <div className="flex-1" />

                        <button
                          type="submit"
                          disabled={status === "loading"}
                          className="px-8 py-3.5 font-orbitron text-sm font-semibold tracking-widest text-black bg-cyber-pink border border-cyber-pink hover:bg-transparent hover:text-cyber-pink hover:shadow-neon-pink disabled:bg-cyber-gray/40 disabled:border-transparent disabled:text-cyber-bg transition-all duration-300 flex items-center justify-center gap-2.5"
                        >
                          {status === "loading" ? (
                            <>
                              <RefreshCw className="w-4 h-4 animate-spin" />
                              TRANSMITTING...
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              INIT_TRANSMIT
                            </>
                          )}
                        </button>
                      </div>

                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
