import { motion } from "motion/react";
import { GraduationCap, Award, Code2, Users } from "lucide-react";
import { PORTFOLIO_DATA } from "../data";

export function About() {
  const { bio, stats, name } = PORTFOLIO_DATA.personal;

  // Icon mapping for stats
  const statIcons = [
    <GraduationCap className="w-5 h-5 text-neon-blue" />,
    <Code2 className="w-5 h-5 text-neon-yellow" />,
    <Award className="w-5 h-5 text-neon-blue" />,
    <Users className="w-5 h-5 text-neon-yellow" />
  ];

  return (
    <section id="about" className="relative py-24 px-4 max-w-6xl mx-auto overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-neon-blue/5 blur-[120px] -z-10" />

      {/* Section Title */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-white">
          About <span className="text-neon-blue">Me</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-neon-blue to-neon-yellow mt-4 rounded-full" />
        <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mt-3">The Student Behind The Terminal</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Profile Avatar / Interactive Illustration Side */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 group">
            {/* Pulsing Backlight */}
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-blue to-neon-yellow rounded-3xl opacity-25 blur-xl group-hover:opacity-40 transition-opacity duration-500" />
            
            {/* Spinning Orbit Ring */}
            <div className="absolute -inset-4 rounded-3xl border border-dashed border-neon-blue/30 animate-[spin_40s_linear_infinite]" />
            <div className="absolute -inset-8 rounded-3xl border border-dashed border-neon-yellow/20 animate-[spin_60s_linear_infinite_reverse]" />

            {/* Inner Profile Card Frame */}
            <div className="w-full h-full rounded-3xl bg-dark-base border border-white/10 overflow-hidden flex flex-col items-center justify-center p-6 relative z-10 shadow-2xl transition-all duration-500 group-hover:border-neon-blue/40 group-hover:shadow-[0_0_30px_rgba(0,240,255,0.15)]">
              {/* Futuristic Vector Avatar placeholder */}
              <svg className="w-32 h-32 text-gray-700 mb-4" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Glowing head circle */}
                <circle cx="50" cy="40" r="22" className="stroke-neon-blue/20 fill-dark-base" strokeWidth="2" />
                <circle cx="50" cy="40" r="14" className="fill-neon-blue/10 stroke-neon-blue/40" strokeWidth="1.5" />
                {/* Face feature nodes */}
                <circle cx="43" cy="38" r="1.5" className="fill-neon-blue" />
                <circle cx="57" cy="38" r="1.5" className="fill-neon-blue" />
                <path d="M 45 48 Q 50 51 55 48" className="stroke-neon-blue" strokeWidth="1.5" strokeLinecap="round" />
                
                {/* Cybersecurity/Tech network links around the avatar */}
                <line x1="15" y1="20" x2="32" y2="30" className="stroke-neon-blue/30" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="85" y1="20" x2="68" y2="30" className="stroke-neon-yellow/30" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="15" cy="20" r="3" className="fill-neon-blue animate-pulse" />
                <circle cx="85" cy="20" r="3" className="fill-neon-yellow animate-pulse" />

                {/* Cybernetic shoulders */}
                <path d="M 15 85 C 15 70, 30 65, 50 65 C 70 65, 85 70, 85 85" className="stroke-neon-yellow/30 fill-dark-base" strokeWidth="2" />
                <path d="M 23 85 C 23 75, 33 71, 50 71 C 67 71, 77 75, 77 85" className="stroke-neon-yellow/50 fill-neon-yellow/5" strokeWidth="1" />
              </svg>

              <div className="text-center font-display">
                <h3 className="font-bold text-white tracking-wide text-lg">{name}</h3>
                <p className="text-xs text-neon-blue font-mono mt-1">SYSTEMS // ENGINEER</p>
              </div>

              {/* Decorative data scan line overlay */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-blue/30 to-transparent animate-[bounce_4s_infinite]" />
            </div>
          </div>
        </motion.div>

        {/* Bio Text and Stats Bento Grid */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col justify-between"
        >
          {/* Bio glass card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 mb-8 border border-white/5 hover:border-neon-blue/20 transition-all duration-300 shadow-xl">
            <h3 className="font-display font-semibold text-lg sm:text-xl text-white mb-4 flex items-center gap-2">
              <span className="text-neon-blue font-mono">&gt;_</span> Hello, World!
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
              {bio}
            </p>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-mono text-neon-yellow/95 border-l-2 border-neon-yellow/50 pl-4">
              Currently exploring deep tech, advanced data structures, and the absolute power of modern full-stack frameworks. Highly motivated to implement industry-standard software and secure systems.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-4 border border-white/5 hover:border-neon-yellow/20 hover:shadow-[0_0_20px_rgba(255,230,0,0.05)] transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  {statIcons[idx]}
                </div>
                <div>
                  <div className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 font-mono text-[10px] sm:text-xs uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
