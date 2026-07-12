export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-900 bg-slate-950/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-teal-500/15 px-2 py-0.5 text-sm font-semibold tracking-tight text-teal-300 ring-1 ring-inset ring-teal-400/30">
            Findable
          </span>
          <span className="hidden text-sm text-slate-400 sm:inline">
            AI Footprint Auditor
          </span>
        </div>
        <span className="text-xs font-medium text-slate-400 sm:text-sm">
          Team Trinity | Track 3
        </span>
      </div>
    </header>
  );
}
