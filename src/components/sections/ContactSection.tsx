"use client";

import TerminalWindow from "@/components/TerminalWindow";
import { portfolioData } from "@/data/portfolio";

export default function ContactSection() {
  const { personal } = portfolioData;

  return (
    <section id="contact" className="border-t border-[#414752] py-16 md:py-24">
      <div className="mb-6 font-display text-xs uppercase tracking-[0.1em] text-[#8b919d]">
        Communication Sequence
      </div>
      <h2 className="mb-16 font-display text-4xl font-bold leading-[1.1] tracking-tight text-[#e5e2e1] md:text-5xl">
        Contact<span className="text-[#58a6ff]">.</span>
        <span className="animate-blink text-[#58a6ff]">_</span>
      </h2>

      <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        {/* Contact Info */}
        <div className="flex flex-col gap-6">
          <TerminalWindow title="channels.json">
            <ul className="flex flex-col gap-4">
              <li>
                <span className="font-mono text-xs text-[#8b919d]">Email</span>
                <a
                  href={`mailto:${personal.email}`}
                  className="mt-1 block font-mono text-sm text-[#58a6ff] hover:underline"
                >
                  {personal.email}
                </a>
              </li>
              <li>
                <span className="font-mono text-xs text-[#8b919d]">GitHub</span>
                <a
                  href={personal.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-mono text-sm text-[#58a6ff] hover:underline"
                >
                  {personal.social.github.replace("https://", "")}
                </a>
              </li>
              <li>
                <span className="font-mono text-xs text-[#8b919d]">LinkedIn</span>
                <a
                  href={personal.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-mono text-sm text-[#58a6ff] hover:underline"
                >
                  {personal.social.linkedin.replace("https://", "")}
                </a>
              </li>
              <li>
                <span className="font-mono text-xs text-[#8b919d]">Twitter</span>
                <a
                  href={personal.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-mono text-sm text-[#58a6ff] hover:underline"
                >
                  {personal.social.twitter.replace("https://", "")}
                </a>
              </li>
            </ul>
          </TerminalWindow>

          <TerminalWindow title="status.txt">
            <div className="flex flex-col gap-2 font-mono text-xs">
              <span className={personal.status.availableForFreelance ? "text-[#74dd7e]" : "text-[#8b919d]"}>
                {personal.status.availableForFreelance ? "●" : "○"} Available for freelance
              </span>
              <span className={personal.status.openToFullTime ? "text-[#74dd7e]" : "text-[#8b919d]"}>
                {personal.status.openToFullTime ? "●" : "○"} Open to full-time roles
              </span>
              <span className={personal.status.availableForConsulting ? "text-[#74dd7e]" : "text-[#ffb77c]"}>
                {personal.status.availableForConsulting ? "●" : "○"} Not available for consulting
              </span>
            </div>
          </TerminalWindow>
        </div>

        {/* Contact Form */}
        <TerminalWindow title="send_message.sh">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-6"
          >
            <div>
              <label className="mb-2 block font-mono text-xs text-[#8b919d]">
                $ name
              </label>
              <input
                type="text"
                required
                className="w-full border border-[#30363d] bg-[#0d1117] px-4 py-3 text-sm text-[#e5e2e1] placeholder-[#414752] outline-none transition-colors focus:border-[#58a6ff]"
                placeholder="Enter your name..."
              />
            </div>

            <div>
              <label className="mb-2 block font-mono text-xs text-[#8b919d]">
                $ email
              </label>
              <input
                type="email"
                required
                className="w-full border border-[#30363d] bg-[#0d1117] px-4 py-3 text-sm text-[#e5e2e1] placeholder-[#414752] outline-none transition-colors focus:border-[#58a6ff]"
                placeholder="Enter your email..."
              />
            </div>

            <div>
              <label className="mb-2 block font-mono text-xs text-[#8b919d]">
                $ subject
              </label>
              <input
                type="text"
                required
                className="w-full border border-[#30363d] bg-[#0d1117] px-4 py-3 text-sm text-[#e5e2e1] placeholder-[#414752] outline-none transition-colors focus:border-[#58a6ff]"
                placeholder="What is this about?"
              />
            </div>

            <div>
              <label className="mb-2 block font-mono text-xs text-[#8b919d]">
                $ message
              </label>
              <textarea
                required
                rows={6}
                className="w-full resize-none border border-[#30363d] bg-[#0d1117] px-4 py-3 text-sm text-[#e5e2e1] placeholder-[#414752] outline-none transition-colors focus:border-[#58a6ff]"
                placeholder="Type your message..."
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center bg-[#58a6ff] px-6 text-sm font-semibold text-[#00315c] transition-transform hover:-translate-y-0.5"
            >
              Send Message
            </button>
          </form>
        </TerminalWindow>
      </div>
    </section>
  );
}
