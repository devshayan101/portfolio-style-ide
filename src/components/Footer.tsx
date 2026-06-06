import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const { personal, meta } = portfolioData;

  return (
    <footer className="sticky bottom-0 z-50 border-t border-white/10 bg-[#131313]/70 backdrop-blur-md shadow-[0_-10px_20px_rgba(0,0,0,0.3)]">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-6 py-3 md:flex-row">
        <div className="flex items-center gap-4 text-sm text-[#8b919d]">
          <span className="font-display">
            <span className="text-[#58a6ff]">$</span> {personal.branding}
          </span>
          <span>{"//"}</span>
          <span>{meta.year}</span>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <Link
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8b919d] hover:text-[#58a6ff] transition-colors"
          >
            GitHub
          </Link>
          <Link
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8b919d] hover:text-[#58a6ff] transition-colors"
          >
            LinkedIn
          </Link>
          <Link
            href={personal.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8b919d] hover:text-[#58a6ff] transition-colors"
          >
            Twitter
          </Link>
          <Link
            href={`mailto:${personal.email}`}
            className="text-[#8b919d] hover:text-[#58a6ff] transition-colors"
          >
            Email
          </Link>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#8b919d]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#74dd7e]" />
          <span>{meta.systemStatus}</span>
          <span className="text-[#414752]">|</span>
          <span>Branch: {meta.branch}</span>
        </div>
      </div>
    </footer>
  );
}
