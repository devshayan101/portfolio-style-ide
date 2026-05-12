import TerminalWindow from "@/components/TerminalWindow";

const projects = [
  {
    title: "RAGForge Platform",
    description:
      "A comprehensive platform for building and managing RAG pipelines. Features document ingestion, vector embeddings orchestration, and a tRPC-powered backend for seamless AI integration.",
    tags: ["Next.js", "tRPC", "PostgreSQL", "Redis", "LangChain"],
    status: "Production",
    year: "2026",
  },
  {
    title: "Tahqeeq AI",
    description:
      "An intelligent chat interface that leverages RAGForge's vector search capabilities to provide grounded AI responses. Optimized for speed and architectural modularity.",
    tags: ["React", "tRPC", "Drizzle ORM", "Genkit", "Tailwind CSS"],
    status: "Production",
    year: "2026",
  },
  {
    title: "Portfolio Terminal",
    description:
      "A developer-centric portfolio designed with a terminal aesthetic. Built to showcase technical proficiency through a high-performance, responsive interface.",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion"],
    status: "Production",
    year: "2026",
  },
  {
    title: "Mobile Payment SDK",
    description:
      "Cross-platform SDK for embedding payment widgets in third-party applications using Capacitor and Ionic. Supports multi-chain authentication.",
    tags: ["Capacitor", "Ionic", "TypeScript", "React Native"],
    status: "Production",
    year: "2025",
  },
  {
    title: "Distributed Task Queue",
    description:
      "High-throughput task processing system built with BullMQ and Redis to handle asynchronous background jobs and data synchronization.",
    tags: ["Node.js", "Redis", "BullMQ", "TypeScript"],
    status: "Production",
    year: "2025",
  },
  {
    title: "OCR Extraction Engine",
    description:
      "Automated pipeline for extracting structured data from documents using AI-driven OCR techniques and vector storage.",
    tags: ["Python", "LangChain", "Vector DB", "FastAPI"],
    status: "Production",
    year: "2024",
  },
];


export default function SelectedWorkSection() {
  return (
    <section id="selectedwork" className="border-t border-[#414752] py-16 md:py-24">
      <div className="mb-6 font-display text-xs uppercase tracking-[0.1em] text-[#8b919d]">
        Repository Index
      </div>
      <h2 className="mb-16 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#e5e2e1] md:text-5xl">
        Selected Work<span className="text-[#58a6ff]">.</span>
        <span className="animate-blink text-[#58a6ff]">_</span>
      </h2>

      <div className="flex flex-col gap-6">
        {projects.map((project, index) => (
          <TerminalWindow
            key={project.title}
            title={`${index + 1}. ${project.title.toLowerCase().replace(/\s+/g, "-")}.project`}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex-1">
                <h3 className="mb-2 font-display text-xl font-semibold text-[#e5e2e1]">
                  {project.title}
                </h3>
                <p className="mb-4 max-w-2xl text-sm leading-[1.6] text-[#c0c7d4]">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#414752] bg-[#0d1117] px-3 py-1 text-xs font-mono text-[#74dd7e]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 md:pl-8">
                <span className="font-mono text-xs text-[#8b919d]">
                  Status: <span className="text-[#74dd7e]">{project.status}</span>
                </span>
                <span className="font-mono text-xs text-[#8b919d]">
                  Year: <span className="text-[#ffb77c]">{project.year}</span>
                </span>
              </div>
            </div>
          </TerminalWindow>
        ))}
      </div>
    </section>
  );
}
