interface ComparisonViewProps {
  aiSays: string[];
  verifiedTruth: string[];
  className?: string;
  delay?: number;
}

export default function ComparisonView({
  aiSays,
  verifiedTruth,
  className = "",
  delay = 0,
}: ComparisonViewProps) {
  return (
    <section
      className={`grid h-full animate-fade-in grid-cols-1 gap-4 transition-all duration-300 ease-out md:grid-cols-2 ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex h-full animate-fade-in flex-col rounded-2xl border border-orange-500/40 bg-orange-500/[0.04] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-xl transition-all duration-300 ease-out hover:border-orange-500/50 hover:shadow-[0_0_50px_-12px_rgba(249,115,22,0.32)]">
        <h3 className="mb-3 text-lg font-semibold tracking-tight text-orange-300">
          What AI Says About You
        </h3>
        <div className="min-h-40 flex-1 space-y-3 overflow-y-auto scrollbar-ai pr-1">
          {aiSays.map((line, i) => (
            <p
              key={i}
              className="animate-fade-in rounded-lg border border-orange-500/15 bg-orange-500/[0.04] p-3 text-sm text-slate-300"
              style={{ animationDelay: `${i * 75}ms` }}
            >
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="flex h-full animate-fade-in flex-col rounded-2xl border border-emerald-500/40 bg-emerald-500/[0.04] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-xl transition-all duration-300 ease-out hover:border-emerald-500/50 hover:shadow-[0_0_50px_-12px_rgba(16,185,129,0.32)]">
        <h3 className="mb-3 text-lg font-semibold tracking-tight text-emerald-300">
          The Verified Truth
        </h3>
        <div className="min-h-40 flex-1 space-y-3 overflow-y-auto scrollbar-truth pr-1">
          {verifiedTruth.map((line, i) => (
            <p
              key={i}
              className="animate-fade-in rounded-lg border border-emerald-500/15 bg-emerald-500/[0.04] p-3 text-sm text-slate-300"
              style={{ animationDelay: `${i * 75}ms` }}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
