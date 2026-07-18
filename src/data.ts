export interface Skill {
  name: string;
  category: 'languages' | 'frameworks' | 'tools' | 'databases';
  icon: string; // lucide icon name or visual shorthand
  proficiency: number; // 0-100 percentage
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  duration: string;
  location: string;
  bullets: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  type: 'trophy' | 'medal' | 'certificate';
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Jainil Prajapati",
    roles: [
      "Computer Science Student",
      "Full-Stack Developer",
      "UI/UX Enthusiast",
      "Problem Solver"
    ],
    tagline: "Building high-performance, elegant web experiences. Passionate about algorithms, modern UI designs, and building production-ready digital products.",
    bio: "I am a second-year (BE-2) Computer Science Engineering student at The Maharaja Sayajirao University of Baroda (MSU Baroda). Fueled by curiosity and a love for tech, I specialize in crafting modern web applications that blend clean visual aesthetics with solid software engineering principles. I enjoy learning new frameworks, exploring data structures, and contributing to open-source initiatives.",
    stats: [
      { label: "CGPA", value: "8.95" },
      { label: "Projects Completed", value: "12+" },
      { label: "LeetCode Solved", value: "350+" },
      { label: "Hackathons Won", value: "2" }
    ],
    contact: {
      email: "jainil.prajapati110407@gmail.com",
      phone: "+91 8401076448",
      github: "https://github.com", // swap with real links later
      linkedin: "https://linkedin.com", // swap with real links later
      address: "Vadodara, Gujarat, India"
    }
  },
  skills: [
    // Languages
    { name: "C++", category: "languages", icon: "Code2", proficiency: 90 },
    { name: "C", category: "languages", icon: "Code", proficiency: 85 },
    { name: "Java", category: "languages", icon: "Cpu", proficiency: 80 },
    { name: "Python", category: "languages", icon: "Terminal", proficiency: 75 },
    { name: "JavaScript", category: "languages", icon: "Globe", proficiency: 88 },
    { name: "TypeScript", category: "languages", icon: "FileCode", proficiency: 82 },
    
    // Frameworks & Libraries
    { name: "React.js", category: "frameworks", icon: "Atom", proficiency: 88 },
    { name: "Node.js", category: "frameworks", icon: "Server", proficiency: 80 },
    { name: "Express", category: "frameworks", icon: "Layers", proficiency: 82 },
    { name: "Tailwind CSS", category: "frameworks", icon: "Palette", proficiency: 95 },
    
    // Databases
    { name: "MySQL", category: "databases", icon: "Database", proficiency: 85 },
    { name: "MongoDB", category: "databases", icon: "DatabaseZap", proficiency: 78 },
    { name: "PostgreSQL", category: "databases", icon: "DatabaseBackup", proficiency: 70 },
    
    // Tools
    { name: "Git", category: "tools", icon: "GitBranch", proficiency: 85 },
    { name: "GitHub", category: "tools", icon: "Github", proficiency: 90 },
    { name: "VS Code", category: "tools", icon: "Laptop", proficiency: 95 },
    { name: "Figma", category: "tools", icon: "PenTool", proficiency: 75 }
  ] as Skill[],
  
  experience: [
    {
      id: "exp-1",
      role: "Web Development Intern",
      organization: "Spark Tech Solutions",
      duration: "May 2026 - July 2026",
      location: "Vadodara, India",
      bullets: [
        "Collaborated with senior devs to design and build fully responsive React dashboards and landed custom modules with optimized loading speeds.",
        "Integrated high-speed API endpoints using Node.js and Express, improving data synchronization performance across multiple view states.",
        "Refactored codebases with clean Tailwind CSS utilities, aligning design patterns to responsive mobile-first guidelines."
      ]
    },
    {
      id: "exp-2",
      role: "Open Source Contributor",
      organization: "Hacktoberfest & Community Projects",
      duration: "October 2025",
      location: "Remote",
      bullets: [
        "Successfully resolved issues related to state management, layout rendering, and form validation in React packages.",
        "Collaborated with international project maintainers via pull requests, reviewing documentation and expanding test coverage."
      ]
    },
    {
      id: "exp-3",
      role: "Core Technical Member",
      organization: "MSU Baroda CS Club",
      duration: "Aug 2025 - Present",
      location: "MSU Baroda, India",
      bullets: [
        "Organized coding competitions and technical bootcamps for 200+ first-year computer science engineering students.",
        "Assisted in teaching core DSA concepts, helping peers master recursion, pointer manipulation, and dynamic programming."
      ]
    }
  ] as Experience[],
  
  projects: [
    {
      id: "proj-1",
      title: "ElectroMart - Full-Stack E-Commerce",
      description: "An interactive, glassmorphic online marketplace featuring product management, a streamlined multi-step checkout workflow, user authentication, and dynamic dashboards for sellers.",
      tech: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Full-Stack"
    },
    {
      id: "proj-2",
      title: "Aura - AI Companion with Gemini API",
      description: "An intelligent, context-aware chatbot utilizing Google Gemini API. Incorporates dynamic session history, syntax highlighting for code outputs, voice transcription, and customizable system persona settings.",
      tech: ["React.js", "Gemini SDK", "Tailwind CSS", "Node.js"],
      liveUrl: "#",
      githubUrl: "#",
      category: "AI & API"
    },
    {
      id: "proj-3",
      title: "Nexus - Real-Time Collaboration Hub",
      description: "A fast multi-room collaboration application allowing simultaneous chat, instant file-sharing simulations, interactive code scratchpads, and live peer connections over low latency pipelines.",
      tech: ["React.js", "Socket.io", "Express", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Real-Time"
    },
    {
      id: "proj-4",
      title: "Interactive Sorting Visualizer",
      description: "A highly educational web app showing step-by-step execution of major algorithms including Quick Sort, Merge Sort, and Heap Sort. Offers adjustable array sizes, execution speeds, and live performance metrics.",
      tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      category: "Algorithms"
    }
  ] as Project[],
  
  achievements: [
    {
      id: "ach-1",
      title: "Winner - Smart Campus Hackathon 2025",
      issuer: "MSU Baroda Technology Council",
      date: "Sep 2025",
      description: "Built an IoT-integrated parking system prototype featuring dynamic reservation algorithms and a responsive dashboard, competing against 40+ departmental teams.",
      type: "trophy"
    },
    {
      id: "ach-2",
      title: "LeetCode Elite Problem Solver",
      issuer: "LeetCode Platform",
      date: "Ongoing",
      description: "Successfully solved 350+ Medium & Hard difficulty data structures and algorithms problems. Ranked in the top 12% globally on weekly contests.",
      type: "medal"
    },
    {
      id: "ach-3",
      title: "Advanced React & Redux Certification",
      issuer: "Meta / Coursera",
      date: "Dec 2025",
      description: "Completed rigorous coursework spanning context propagation, architectural optimization, custom state management, and declarative testing methods.",
      type: "certificate"
    }
  ] as Achievement[]
};
