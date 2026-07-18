import { motion } from "motion/react";
import { ArrowUp, Heart } from "lucide-react";

export function Footer() {
  const currentYear = 2026; // Static for precision, align with current meta date 2026

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="relative border-t border-white/5 bg-slate-950/40 backdrop-blur-md py-12 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Credit details */}
        <div className="text-center md:text-left">
          <div className="font-display font-bold text-lg text-white">
            Jainil <span className="text-neon-blue">Prajapati</span>
          </div>
          <p className="text-xs text-gray-500 font-mono mt-1">
            © {currentYear} // All rights reserved. Designed with dual neon theme.
          </p>
        </div>

        {/* Decorative dynamic state note */}
        <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-1">
          Made with <Heart className="w-3.5 h-3.5 text-neon-yellow fill-neon-yellow" /> for the future of computer engineering
        </div>

        {/* Back to top dynamic button */}
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-neon-blue hover:border-neon-blue hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all duration-300 group cursor-pointer"
          title="Back to top"
        >
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
        </button>
      </div>
    </footer>
  );
}
