import Link from "next/link";
import TerminalWindow from "@/components/TerminalWindow";

const skills = [
  "React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS",
  "PostgreSQL", "Docker", "AWS", "GraphQL", "Rust",
];

const featuredProjects = [
  {
    title: "E-Commerce Platform",
    description: "Full-stack marketplace with real-time inventory and payment processing.",
    tags: ["Next.js", "Stripe", "Prisma"],
  },
  {
    title: "AI Dashboard",
    description: "Analytics interface for machine learning model performance monitoring.",
    tags: ["React", "D3.js", "Python"],
  },
  {
    title: "DevOps CLI",
    description: "Command-line toolkit for automating cloud infrastructure deployment.",
    tags: ["Rust", "Terraform", "AWS"],
  },
  {
    title: "Mobile SDK",
    description: "Cross-platform SDK for embedded payment widgets.",
    tags: ["TypeScript", "React Native", "Jest"],
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-[1280px] px-6">
      {/* Hero Section */}
      <section className="flex min-h-[80dvh] flex-col justify-center py-16 md:py-24">
        <div className="mb-6 font-display text-xs uppercase tracking-[0.1em] text-[#8b919d]">
          <span className="text-[#74dd7e]">●</span> Available for Work
        </div>

        <h1 className="mb-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#e5e2e1] md:text-6xl lg:text-7xl">
          Building systems
          <br />
          that <span className="text-[#58a6ff]">scale</span>
          <span className="animate-blink text-[#58a6ff]">_</span>
        </h1>

        <p className="mb-10 max-w-xl text-lg leading-[1.7] text-[#c0c7d4]">
          Full-stack engineer crafting precise, high-performance applications.
          Obsessed with clean architecture, developer experience, and the space
          between design and engineering.
        </p>

        <TerminalWindow title="identity.json" className="mb-10 max-w-2xl">
          <pre className="overflow-x-auto text-sm leading-6">
            <code className="font-mono">
              <span className="text-[#8b919d]">{`{`}</span>
              {"\n"}
              <span className="text-[#c0c7d4]">  </span>
              <span className="text-[#74dd7e]">&quot;role&quot;</span>
              <span className="text-[#e5e2e1]">: </span>
              <span className="text-[#ffb77c]">&quot;Full-Stack Engineer&quot;</span>
              <span className="text-[#e5e2e1]">,</span>
              {"\n"}
              <span className="text-[#c0c7d4]">  </span>
              <span className="text-[#74dd7e]">&quot;location&quot;</span>
              <span className="text-[#e5e2e1]">: </span>
              <span className="text-[#ffb77c]">&quot;Remote / UTC+1&quot;</span>
              <span className="text-[#e5e2e1]">,</span>
              {"\n"}
              <span className="text-[#c0c7d4]">  </span>
              <span className="text-[#74dd7e]">&quot;stack&quot;</span>
              <span className="text-[#e5e2e1]">: [</span>
              <span className="text-[#ffb77c]">&quot;React&quot;</span>
              <span className="text-[#e5e2e1]">, </span>
              <span className="text-[#ffb77c]">&quot;Node&quot;</span>
              <span className="text-[#e5e2e1]">, </span>
              <span className="text-[#ffb77c]">&quot;TypeScript&quot;</span>
              <span className="text-[#e5e2e1]">]</span>
              {"\n"}
              <span className="text-[#8b919d]">{`}`}</span>
            </code>
          </pre>
        </TerminalWindow>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/selectedwork"
            className="inline-flex h-12 items-center justify-center bg-[#58a6ff] px-6 text-sm font-semibold text-[#00315c] transition-transform hover:-translate-y-0.5"
          >
            View Selected Work
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center border border-[#8b919d] px-6 text-sm font-medium text-[#e5e2e1] transition-colors hover:border-[#58a6ff] hover:text-[#58a6ff]"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Skills */}
      <section className="border-t border-[#414752] py-16">
        <h2 className="mb-8 font-display text-xs uppercase tracking-[0.1em] text-[#8b919d]">
          Tech Stack
        </h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="border border-[#414752] bg-[#201f1f] px-4 py-2 text-sm font-mono text-[#74dd7e] transition-colors hover:border-[#74dd7e]"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="border-t border-[#414752] py-16">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#e5e2e1]">
            Selected Work
          </h2>
          <Link
            href="/selectedwork"
            className="text-sm text-[#58a6ff] hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <TerminalWindow key={project.title} title={`${project.title.toLowerCase().replace(/\s+/g, "-")}.tsx`}>
              <h3 className="mb-2 font-display text-lg font-semibold text-[#e5e2e1]">
                {project.title}
              </h3>
              <p className="mb-4 text-sm leading-[1.6] text-[#c0c7d4]">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-[#ffb77c]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </TerminalWindow>
          ))}
        </div>
      </section>
    </div>
  );
}
