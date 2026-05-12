import TerminalWindow from "@/components/TerminalWindow";

const capabilities = [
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
      { name: "EJS / Handlebars", level: "Advanced" },
    ],
  },
  {
    category: "Data & Infra",
    items: [
      { name: "PostgreSQL / MySQL", level: "Advanced" },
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
];



const levelColor: Record<string, string> = {
  Advanced: "text-[#74dd7e]",
  Intermediate: "text-[#ffb77c]",
  Beginner: "text-[#58a6ff]",
};

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-t border-[#414752] py-16 md:py-24">
      <div className="mb-6 font-display text-xs uppercase tracking-[0.1em] text-[#8b919d]">
        System Configuration
      </div>
      <h2 className="mb-16 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#e5e2e1] md:text-5xl">
        Capabilities<span className="text-[#58a6ff]">.</span>
        <span className="animate-blink text-[#58a6ff]">_</span>
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        {capabilities.map((cap) => (
          <TerminalWindow
            key={cap.category}
            title={`${cap.category.toLowerCase()}.config`}
          >
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-[#8b919d]">
              [{cap.category}]
            </h3>
            <ul className="flex flex-col gap-3">
              {cap.items.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between border-b border-[#30363d] pb-3 last:border-0 last:pb-0"
                >
                  <span className="font-mono text-sm text-[#e5e2e1]">
                    {item.name}
                  </span>
                  <span
                    className={`font-mono text-xs ${levelColor[item.level]}`}
                  >
                    {item.level}
                  </span>
                </li>
              ))}
            </ul>
          </TerminalWindow>
        ))}
      </div>
    </section>
  );
}
