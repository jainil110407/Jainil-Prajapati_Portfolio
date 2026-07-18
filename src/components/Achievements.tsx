import { motion } from "motion/react";
import { Trophy, Medal, Award, Calendar, ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "../data";

export function Achievements() {
  const achievements = PORTFOLIO_DATA.achievements;

  const typeIcons = {
    trophy: <Trophy className="w-6 h-6 text-neon-yellow animate-pulse" />,
    medal: <Medal className="w-6 h-6 text-neon-blue" />,
    certificate: <Award className="w-6 h-6 text-neon-blue" />
  };

  return (
    <section id="achievements" className="relative py-24 px-4 max-w-6xl mx-auto overflow-hidden">
      {/* Decorative background visual blob */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full bg-neon-blue/5 blur-[120px] -z-10" />

      {/* Section Title */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-white">
          Honors & <span className="text-neon-blue">Awards</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-yellow mt-4 rounded-full" />
        <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mt-3">Recognitions & Certifications</p>
      </div>

      {/* Achievements Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {achievements.map((ach, idx) => (
          <motion.div
            key={ach.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="glass-card rounded-2xl p-6 border border-white/5 hover:border-neon-yellow/20 hover:shadow-[0_0_25px_rgba(255,230,0,0.08)] transition-all duration-300 flex flex-col justify-between h-80 relative group"
          >
            {/* Top Info Bar */}
            <div>
              <div className="flex justify-between items-start mb-6">
                {/* Glowing Icon Frame */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-neon-yellow/5 group-hover:border-neon-yellow/30 transition-all duration-300">
                  {typeIcons[ach.type]}
                </div>
                
                {/* Date Badge */}
                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/5 rounded-full text-[10px] font-mono text-gray-400">
                  <Calendar className="w-3 h-3 text-neon-blue" />
                  {ach.date}
                </div>
              </div>

              {/* Title & Issuer */}
              <h3 className="font-display font-extrabold text-lg text-white group-hover:text-neon-blue transition-colors duration-300 line-clamp-2">
                {ach.title}
              </h3>
              
              <p className="text-xs text-neon-yellow font-mono font-medium mt-1 uppercase tracking-wider">
                {ach.issuer}
              </p>
              
              {/* Short description */}
              <p className="text-gray-400 text-xs leading-relaxed mt-4 line-clamp-3">
                {ach.description}
              </p>
            </div>

            {/* Micro aesthetic element */}
            <div className="absolute bottom-4 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-[10px] font-mono text-neon-blue flex items-center gap-1">
                Verified <span className="w-1.5 h-1.5 rounded-full bg-neon-blue" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
