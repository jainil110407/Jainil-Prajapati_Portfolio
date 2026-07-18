import { motion } from "motion/react";
import { ExternalLink, Github, Database, Cpu, MessageSquare, BarChart3 } from "lucide-react";
import { PORTFOLIO_DATA } from "../data";

export function Projects() {
  const projects = PORTFOLIO_DATA.projects;

  // Custom visual renderers for each project's mockup area (instead of static generic images)
  const renderMockup = (projectId: string) => {
    switch (projectId) {
      case "proj-1": // E-Commerce Web App
        return (
          <div className="relative w-full h-full bg-slate-950/80 rounded-t-2xl border-b border-white/5 flex flex-col p-4 overflow-hidden group-hover:border-b-neon-blue/20 transition-colors duration-300">
            {/* Fake Web Browser bar */}
            <div className="flex gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            {/* Visual simulation of product catalog */}
            <div className="grid grid-cols-3 gap-2.5 h-full">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-lg bg-white/5 border border-white/5 p-2 flex flex-col justify-between">
                  <div className="w-full h-10 rounded bg-neon-blue/5 border border-neon-blue/10 flex items-center justify-center">
                    <Database className="w-4 h-4 text-neon-blue/40" />
                  </div>
                  <div className="space-y-1">
                    <div className="w-3/4 h-1.5 bg-gray-600 rounded" />
                    <div className="w-1/2 h-1 bg-neon-yellow/30 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "proj-2": // AI Chatbot
        return (
          <div className="relative w-full h-full bg-slate-950/80 rounded-t-2xl border-b border-white/5 flex flex-col p-4 overflow-hidden group-hover:border-b-neon-yellow/20 transition-colors duration-300">
            <div className="flex gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            {/* Visual simulation of Chat thread with AI nodes */}
            <div className="flex flex-col gap-2 h-full justify-end pb-2">
              <div className="flex gap-2 items-start max-w-[80%]">
                <div className="w-5 h-5 rounded-full bg-neon-blue/20 flex items-center justify-center text-[8px] text-neon-blue font-bold shrink-0">AI</div>
                <div className="bg-neon-blue/10 border border-neon-blue/20 rounded-xl px-2.5 py-1.5 text-[8px] text-gray-300">
                  How can I optimize your code today?
                </div>
              </div>
              <div className="flex gap-2 items-start max-w-[80%] self-end">
                <div className="bg-white/5 border border-white/10 rounded-xl px-2.5 py-1.5 text-[8px] text-gray-300">
                  Implement an efficient Dijkstra algorithm.
                </div>
              </div>
            </div>
            {/* Neural scan overlay */}
            <div className="absolute top-1/4 right-4 animate-pulse">
              <Cpu className="w-12 h-12 text-neon-yellow/10" />
            </div>
          </div>
        );
      case "proj-3": // Collaboration Hub
        return (
          <div className="relative w-full h-full bg-slate-950/80 rounded-t-2xl border-b border-white/5 flex flex-col p-4 overflow-hidden group-hover:border-b-neon-blue/20 transition-colors duration-300">
            <div className="flex gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            {/* Visual representation of user channels & graph */}
            <div className="flex gap-2 h-full">
              <div className="w-1/4 border-r border-white/5 pr-1 flex flex-col gap-1">
                <div className="w-full h-2 bg-neon-blue/20 rounded" />
                <div className="w-3/4 h-1 bg-white/5 rounded" />
                <div className="w-1/2 h-1 bg-white/5 rounded" />
              </div>
              <div className="flex-1 flex items-center justify-center">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border border-dashed border-neon-blue/40 animate-spin flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-neon-blue" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-neon-yellow animate-ping" />
                </div>
              </div>
            </div>
          </div>
        );
      case "proj-4": // Sorting Visualizer
        return (
          <div className="relative w-full h-full bg-slate-950/80 rounded-t-2xl border-b border-white/5 flex flex-col p-4 overflow-hidden group-hover:border-b-neon-yellow/20 transition-colors duration-300">
            <div className="flex gap-1.5 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
            </div>
            {/* Visual simulation of sorting bars */}
            <div className="flex items-end gap-1.5 h-full px-2 pb-2">
              <div className="w-3 h-[20%] bg-neon-blue/40 rounded-t" />
              <div className="w-3 h-[45%] bg-neon-blue/40 rounded-t" />
              <div className="w-3 h-[85%] bg-neon-yellow/60 rounded-t border border-neon-yellow/40 animate-pulse" />
              <div className="w-3 h-[60%] bg-neon-blue/40 rounded-t" />
              <div className="w-3 h-[30%] bg-neon-blue/40 rounded-t" />
              <div className="w-3 h-[95%] bg-neon-blue/40 rounded-t" />
              <div className="w-3 h-[50%] bg-neon-blue/40 rounded-t" />
            </div>
            <div className="absolute top-2 right-4">
              <BarChart3 className="w-6 h-6 text-neon-blue/20" />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="relative py-24 px-4 max-w-6xl mx-auto overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full bg-neon-yellow/5 blur-[120px] -z-10" />

      {/* Section Title */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight text-white">
          Featured <span className="text-neon-yellow">Projects</span>
        </h2>
        <div className="h-1 w-20 bg-gradient-to-r from-neon-yellow to-neon-blue mt-4 rounded-full" />
        <p className="text-gray-500 font-mono text-xs uppercase tracking-widest mt-3">Exhibiting My Innovations</p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass-card rounded-2xl flex flex-col overflow-hidden border border-white/5 hover:border-neon-blue/20 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)] transition-all duration-300 group h-[440px]"
          >
            {/* Mockup area (takes 45% height) */}
            <div className="h-[40%] w-full overflow-hidden">
              {renderMockup(project.id)}
            </div>

            {/* Details area (takes remainder) */}
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-neon-blue">
                  {project.category}
                </span>
                
                <h3 className="font-display font-extrabold text-xl text-white mt-1 group-hover:text-neon-yellow transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mt-2.5 line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Stack and Action Links */}
              <div className="space-y-4">
                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-[9px] font-mono font-medium tracking-wide bg-white/5 border border-white/5 text-gray-300 px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Action buttons */}
                <div className="flex items-center gap-4 pt-3 border-t border-white/5">
                  <a
                    href={project.liveUrl}
                    className="flex items-center gap-1.5 text-xs font-bold font-display uppercase tracking-wider text-neon-blue hover:text-white transition-colors duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  
                  <a
                    href={project.githubUrl}
                    className="flex items-center gap-1.5 text-xs font-bold font-display uppercase tracking-wider text-neon-yellow hover:text-white transition-colors duration-300"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
