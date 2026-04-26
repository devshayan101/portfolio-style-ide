interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  showLineNumbers?: boolean;
}

export default function TerminalWindow({
  title,
  children,
  className = "",
  showLineNumbers = false,
}: TerminalWindowProps) {
  return (
    <div
      className={`overflow-hidden border border-[#30363d] bg-[#161b22] ${className}`}
    >
      {/* Window header bar */}
      <div className="flex items-center gap-2 border-b border-[#30363d] bg-[#201f1f] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="inline-block h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="inline-block h-3 w-3 rounded-full bg-[#27c93f]" />
        </div>
        <span className="ml-2 font-display text-xs text-[#8b919d]">
          {title}
        </span>
      </div>

      {/* Content */}
      <div className="relative">
        {showLineNumbers && (
          <div className="absolute left-0 top-0 flex h-full flex-col border-r border-[#30363d] bg-[#0d1117] py-4 pr-3 pl-4 text-right text-xs leading-6 text-[#414752]">
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
        )}
        <div className={`p-4 ${showLineNumbers ? "pl-14" : ""}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
