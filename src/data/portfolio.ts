export const portfolioData = {
  personal: {
    name: "Mohammad Shayan Haq",
    branding: "shayanDev",
    role: "Full-Stack Engineer [AI, Native (Mobile & Desktop)]",
    location: "Remote / IST (UTC+5:30)",
    languages: ["JS/TS", "English", "Hindi", "Urdu"],
    os: ["Windows", "Linux"],
    focus: "AI Orchestration, RAG, Native and Desktop Apps, Scalable Web Apps",
    available: true,
    email: "Mohammadshayanwork@gmail.com",
    social: {
      github: "https://github.com/devshayan101",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
    status: {
      availableForFreelance: true,
      openToFullTime: true,
      availableForConsulting: false,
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
      period: "2015 — 2019",
      degree: "BSc Computer Science",
      institution: "University of Technology",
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
      title: "RAGForge Platform",
      description:
        "A comprehensive platform for building and managing RAG pipelines. Features document ingestion, vector embeddings orchestration, and a tRPC-powered backend for seamless AI integration.",
      tags: ["Next.js", "tRPC", "PostgreSQL", "Redis", "LangChain"],
      status: "Production",
      year: "2026",
      liveLink: "https://ragforge.shayan.dev",
      repoLink: "https://github.com/devshayan101/ragforge",
    },
    {
      title: "Tahqeeq AI",
      description:
        "An intelligent chat interface that leverages RAGForge's vector search capabilities to provide grounded AI responses. Optimized for speed and architectural modularity.",
      tags: ["React", "tRPC", "Drizzle ORM", "Genkit", "Tailwind CSS"],
      status: "Production",
      year: "2026",
      liveLink: "https://tahqeeq.shayan.dev",
      repoLink: "https://github.com/devshayan101/tahqeeq-ai",
    },
    {
      title: "Portfolio Terminal",
      description:
        "A developer-centric portfolio designed with a terminal aesthetic. Built to showcase technical proficiency through a high-performance, responsive interface.",
      tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion"],
      status: "Production",
      year: "2026",
      liveLink: "https://shayan.dev",
      repoLink: "https://github.com/devshayan101/portfolio-terminal",
    },
    {
      title: "Mobile Payment SDK",
      description:
        "Cross-platform SDK for embedding payment widgets in third-party applications using Capacitor and Ionic. Supports multi-chain authentication.",
      tags: ["Capacitor", "Ionic", "TypeScript", "React Native"],
      status: "Production",
      year: "2025",
      liveLink: "#",
      repoLink: "https://github.com/devshayan101/mobile-payment-sdk",
    },
    {
      title: "Distributed Task Queue",
      description:
        "High-throughput task processing system built with BullMQ and Redis to handle asynchronous background jobs and data synchronization.",
      tags: ["Node.js", "Redis", "BullMQ", "TypeScript"],
      status: "Production",
      year: "2025",
      liveLink: "#",
      repoLink: "https://github.com/devshayan101/distributed-task-queue",
    },
    {
      title: "OCR Extraction Engine",
      description:
        "Automated pipeline for extracting structured data from documents using AI-driven OCR techniques and vector storage.",
      tags: ["Python", "LangChain", "Vector DB", "FastAPI"],
      status: "Production",
      year: "2024",
      liveLink: "#",
      repoLink: "https://github.com/devshayan101/ocr-extraction-engine",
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
