import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../data";

export function Experience() {
  const experiences = PORTFOLIO_DATA.experience;

  return (
    <section id="experience" className="relative py-24 px-4 max-w-5xl mx-auto overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full bg-neon-blue/5 blur-[100px] -z-10" />

      {/* Section Title */}
      <div className="flex flex-col items-center mb-20 text-center">
        <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-white">
          My <span className="text-neon-blue">Journey</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-yellow mt-4 rounded-full" />
        <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mt-3">Work History & Experience</p>
      </div>

      {/* Vertical Timeline Container */}
      <div className="relative border-l border-white/10 md:border-l-0 md:flex md:flex-col md:items-center">
        {/* Central Vertical Line (Desktop only) */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-[1px] bg-gradient-to-b from-neon-blue via-neon-yellow to-transparent" />

        {/* Timeline Items */}
        <div className="space-y-12 md:space-y-16 w-full">
          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={exp.id} 
                className="relative flex flex-col md:flex-row md:justify-between items-start md:items-center w-full group"
              >
                {/* Desktop Left side node buffer */}
                <div className={`hidden md:block w-1/2 ${isEven ? "pr-12 text-right" : "order-last pl-12 text-left"}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  >
                    <span className="font-mono text-xs text-neon-blue bg-neon-blue/5 px-3 py-1 rounded-full border border-neon-blue/20 border-glow-blue uppercase tracking-widest">
                      {exp.duration}
                    </span>
                    <h3 className="font-display font-extrabold text-xl text-white mt-3 group-hover:text-neon-blue transition-colors duration-300">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-neon-yellow font-medium mt-1 font-mono">
                      {exp.organization}
                    </p>
                    <p className="text-xs text-gray-500 font-mono mt-1 flex items-center justify-end gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </p>
                  </motion.div>
                </div>

                {/* Central Circle Node */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-10">
                  <div className="w-8 h-8 rounded-full bg-dark-base border border-white/10 flex items-center justify-center shadow-lg group-hover:border-neon-blue/50 group-hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300">
                    <Briefcase className="w-4 h-4 text-neon-blue group-hover:text-neon-yellow transition-colors duration-300" />
                  </div>
                </div>

                {/* Glassmorphic Description Card Side */}
                <div className={`w-full md:w-1/2 pl-8 md:pl-0 ${isEven ? "md:pl-12" : "md:pr-12"}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="glass-card rounded-2xl p-6 border border-white/5 hover:border-neon-blue/20 hover:shadow-[0_0_20px_rgba(0,240,255,0.05)] transition-all duration-300"
                  >
                    {/* Mobile Only Header info */}
                    <div className="md:hidden mb-4">
                      <span className="font-mono text-[10px] text-neon-blue bg-neon-blue/5 px-2.5 py-0.5 rounded-full border border-neon-blue/20">
                        {exp.duration}
                      </span>
                      <h3 className="font-display font-extrabold text-lg text-white mt-2">
                        {exp.role}
                      </h3>
                      <p className="text-xs text-neon-yellow font-mono font-medium">
                        {exp.organization}
                      </p>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-3">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                          <ChevronRight className="w-4 h-4 text-neon-yellow shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
