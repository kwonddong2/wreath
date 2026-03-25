import type { InsightItem } from "../types";
import { Card } from "./Card";

type InsightCardsProps = {
  items: InsightItem[];
};

const toneMap: Record<InsightItem["tone"], string> = {
  blue: "from-blue-600 to-blue-500",
  green: "from-emerald-700 to-teal-500",
  amber: "from-amber-500 to-orange-400",
  berry: "from-violet-600 to-fuchsia-500",
};

export function InsightCards({ items }: InsightCardsProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className={`rounded-4xl bg-gradient-to-br ${toneMap[item.tone]} p-[1px] shadow-soft`}
        >
          <Card className="h-full border-none bg-white/95">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">핵심 인사이트</div>
            <div className="mt-3 text-lg font-semibold text-ink">{item.title}</div>
            <div className="mt-2 text-sm leading-6 text-slate-600">{item.description}</div>
          </Card>
        </div>
      ))}
    </div>
  );
}
