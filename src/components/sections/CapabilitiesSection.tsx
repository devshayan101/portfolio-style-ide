import TerminalWindow from "@/components/TerminalWindow";
import { portfolioData } from "@/data/portfolio";

const levelColor: Record<string, string> = {
  Advanced: "text-[#74dd7e]",
  Intermediate: "text-[#ffb77c]",
  Beginner: "text-[#58a6ff]",
};

export default function CapabilitiesSection() {
  const { capabilities } = portfolioData;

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
