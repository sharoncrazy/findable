interface ComparisonViewProps {
  aiSays: string[];
  verifiedTruth: string[];
}

export default function ComparisonView({
  aiSays,
  verifiedTruth,
}: ComparisonViewProps) {
  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-orange-500/40 bg-slate-900 p-6 shadow-[0_0_30px_-5px_rgba(249,115,22,0.4)]">
        <h3 className="mb-3 text-lg font-semibold text-orange-300">
          What AI Says About You
        </h3>
        <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
          {aiSays.map((line, i) => (
            <p
              key={i}
              className="rounded-lg border border-orange-500/20 bg-orange-500/5 p-3 text-sm text-slate-300"
            >
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-500/40 bg-slate-900 p-6 shadow-[0_0_30px_-5px_rgba(16,185,129,0.4)]">
        <h3 className="mb-3 text-lg font-semibold text-emerald-300">
          The Verified Truth
        </h3>
        <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
          {verifiedTruth.map((line, i) => (
            <p
              key={i}
              className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-sm text-slate-300"
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
