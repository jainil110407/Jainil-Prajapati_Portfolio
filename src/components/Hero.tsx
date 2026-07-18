import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowDown, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../data";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const { name, roles, tagline, contact } = PORTFOLIO_DATA.personal;
  
  // Typewriter states
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const activeRole = roles[roleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(activeRole.substring(0, currentText.length + 1));
        setTypingSpeed(80);

        if (currentText === activeRole) {
          // Pause at the end of the word
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(activeRole.substring(0, currentText.length - 1));
        setTypingSpeed(40);

        if (currentText === "") {
          setIsDeleting(false);
          setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, roles, typingSpeed]);

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-center items-center px-4 overflow-hidden pt-20"
    >
      {/* Background SVG grid with radial mask for high-performance futuristic feel */}
      <div className="absolute inset-0 z-0">
        <svg className="w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="1" />
            </pattern>
            <radialGradient id="fade" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="black" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <mask id="radial-mask">
              <rect width="100%" height="100%" fill="url(#fade)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" mask="url(#radial-mask)" />
        </svg>
      </div>

      {/* Floating Neon Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-neon-blue/10 blur-[100px] animate-float z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-neon-yellow/10 blur-[100px] animate-float-delayed z-0" />

      {/* Interactive content */}
      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center">
        {/* Top welcome chip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="px-4 py-1.5 rounded-full border border-neon-blue/20 bg-neon-blue/5 text-neon-blue font-mono text-xs uppercase tracking-widest mb-6 flex items-center gap-2 border-glow-blue"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-pulse" />
          SYSTEM.INITIALIZE()
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-white mb-4"
        >
          Hi, I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-white to-neon-yellow text-glow-blue">{name}</span>
        </motion.h1>

        {/* Role Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="h-8 sm:h-12 flex items-center justify-center font-mono text-lg sm:text-2xl text-neon-yellow font-medium mb-6"
        >
          <span>{currentText}</span>
          <span className="w-1.5 h-6 sm:h-8 bg-neon-yellow ml-1 animate-pulse" />
        </motion.div>

        {/* Tagline / Bio summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed mb-10"
        >
          {tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto px-4 font-display"
        >
          <button
            onClick={() => onNavigate("projects")}
            className="group relative px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-cyan-400 to-blue-600 text-dark-base shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            Explore Projects
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
          
          <button
            onClick={() => onNavigate("contact")}
            className="px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider border border-white/20 hover:border-neon-blue/50 text-white hover:text-neon-blue backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            Contact Me
          </button>
        </motion.div>

        {/* Social Quick Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex gap-6 text-gray-500 mb-10"
        >
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-blue transition-colors duration-300 hover:scale-110 transform"
            title="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-yellow transition-colors duration-300 hover:scale-110 transform"
            title="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: [0, 1, 0], y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        onClick={() => onNavigate("about")}
        className="absolute bottom-8 flex flex-col items-center gap-2 cursor-pointer group text-gray-500 hover:text-neon-blue transition-colors duration-300"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-gray-500 group-hover:text-neon-blue transition-colors duration-300">Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}
