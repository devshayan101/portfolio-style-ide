import TerminalWindow from "@/components/TerminalWindow";

const experiences = [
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
];

const education = [
  {
    period: "2015 — 2019",
    degree: "BSc Computer Science",
    institution: "University of Technology",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-[#414752] py-16 md:py-24">
      <div className="mb-6 font-display text-xs uppercase tracking-[0.1em] text-[#8b919d]">
        System Profile
      </div>
      <h2 className="mb-16 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#e5e2e1] md:text-5xl">
        About Me<span className="text-[#58a6ff]">.</span>
        <span className="animate-blink text-[#58a6ff]">_</span>
      </h2>

      <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        {/* Bio Card */}
        <TerminalWindow title="bio.md">
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-[1.7] text-[#c0c7d4]">
              I am a Full-Stack & AI Engineer specializing in building intelligent systems
              that scale. My expertise lies in bridging the gap between robust backend architectures
              and modern AI workflows like RAG, LangChain, and vector-driven search.
            </p>
            <p className="text-sm leading-[1.7] text-[#c0c7d4]">
              I focus on creating high-performance applications with tRPC, Next.js, and
              distributed systems using Redis and BullMQ. I believe in engineering
              solutions that are not only functional but architecturally elegant.
            </p>
            <div className="mt-2 flex flex-col gap-2 font-mono text-xs text-[#8b919d]">
              <span>
                Location: <span className="text-[#ffb77c]">Remote / IST (UTC+5:30)</span>
              </span>
              <span>
                Languages: <span className="text-[#74dd7e]">JS/TS, Python, English, Urdu</span>
              </span>
              <span>
                Focus: <span className="text-[#58a6ff]">AI Orchestration & RAG</span>
              </span>
              <span>
                OS: <span className="text-[#58a6ff]">Windows / Linux</span>
              </span>
            </div>

          </div>
        </TerminalWindow>

        {/* Experience */}
        <div className="flex flex-col gap-6">
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#8b919d]">
            Experience
          </h3>
          {experiences.map((exp) => (
            <TerminalWindow
              key={exp.period}
              title={`${exp.company.toLowerCase().replace(/\s+/g, "-")}.log`}
            >
              <div className="mb-1 font-mono text-xs text-[#8b919d]">
                {exp.period}
              </div>
              <h4 className="mb-1 font-display text-lg font-semibold text-[#e5e2e1]">
                {exp.role}
              </h4>
              <div className="mb-3 font-mono text-sm text-[#58a6ff]">
                @{exp.company}
              </div>
              <p className="text-sm leading-[1.6] text-[#c0c7d4]">
                {exp.description}
              </p>
            </TerminalWindow>
          ))}

          <h3 className="mt-4 font-display text-sm font-semibold uppercase tracking-wider text-[#8b919d]">
            Education
          </h3>
          {education.map((edu) => (
            <TerminalWindow
              key={edu.period}
              title={`${edu.institution.toLowerCase().replace(/\s+/g, "-")}.cert`}
            >
              <div className="mb-1 font-mono text-xs text-[#8b919d]">
                {edu.period}
              </div>
              <h4 className="font-display text-lg font-semibold text-[#e5e2e1]">
                {edu.degree}
              </h4>
              <div className="font-mono text-sm text-[#58a6ff]">
                @{edu.institution}
              </div>
            </TerminalWindow>
          ))}
        </div>
      </div>
    </section>
  );
}
