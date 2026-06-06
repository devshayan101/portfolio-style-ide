export const portfolioData = {
  personal: {
    name: "Mohammad Shayan Haq",
    branding: "devShayan",
    role: "Full-Stack Engineer [AI, Native (Mobile & Desktop)]",
    location: "Remote / IST (UTC+5:30)",
    languages: ["JS/TS", "English", "Hindi", "Urdu"],
    os: ["Windows", "Linux"],
    focus: "AI Orchestration, RAG, Native and Desktop Apps, Scalable Web Apps",
    available: true,
    email: "Mohammadshayanwork@gmail.com",
    social: {
      github: "https://github.com/devshayan101",
      linkedin: "https://www.linkedin.com/in/devshayan/",
      twitter: "https://x.com/devshayan101",
    },
    status: {
      availableForFreelance: true,
      openToFullTime: true,
      availableForConsulting: true,
    },
  },
  hero: {
    title: "Building systems that scale",
    highlight: "scale",
    description:
      "Full-stack engineer crafting precise, high-performance applications. Obsessed with clean architecture, developer experience, and the space between design and engineering.",
    terminal: {
      role: "Full-Stack Engineer [AI, Native (Mobile & Desktop)]",
      focus: "RAG / LLM Orchestration",
      stack: [{ "web": "MERN + Next.js" }, { " ai": ["RAG", "langchain"] }, { " native": ["React Native", "Capacitor"] }, { " desktop": "Electron" }]
      //["Next.js", "TypeScript", "Node.js", "MongoDB", "PostgreSQL", "Redis", "BullMQ"],
    },
  },
  about: {
    bio: [
      "I am a Full-Stack & AI Engineer specializing in building intelligent systems that scale. My expertise lies in bridging the gap between robust backend architectures and modern AI workflows like RAG, LangChain, and vector-driven search.",
      "I focus on creating high-performance applications with tRPC, Next.js, and distributed systems using Redis and BullMQ. I believe in engineering solutions that are not only functional but architecturally elegant.",
    ],
  },
  experience: [
    {
      period: "2023 — Present",
      role: "Senior Full-Stack Engineer",
      company: "TechCorp",
      description:
        "Leading frontend architecture for a B2B SaaS platform. Mentoring junior developers and establishing code standards across 4 teams.",
    },
    {
      period: "2021 — 2023",
      role: "Full-Stack Developer",
      company: "StartupXYZ",
      description:
        "Built the core product from 0 to 1. Implemented real-time collaboration features and scaled the platform to 50k users.",
    },
    {
      period: "2019 — 2021",
      role: "Frontend Engineer",
      company: "AgencyCo",
      description:
        "Delivered 20+ client projects using React and Next.js. Specialized in performance optimization and accessibility.",
    },
  ],
  education: [
    {
      period: "Jan 2022 — May 2024",
      degree: "Master of Science - MS, Computer Science",
      institution: "Liverpool John Moores University",
    },
    {
      period: "Sep 2021 — Oct 2022",
      degree: "Postgraduate Diploma, Software Development",
      institution: "International Institute of Information Technology Bangalore",
    },
  ],
  capabilities: [
    {
      category: "Frontend",
      items: [
        { name: "React / Next.js", level: "Advanced" },
        { name: "TypeScript / JS", level: "Advanced" },
        { name: "Tailwind / SASS", level: "Advanced" },
        { name: "HTML5 / CSS3", level: "Advanced" },
        { name: "Ant Design / Bootstrap", level: "Advanced" },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js / Express", level: "Advanced" },
        { name: "tRPC / GraphQL / REST", level: "Advanced" },
        { name: "JWT / OAuth / Clerk", level: "Advanced" },
        { name: "MVC / Architecture", level: "Advanced" },
        //{ name: "EJS / Handlebars", level: "Advanced" },
      ],
    },
    {
      category: "Data & Infra",
      items: [
        // { name: "PostgreSQL / MySQL", level: "Advanced" },
        { name: "MongoDB / ORM", level: "Advanced" },
        { name: "AWS (EC2 / S3 / Lambda)", level: "Advanced" },
        { name: "Redis / BullMQ", level: "Advanced" },
        { name: "Git / SSH / CI-CD", level: "Advanced" },
      ],
    },
    {
      category: "AI & RAG",
      items: [
        { name: "RAG / LangChain", level: "Advanced" },
        { name: "LangGraph / Vector", level: "Advanced" },
        { name: "Vector Embedding", level: "Advanced" },
        { name: "OCR Extraction", level: "Advanced" },
        { name: "Intelligent Search", level: "Advanced" },
      ],
    },
    {
      category: "Mobile Dev",
      items: [
        { name: "Capacitor", level: "Advanced" },
        { name: "Ionic", level: "Advanced" },
        { name: "React Native", level: "Advanced" },
        { name: "Mobile UI / UX", level: "Advanced" },
        { name: "Store Deployment", level: "Intermediate" },
      ],
    },
    {
      category: "Desktop Dev",
      items: [
        { name: "Electron", level: "Advanced" },
        { name: "Desktop Integration", level: "Advanced" },
        { name: "Cross-platform Apps", level: "Advanced" },
        { name: "System APIs", level: "Advanced" },
        { name: "Auto-updates", level: "Intermediate" },
      ],
    },
  ],
  selectedWork: [
    {
      title: "RAGForge",
      description:
        "A scalable developer-centric RAG platform featuring asynchronous ingestion via BullMQ background workers. Implements parallelized embedding batches (10x concurrency), LLM-driven OCR, and native database-side vector operations for high-fidelity retrieval.",
      tags: ["React 19", "tRPC", "Express.js", "BullMQ", "Redis", "MySQL", "Clerk", "Gemini"],
      status: "Production",
      year: "2026",
      liveLink: "https://ragforge-production.up.railway.app/",
      repoLink: "https://github.com/devshayan101/RAGForge",
    },
    {
      title: "Tahqeeq AI",
      description:
        "Advanced AI-powered research platform for Islamic studies. Integrates semantic search, document summarization, and interactive chat modes with a comprehensive Quran/Hadith browser.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Genkit", "Firebase"],
      status: "Production",
      year: "2026",
      liveLink: "https://tahqeeq-ai.vercel.app",
      repoLink: "https://github.com/devshayan101/tahqeeq-ai",
    },
    {
      title: "PathoDesk",
      description:
        "A Laboratory Management System (LMS) designed for modern diagnostic centers. It streamlines patient management, test reports generation, and automated billing workflows.",
      tags: ["Electron.js", "Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
      status: "Production",
      year: "2026",
      liveLink: "https://pathodesk.vercel.app",
      repoLink: "https://github.com/devshayan101/PathoDesk",
    },
    {
      title: "Salat-times 2.0",
      description:
        "A cross-platform mobile utility for accurate prayer timings, Qibla direction, and Islamic calendars. Features a minimal, high-performance UI optimized for mobile devices.",
      tags: ["React Native", "Expo", "TypeScript", "Context API"],
      status: "Production",
      year: "2026",
      liveLink: "#",
      repoLink: "https://github.com/devshayan101/salat-times_2.0",
    },
    {
      title: "Furniture Brochure",
      description:
        "Premium brochure website for high-end furniture brands. Implements glassmorphism aesthetics and smooth Framer Motion animations to showcase luxury products.",
      tags: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      status: "Production",
      year: "2026",
      liveLink: "https://furniture-brochure.vercel.app",
      repoLink: "https://github.com/devshayan101/furniture-brochure",
    },
    {
      title: "School Admission Portal",
      description:
        "Full-stack admission system for educational institutions. Handles the complete lifecycle from application submission and document upload to administrative approval.",
      tags: ["Node.js", "Express", "MongoDB", "EJS", "SCSS"],
      status: "Production",
      year: "2026",
      liveLink: "#",
      repoLink: "https://github.com/devshayan101/school",
    },
    {
      title: "Portfolio Style Terminal",
      description:
        "A terminal-themed personal portfolio showcasing development projects through a high-fidelity command-line interface. Built with precision in Next.js and Tailwind CSS.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Terminal UI"],
      status: "Production",
      year: "2026",
      liveLink: "https://portfolio-style-terminal.vercel.app",
      repoLink: "https://github.com/devshayan101/portfolio-style-terminal",
    },
    {
      title: "ChequeKart",
      description:
        "A precision browser-based cheque printing application supporting major Indian banks. Features real-time calibration, drag-and-drop alignment, and automated number-to-words conversion.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "Bun"],
      status: "Production",
      year: "2026",
      liveLink: "https://chequekart.org",
      repoLink: "https://github.com/devshayan101/cheque-printer",
    },
  ],
  navLinks: [
    { href: "#home", label: "Home" },
    { href: "#capabilities", label: "Capabilities" },
    { href: "#selectedwork", label: "Selected Work" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ],
  meta: {
    year: "2026",
    branch: "main",
    systemStatus: "System Online",
  },
};
