import TerminalWindow from "@/components/TerminalWindow";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack marketplace with real-time inventory management, Stripe payment processing, and an admin dashboard. Handles 10k+ concurrent users.",
    tags: ["Next.js", "Stripe", "Prisma", "PostgreSQL", "Redis"],
    status: "Production",
    year: "2025",
  },
  {
    title: "AI Dashboard",
    description:
      "Real-time analytics interface for monitoring machine learning model performance. Features custom D3.js visualizations and automated alerting.",
    tags: ["React", "D3.js", "Python", "FastAPI", "WebSockets"],
    status: "Production",
    year: "2025",
  },
  {
    title: "DevOps CLI",
    description:
      "Command-line toolkit written in Rust for automating cloud infrastructure deployment. Reduces deployment time by 80%.",
    tags: ["Rust", "Terraform", "AWS", "GitHub Actions"],
    status: "Open Source",
    year: "2024",
  },
  {
    title: "Mobile SDK",
    description:
      "Cross-platform SDK for embedding payment widgets in third-party applications. Supports iOS, Android, and Web.",
    tags: ["TypeScript", "React Native", "Jest", "Storybook"],
    status: "Production",
    year: "2024",
  },
  {
    title: "Design System",
    description:
      "Internal component library with 50+ accessible components. Used across 8 product teams. Documented with Storybook.",
    tags: ["React", "Tailwind", "Storybook", "A11y"],
    status: "Internal",
    year: "2024",
  },
  {
    title: "Real-Time Chat",
    description:
      "WebSocket-based messaging platform with end-to-end encryption. Supports file sharing, voice messages, and reactions.",
    tags: ["Node.js", "Socket.io", "MongoDB", "WebRTC"],
    status: "Production",
    year: "2023",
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
