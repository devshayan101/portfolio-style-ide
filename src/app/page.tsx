import Link from "next/link";
import TerminalWindow from "@/components/TerminalWindow";
import AboutSection from "@/components/sections/AboutSection";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import SelectedWorkSection from "@/components/sections/SelectedWorkSection";
import ContactSection from "@/components/sections/ContactSection";
import { portfolioData } from "@/data/portfolio";

export default function Home() {
  const { hero, personal } = portfolioData;

  return (
    <div className="mx-auto max-w-[1280px] px-6">
      {/* Hero Section */}
      <section id="home" className="flex min-h-[90dvh] flex-col justify-center py-16 md:py-24">
        <div className="mb-6 flex items-center gap-4">
          <div className="font-display text-xs uppercase tracking-[0.1em] text-[#8b919d]">
            <span className="text-[#74dd7e]">●</span> Available for Work
          </div>
          <div className="h-px w-8 bg-[#414752]" />
          <div className="font-mono text-xs text-[#58a6ff]">
            v{portfolioData.meta.year}.{portfolioData.meta.branch}
          </div>
        </div>

        <div className="mb-4 font-mono text-lg text-[#58a6ff]">
          &gt; whoami: <span className="text-[#e5e2e1]">{personal.name}</span>
        </div>

        <h1 className="mb-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#e5e2e1] md:text-6xl lg:text-7xl">
          {hero.title.split(hero.highlight)[0]}
          <span className="text-[#58a6ff]">{hero.highlight}</span>
          {hero.title.split(hero.highlight)[1]}
          <span className="animate-blink text-[#58a6ff]">_</span>
        </h1>

        <p className="mb-10 max-w-xl text-lg leading-[1.7] text-[#c0c7d4]">
          {hero.description}
        </p>

        <TerminalWindow title="identity.json" className="mb-10 max-w-2xl">
          <pre className="whitespace-pre-wrap break-words text-sm leading-6">
            <code className="font-mono">
              <span className="text-[#8b919d]">{`{`}</span>
              {"\n"}
              <span className="text-[#c0c7d4]">  </span>
              <span className="text-[#74dd7e]">&quot;name&quot;</span>
              <span className="text-[#e5e2e1]">: </span>
              <span className="text-[#ffb77c]">&quot;{personal.name}&quot;</span>
              <span className="text-[#e5e2e1]">,</span>
              {"\n"}
              <span className="text-[#c0c7d4]">  </span>
              <span className="text-[#74dd7e]">&quot;role&quot;</span>
              <span className="text-[#e5e2e1]">: </span>
              <span className="text-[#ffb77c]">&quot;{hero.terminal.role}&quot;</span>
              <span className="text-[#e5e2e1]">,</span>
              {"\n"}
              <span className="text-[#c0c7d4]">  </span>
              <span className="text-[#74dd7e]">&quot;focus&quot;</span>
              <span className="text-[#e5e2e1]">: </span>
              <span className="text-[#ffb77c]">&quot;{hero.terminal.focus}&quot;</span>
              <span className="text-[#e5e2e1]">,</span>
              {"\n"}
              <span className="text-[#c0c7d4]">  </span>
              <span className="text-[#58a6ff]">&quot;stack&quot;</span>
              <span className="text-[#e5e2e1]">: </span>
              <span className="text-[#f1c40f]">[</span>
              {hero.terminal.stack.map((item, i) => {
                const key = Object.keys(item)[0];
                const value = Object.values(item)[0];

                return (
                  <span key={i}>
                    <span className="text-[#ff79c6]">{`{ `}</span>
                    <span className="text-[#ffb77c]">&quot;{key}&quot;</span>
                    <span className="text-[#e5e2e1]"> : </span>
                    {Array.isArray(value) ? (
                      <>
                        <span className="text-[#58a6ff]">[</span>
                        {value.map((v, vi) => (
                          <span key={vi}>
                            <span className="text-[#ffb77c]">&quot;{v}&quot;</span>
                            {vi < value.length - 1 && (
                              <span className="text-[#e5e2e1]">, </span>
                            )}
                          </span>
                        ))}
                        <span className="text-[#58a6ff]">]</span>
                      </>
                    ) : (
                      <span className="text-[#ffb77c]">&quot;{value}&quot;</span>
                    )}
                    <span className="text-[#ff79c6]">{` }`}</span>
                    {i < hero.terminal.stack.length - 1 && (
                      <span className="text-[#e5e2e1]">, </span>
                    )}
                  </span>
                );
              })}
              <span className="text-[#f1c40f]">]</span>

              {"\n"}
              <span className="text-[#8b919d]">{`}`}</span>
            </code>
          </pre>
        </TerminalWindow>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="#selectedwork"
            className="inline-flex h-12 items-center justify-center bg-[#58a6ff] px-6 text-sm font-semibold text-[#00315c] transition-transform hover:-translate-y-0.5"
          >
            View Selected Work
          </Link>
          <Link
            href="#contact"
            className="inline-flex h-12 items-center justify-center border border-[#8b919d] px-6 text-sm font-medium text-[#e5e2e1] transition-colors hover:border-[#58a6ff] hover:text-[#58a6ff]"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      <CapabilitiesSection />
      <SelectedWorkSection />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
