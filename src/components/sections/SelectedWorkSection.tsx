import TerminalWindow from "@/components/TerminalWindow";
import { portfolioData } from "@/data/portfolio";

export default function SelectedWorkSection() {
  const { selectedWork } = portfolioData;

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
        {selectedWork.map((project, index) => (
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
              <div className="flex flex-col items-end gap-2 md:pl-8">
                <div className="flex flex-col items-end gap-1">
                  <span className="font-mono text-xs text-[#8b919d]">
                    Status: <span className="text-[#74dd7e]">{project.status}</span>
                  </span>
                  <span className="font-mono text-xs text-[#8b919d]">
                    Year: <span className="text-[#ffb77c]">{project.year}</span>
                  </span>
                </div>
                
                <div className="mt-2 flex gap-4">
                  {project.liveLink && project.liveLink !== "#" && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#58a6ff] hover:underline flex items-center gap-1"
                    >
                      <span>live_demo</span>
                      <span className="text-[10px]">↗</span>
                    </a>
                  )}
                  {project.repoLink && (
                    <a
                      href={project.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#8b919d] hover:text-[#e5e2e1] hover:underline flex items-center gap-1"
                    >
                      <span>source_code</span>
                      <span className="text-[10px]">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </TerminalWindow>
        ))}
      </div>
    </section>
  );
}
