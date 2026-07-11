import { AlertTriangle } from "lucide-react";
import type { RecommendationItem } from "@/lib/types";

interface RecommendationsListProps {
  items: RecommendationItem[];
}

function tagStyle(tag: string) {
  if (tag === "High Priority")
    return "bg-rose-500/10 text-rose-300 ring-rose-400/30";
  return "bg-teal-500/10 text-teal-300 ring-teal-400/30";
}

export default function RecommendationsList({
  items,
}: RecommendationsListProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h3 className="mb-4 text-lg font-semibold text-slate-100">
        Recommended Optimizations
      </h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-100">
                {item.title}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${tagStyle(
                item.tag,
              )}`}
            >
              {item.tag}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
