import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Terminal } from "lucide-react";

interface NavbarProps {
  sections: string[];
}

export function Navbar({ sections }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Detect if scrolled down
      setIsScrolled(window.scrollY > 50);

      // Detect active section based on position
      const scrollPosition = window.scrollY + 120;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar or spacing
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-center p-4 md:p-6 pointer-events-none">
      <motion.nav
        id="navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`w-full pointer-events-auto transition-all duration-500 rounded-full flex items-center justify-between px-6 md:px-8 border border-white/5 shadow-2xl ${
          isScrolled
            ? "max-w-2xl bg-dark-base/70 backdrop-blur-md py-3 shadow-neon-blue/10 border-neon-blue/20 border-glow-blue"
            : "max-w-6xl bg-dark-base/40 backdrop-blur-sm py-4 md:py-5 border-white/10"
        }`}
      >
        {/* Logo / Glowing Dot Area */}
        <div 
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-2 cursor-pointer font-display font-bold text-lg text-white group"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-neon-blue shadow-[0_0_8px_rgba(34,211,238,0.8)] group-hover:bg-neon-yellow transition-colors duration-300"></div>
          <span className="font-bold tracking-tighter text-lg bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-yellow">
            JP.DEV
          </span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-1">
          {sections.map((section) => {
            const isActive = activeSection === section;
            return (
              <li key={section}>
                <button
                  onClick={() => scrollToSection(section)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium font-display uppercase tracking-wider transition-colors duration-300 cursor-pointer ${
                    isActive ? "text-neon-blue" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-neon-blue/10 rounded-full border border-neon-blue/20 -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {capitalize(section)}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Action Button */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollToSection("contact")}
            className="px-5 py-2 rounded-full text-xs font-bold font-display uppercase tracking-wider border border-neon-yellow/30 bg-neon-yellow/10 text-neon-yellow hover:bg-neon-yellow hover:text-dark-base transition-all duration-300 cursor-pointer hover:border-neon-yellow/100 hover:shadow-[0_0_15px_rgba(255,230,0,0.4)]"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-400 hover:text-white focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-20 left-4 right-4 bg-dark-base/95 backdrop-blur-xl border border-neon-blue/20 rounded-3xl p-6 shadow-2xl pointer-events-auto md:hidden"
          >
            <ul className="flex flex-col gap-3">
              {sections.map((section) => {
                const isActive = activeSection === section;
                return (
                  <li key={section}>
                    <button
                      onClick={() => scrollToSection(section)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold font-display uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-neon-blue/10 border border-neon-blue/30 text-neon-blue pl-6"
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {capitalize(section)}
                    </button>
                  </li>
                );
              })}
              <li className="mt-2">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="w-full py-3 rounded-xl text-sm font-bold font-display uppercase tracking-wider text-center border border-neon-yellow bg-neon-yellow/10 text-neon-yellow hover:bg-neon-yellow hover:text-dark-base transition-all duration-300 cursor-pointer"
                >
                  Hire Me
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
