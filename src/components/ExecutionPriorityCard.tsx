import type { ExecutionItem } from "../types";
import { Card } from "./Card";

type ExecutionPriorityCardProps = {
  items: ExecutionItem[];
};

export function ExecutionPriorityCard({ items }: ExecutionPriorityCardProps) {
  return (
    <Card title="실행 우선순위" subtitle="가장 중요한 레버부터 운영 액션으로 연결합니다.">
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.title} className="rounded-[24px] border border-line bg-panel p-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                {item.priority}
              </span>
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
