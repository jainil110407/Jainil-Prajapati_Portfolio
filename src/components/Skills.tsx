import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SkillIcon } from "./SkillIcon";
import { PORTFOLIO_DATA } from "../data";

type SkillCategory = "all" | "languages" | "frameworks" | "databases" | "tools";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("all");
  const skills = PORTFOLIO_DATA.skills;

  const categories: { label: string; value: SkillCategory }[] = [
    { label: "All Skills", value: "all" },
    { label: "Languages", value: "languages" },
    { label: "Frameworks & Libs", value: "frameworks" },
    { label: "Databases", value: "databases" },
    { label: "Tools", value: "tools" }
  ];

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="relative py-24 px-4 max-w-6xl mx-auto overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute bottom-10 right-0 w-80 h-80 rounded-full bg-neon-yellow/5 blur-[120px] -z-10" />

      {/* Section Title */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-white">
          My <span className="text-neon-yellow">Skills</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-neon-yellow to-neon-blue mt-4 rounded-full" />
        <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mt-3">Stack & Technical Capabilities</p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.value;
          return (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`relative px-5 py-2.5 rounded-full text-xs font-bold font-display uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                isActive ? "text-dark-base font-extrabold" : "text-gray-400 hover:text-white bg-white/5 border border-white/5"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeCategoryBackground"
                  className="absolute inset-0 bg-gradient-to-r from-neon-yellow to-neon-yellow/80 rounded-full -z-10 shadow-[0_0_20px_rgba(255,230,0,0.35)]"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Skills Card Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
              whileHover={{ scale: 1.03 }}
              className="glass-card rounded-2xl p-5 border border-white/5 hover:border-neon-yellow/20 flex flex-col justify-between group transition-all duration-300 shadow-lg cursor-default h-40"
            >
              {/* Header: Icon & Category Label */}
              <div className="flex justify-between items-start">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 group-hover:bg-white/10 group-hover:border-neon-yellow/20 transition-all duration-300 flex items-center justify-center">
                  <SkillIcon
                    name={skill.name}
                    className="group-hover:scale-110 transition-transform duration-300 w-6 h-6 flex items-center justify-center"
                    size={24}
                  />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 bg-white/5 px-2 py-0.5 rounded-md">
                  {skill.category}
                </span>
              </div>

              {/* Skill Name & Proficiency details */}
              <div className="mt-4">
                <div className="flex justify-between items-end mb-1.5">
                  <span className="font-display font-bold text-sm text-white group-hover:text-neon-yellow transition-colors duration-300">
                    {skill.name}
                  </span>
                  <span className="font-mono text-[10px] text-gray-400">
                    {skill.proficiency}%
                  </span>
                </div>
                
                {/* Proficiency Progress Bar */}
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-neon-blue to-neon-yellow rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
